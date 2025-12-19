// 李亮后端接口
import Taro from "@tarojs/taro"
import { BASE_URL_PROD } from '@/data/route'
import { RequestMethod, WechatPayParams } from '@/types'
import {
    RequestConfigOptions,
    LLApiResponse,
    WeChatLoginResponse,
    FreePerfumeCountSummary,
    StepOneRequest,
    StepOneResponse,
    LuckySign,
    GeneratePerfumeFormulaRequest,
    GeneratePerfumeFormulaResponse,
    SharePosterRequest,
    SharePosterResponse,
    UpdateUserProfileRequest,
} from '@/types/index_ll'
import { routes } from "@/data/route"
import { trackEvent } from "./api"

/**
 * 清理认证信息（预留函数，用于将来实现 token 刷新失败时的清理逻辑）
 */
export function clearAuthInfo() {
    Taro.removeStorageSync('token')
    Taro.removeStorageSync('userInfo')
}

/**
 * 刷新 Token（预留函数，用于将来实现 token 刷新逻辑）
 */
export async function refreshToken(): Promise<boolean> {
    // TODO: 实现 token 刷新逻辑
    return false
}

/**
 * 实际发起请求的内部函数
 */
async function makeRequest<T>(
    url: string,
    isAuthRequired: boolean,
    options: RequestConfigOptions
): Promise<Taro.request.SuccessCallbackResult<LLApiResponse<T>>> {
    // 获取认证 token
    let token = Taro.getStorageSync('token')

    // 构建完整 URL
    const baseUrl = url.startsWith('http') ? '' : BASE_URL_PROD
    const requestUrl = baseUrl + url

    console.log('请求URL:', requestUrl)
    console.log('请求参数:', options.data)

    // 构建请求头
    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...(options.header || {}),
    }

    // 添加 Bearer token 认证
    if (isAuthRequired && token) {
        headers['Wx-Token'] = token
    }

    const res = await Taro.request<LLApiResponse<T>>({
        url: requestUrl,
        method: options.method || 'GET' as RequestMethod,
        data: options.data || {},
        header: headers,
    })

    return res
}

/**
 * 通用请求函数（支持类型推导、默认参数、统一错误处理）
 * @param url 接口路径（会自动拼接 BASE_URL）
 * @param options 请求配置参数
 * @returns Promise<T | null> - 成功时返回数据，如果没有返回数据则返回 null
 */
export async function basicRequest<T>({
    url,
    isAuthRequired = true,
    options = {},
    showLoading = true
}: {
    url: string
    isAuthRequired?: boolean
    options?: RequestConfigOptions
    showLoading?: boolean
}): Promise<T | null> {
    const MAX_RETRIES = 3
    let retryCount = 0

    while (retryCount < MAX_RETRIES) {
        try {
            // 只在首次请求时显示 loading
            if (showLoading && retryCount === 0) {
                Taro.showLoading({
                    title: '加载中...',
                })
            }

            // 首次检查 token，如果没有则登录
            if (isAuthRequired) {
                let token = Taro.getStorageSync('token')
                if (!token) {
                    console.log('未找到token，开始登录...')
                    await weChatLogin(false) // 登录请求不显示loading
                }
            }

            // 发起实际请求
            const res = await makeRequest<T>(url, isAuthRequired, options)

            // 检查 HTTP 状态码 401（未授权）
            if (res.statusCode === 401) {
                console.log('收到401未授权响应，尝试重新登录...')
                retryCount++

                if (retryCount < MAX_RETRIES) {
                    // 清理旧的token
                    Taro.removeStorageSync('token')
                    // 重新登录
                    await weChatLogin(false)
                    // 继续下一次循环重试
                    continue
                } else {
                    // 超过最大重试次数
                    Taro.showToast({
                        title: '登录失败，请稍后重试',
                        icon: 'none',
                    })
                    return Promise.reject(new Error('登录失败，请稍后重试'))
                }
            }

            // 检查业务状态码（200 表示成功）
            if (res.data.code === 200) {
                if (showLoading) {
                    Taro.hideLoading()
                }
                if (res.data.data !== undefined) {
                    return res.data.data
                } else {
                    return null
                }
            } else {
                // 检查是否是401业务错误码
                if (res.data.code === 401) {
                    console.log('收到401业务错误码，尝试重新登录...')
                    retryCount++

                    if (retryCount < MAX_RETRIES) {
                        // 清理旧的token
                        Taro.removeStorageSync('token')
                        // 重新登录
                        await weChatLogin(false)
                        // 继续下一次循环重试
                        continue
                    } else {
                        // 超过最大重试次数
                        Taro.showToast({
                            title: '登录失败，请稍后重试',
                            icon: 'none',
                        })
                        return Promise.reject(new Error('登录失败，请稍后重试'))
                    }
                }

                // 其他业务错误
                if (res.statusCode === 429) {
                    if (showLoading) {
                        Taro.hideLoading()
                    }
                    Taro.showToast({
                        title: '请求过于频繁，请稍后再试',
                        icon: 'none',
                    })
                    return Promise.reject(new Error('请求过于频繁，请稍后再试'))
                }

                // 后端接口返回错误
                if (showLoading) {
                    Taro.hideLoading()
                }
                const errorMsg = res.data.msg || '网络错误，请稍后重试'
                Taro.showToast({
                    title: errorMsg,
                    icon: 'none',
                })
                return Promise.reject(new Error(errorMsg))
            }

        } catch (err: any) {
            // 网络错误、断网、超时等
            console.error('请求失败:', err)

            // 检查是否是 401 错误（可能是 HTTP 错误或业务错误）
            const is401Error =
                err?.statusCode === 401 ||
                (err?.data?.code === 401) ||
                (err?.response?.statusCode === 401)

            // 如果是401错误且还有重试次数，且是认证请求，可以尝试重新登录后重试
            if (isAuthRequired && is401Error) {
                retryCount++
                console.log('网络请求401错误，尝试重新登录后重试...')

                if (retryCount < MAX_RETRIES) {
                    // 清理旧的token
                    Taro.removeStorageSync('token')
                    // 重新登录
                    await weChatLogin(false)
                    // 继续下一次循环重试
                    continue
                } else {
                    // 超过最大重试次数
                    if (showLoading) {
                        Taro.hideLoading()
                    }
                    Taro.showToast({
                        title: '登录失败，请稍后重试',
                        icon: 'none',
                    })
                    return Promise.reject(new Error('登录失败，请稍后重试'))
                }
            }

            // 其他错误直接返回
            if (showLoading) {
                Taro.hideLoading()
            }
            Taro.showToast({
                title: '网络异常',
                icon: 'none',
            })
            return Promise.reject(err)
        }
    }

    // 理论上不会到达这里，但为了类型安全
    if (showLoading) {
        Taro.hideLoading()
    }
    return Promise.reject(new Error('请求失败，超过最大重试次数'))
}

