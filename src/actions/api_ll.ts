// 李亮后端接口
import Taro from "@tarojs/taro"
import { BASE_URL_PROD } from '@/data/route'
import { RequestMethod } from '@/types'
import { 
    RequestConfigOptions, 
    LLApiResponse, 
    WeChatLoginResponse,
    AddAddressRequest,
    AddAddressResponse,
    UpdateAddressRequest,
    UpdateAddressResponse
} from '@/types/index_ll'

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
 * 通用请求函数（支持类型推导、默认参数、统一错误处理）
 * @param url 接口路径（会自动拼接 BASE_URL）
 * @param options 请求配置参数
 * @returns Promise<T | null> - 成功时返回数据，如果没有返回数据则返回 null
 */
export async function basicRequest<T>({
    url,
    isAuthRequired = false,
    options = {},
    showLoading = true
}: {
    url: string
    isAuthRequired?: boolean
    options?: RequestConfigOptions
    showLoading?: boolean
}): Promise<T | null> {
    try {
        // 获取认证 token
        const token = Taro.getStorageSync('token')

        // 构建完整 URL
        const baseUrl = BASE_URL_PROD
        const requestUrl = baseUrl + url

        console.log('请求URL:', requestUrl)
        console.log('请求参数:', options.data)

        if (showLoading) {
            Taro.showLoading({
                title: '加载中...',
            })
        }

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

        // 根据返回的 code 判断是否成功（200 表示成功）
        if (res.data.code === 200) {
            if (res.data.data !== undefined) {
                return res.data.data
            } else {
                return null
            }
        } else {
            if (res.statusCode === 429) {
                Taro.showToast({
                    title: '请求过于频繁，请稍后再试',
                    icon: 'none',
                })
                return Promise.reject(new Error('请求过于频繁，请稍后再试'))
            }

            // 后端接口返回错误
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
        Taro.showToast({
            title: '网络异常',
            icon: 'none',
        })
        return Promise.reject(err)
    } finally {
        if (showLoading) {
            Taro.hideLoading()
        }
    }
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

/**
 * 添加地址接口
 * @param addressData 地址信息
 * @param showLoading 是否显示加载提示，默认 true
 * @returns Promise<AddAddressResponse>
 */
export async function addAddress(
    addressData: AddAddressRequest,
    showLoading: boolean = true
): Promise<AddAddressResponse> {
    try {
        const result = await basicRequest<AddAddressResponse>({
            url: '/address/add',
            isAuthRequired: true,
            options: {
                method: 'POST',
                data: {
                    recipient: addressData.recipient,
                    phone: addressData.phone,
                    province: addressData.province,
                    city: addressData.city,
                    district: addressData.district,
                    detailAddress: addressData.detailAddress,
                    isDefault: addressData.isDefault
                }
            },
            showLoading
        })

        // 如果 code === 200，即使没有返回数据也认为成功
        console.log('添加地址成功', result ? '，返回数据:' : '（无返回数据）', result)

        Taro.showToast({
            title: '添加地址成功',
            icon: 'success'
        })

        // 如果没有返回数据，返回传入的地址数据作为结果
        return result || (addressData as any as AddAddressResponse)
    } catch (error: any) {
        console.error('添加地址失败:', error)
        
        // 显示错误提示
        const errorMsg = error?.message || '添加地址失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none',
        })
        
        return Promise.reject(error)
    }
}

/**
 * 更新地址接口
 * @param addressData 地址信息
 * @param showLoading 是否显示加载提示，默认 true
 * @returns Promise<UpdateAddressResponse>
 */
export async function updateAddress(
    addressData: UpdateAddressRequest,
    showLoading: boolean = true
): Promise<UpdateAddressResponse> {
    try {
        const result = await basicRequest<UpdateAddressResponse>({
            url: '/address/edit',
            isAuthRequired: true,
            options: {
                method: 'PUT',
                data: {
                    recipient: addressData.recipient,
                    phone: addressData.phone,
                    province: addressData.province,
                    city: addressData.city,
                    district: addressData.district,
                    detailAddress: addressData.detailAddress,
                    isDefault: addressData.isDefault
                }
            },
            showLoading
        })

        // 如果 code === 200，即使没有返回数据也认为成功
        console.log('更新地址成功', result ? '，返回数据:' : '（无返回数据）', result)

        Taro.showToast({
            title: '更新地址成功',
            icon: 'success'
        })

        // 如果没有返回数据，返回传入的地址数据作为结果
        return result || (addressData as any as UpdateAddressResponse)
    } catch (error: any) {
        console.error('更新地址失败:', error)
        
        // 显示错误提示
        const errorMsg = error?.message || '更新地址失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none',
        })
        
        return Promise.reject(error)
    }
}