/**
 * 微信登录接口
 * @param showLoading 是否显示加载提示，默认 true
 * @returns Promise<WeChatLoginResponse>
 */
export async function weChatLogin(
    showLoading: boolean = true
): Promise<WeChatLoginResponse> {
    try {
        // 获取登录凭证
        const loginRes = await Taro.login()

        if (!loginRes.code) {
            console.error('获取微信登录凭证失败')
            Taro.showToast({
                title: '获取微信登录凭证失败',
                icon: 'none',
            })
            return Promise.reject(new Error('获取微信登录凭证失败'))
        }

        const result = await basicRequest<WeChatLoginResponse>({
            url: '/weChatUser/login',
            isAuthRequired: false,
            options: {
                method: 'POST',
                data: {
                    code: loginRes.code
                }
            },
            showLoading
        })

        trackEvent('微信登录', {
            pagePath: '/pages/index/index',
            eventProperties: {
                code: loginRes.code
            }
        })

        // 登录接口必须有返回数据
        if (!result) {
            throw new Error('登录失败，未返回数据')
        }

        // 保存登录信息到本地存储
        if (result.token) {
            console.log('登录成功，保存token:', result.token)
            Taro.setStorageSync('token', result.token)
        }

        // 保存用户信息到本地存储
        const userInfo = {
            userId: result.userId,
            nickName: result.nickName,
            openId: result.openId,
            avatar: result.avatar,
            createTime: result.createTime,
            lastLoginTime: result.lastLoginTime
        }

        Taro.setStorageSync('userInfo', userInfo)

        console.log('登录成功，已保存 token 和用户信息')
        return result
    } catch (error: any) {
        console.error('微信登录失败:', error)

        // 显示错误提示
        const errorMsg = error?.message || '登录失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none',
        })

        return Promise.reject(error)
    }
}


// 第一步请求接口
export async function getStepOne(payload: StepOneRequest): Promise<StepOneResponse> {
    try {
        const data = await basicRequest<StepOneResponse>({
            url: routes.ll.getStepOne.path,
            isAuthRequired: true,
            showLoading: false,
            options: {
                method: routes.ll.getStepOne.method as RequestMethod,
                data: {
                    input: payload.input
                }
            }
        })

        if (!data) {
            throw new Error('网络出错，请稍后重试')
        }

        return data
    } catch (error) {
        console.error('getStepOne error:', error)
        return Promise.reject(error)
    }
}

// 随机获取卡片幸运签接口
export async function getCardLuckySign(): Promise<LuckySign> {
    try {
        const data = await basicRequest<LuckySign>({
            url: routes.ll.getCardLuckySign.path,
            isAuthRequired: true,
            options: {
                method: routes.ll.getCardLuckySign.method as RequestMethod
            }
        })

        if (!data) {
            throw new Error('网络出错，请稍后重试')
        }

        return data
    } catch (error) {
        console.error('getCardLuckySign error:', error)
        return Promise.reject(error)
    }
}


export async function getFreePerfumeCount(
    showLoading: boolean = true
): Promise<FreePerfumeCountSummary> {
    try {
        const result = await basicRequest<FreePerfumeCountSummary>({
            url: routes.ll.getFreePerfumeCount.path,
            isAuthRequired: true,
            showLoading
        })

        if (!result) {
            throw new Error('未获取到免费试香次数信息')
        }

        return result
    } catch (error: any) {
        console.error('获取免费试香次数失败:', error)
        const errorMsg = error?.message || '获取免费试香次数失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none'
        })
        return Promise.reject(error)
    }
}


// 生成气味人格 generateAromaPersona
export interface GenerateAromaPersonaRequest {
    input1: string;
    input2: string;
    input3: string;
    input4: string;
}

export interface GenerateAromaPersonaResponse {
    description: string;
    persona_line: string;
    tags: string[];
}

export async function generateAromaPersona(payload: GenerateAromaPersonaRequest): Promise<GenerateAromaPersonaResponse> {
    try {
        const result = await basicRequest<GenerateAromaPersonaResponse>({
            url: routes.ll.generateAromaPersona.path,
            isAuthRequired: true,
            showLoading: false,
            options: {
                method: routes.ll.generateAromaPersona.method as RequestMethod,
                data: {
                    input1: payload.input1,
                    input2: payload.input2,
                    input3: payload.input3,
                    input4: payload.input4,
                }
            }
        })

        if (!result) {
            throw new Error('未获取到气味人格信息')
        }

        return result
    } catch (error: any) {
        console.error('生成气味人格失败:', error)
        const errorMsg = error?.message || '生成气味人格失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none'
        })
        return Promise.reject(error)
    }
}

/**
 * 香水配方生成接口
 */
export async function generatePerfumeFormula(payload: GeneratePerfumeFormulaRequest): Promise<GeneratePerfumeFormulaResponse> {   
    try {
        const result = await basicRequest<GeneratePerfumeFormulaResponse>({
            url: routes.ll.generatePerfumeFormula.path,
            isAuthRequired: true,
            showLoading: false,
            options: {
                method: routes.ll.generatePerfumeFormula.method as RequestMethod,
                data: {
                    input1: payload.input1,
                    input2: payload.input2,
                    input3: payload.input3,
                    input4: payload.input4,
                }
            }
        })          
        if (!result) {
            throw new Error('未获取到香水配方信息')
        }       
        return result
    } catch (error: any) {
        console.error('生成香水配方失败:', error)
        const errorMsg = error?.message || '生成香水配方失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none'
        })
        return Promise.reject(error)
    }
}




/**
 * 分享海报接口
 */
const defaultSharePosterBody: SharePosterRequest = {
    title: '雪夜加冕者',
    englishTitle: 'yinhe.odefonts.com',
    desc: '自定义描述\n第二行',
    output: 'share-api.png',
    hero: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/1.png',
    footer: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/2.png',
    avatar: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/avatar.png',
    qr: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/1.png',
    bgColor: '#69383A',
    textColor: '#FFFFFF',
}

export async function shareImage(payload: SharePosterRequest = {}): Promise<SharePosterResponse> {   
    const requestUrl = 'https://www.ode.asia/wechatpython/generate'
    let loadingShown = false

    try {
        Taro.showLoading({ title: '生成中...' })
        loadingShown = true
        const requestBody = { ...defaultSharePosterBody, ...payload }

        const res = await Taro.request<SharePosterResponse>({
            url: requestUrl,
            method: 'POST',
            data: requestBody,
            header: {
                'Content-Type': 'application/json',
            },
        })

        const base64 = res.data?.base64
        const url = res.data?.url
        if (res.statusCode !== 200 || (!base64 && !url)) {
            throw new Error('未获取到分享海报信息')
        }

        return { base64, url }
    } catch (error: any) {
        console.error('生成分享海报失败:', error)
        const errorMsg = error?.message || '生成分享海报失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none'
        })
        return Promise.reject(error)
    } finally {
        if (loadingShown) {
            Taro.hideLoading()
        }
    }
}

// 更新用户名称和头像以及偏好设置
// updateUserProfile
// {
//     "userName": "string",
//     "avatar": "string",
//     "id": "string",
//     "isLike": "string"
// }
export async function updateUserProfile(payload: UpdateUserProfileRequest): Promise<boolean> {
    try {
        await basicRequest<null>({
            url: routes.ll.updateUserProfile.path,
            isAuthRequired: true,
            showLoading: false,
            options: {
                method: routes.ll.updateUserProfile.method as RequestMethod,
                data: payload
            }
        })
        return true
    } catch (error) {
        console.error('updateUserProfile error:', error)
        Taro.showToast({ title: '更新失败，请稍后重试', icon: 'none' })
        return false
    }
}
