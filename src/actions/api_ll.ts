// 李亮后端接口
import Taro from "@tarojs/taro"
import { BASE_URL_PROD } from '@/data/route'
import { RequestMethod, WechatPayParams } from '@/types'
import {
    RequestConfigOptions,
    LLApiResponse,
    WeChatLoginResponse,
    AddAddressRequest,
    AddAddressResponse,
    UpdateAddressRequest,
    UpdateAddressResponse,
    QuestionnaireResultDetail,
    OrderCreateRequest,
    OrderCreateResponse,
    AddressInfo,
    SkuInfo,
    OrderDetail,
    ProductInfo,
    WechatPayParamsResponse,
    OrderInfo,
    IPrice,
    ExperienceCreateRequest,
    ExperienceCreateResponse,
    FreePerfumeCountSummary,
    PerfumeHistoryResponse,
    OrderStatusCountSummary
} from '@/types/index_ll'
import { routes } from "@/data/route"
import { trackEvent } from "./api"
import { getCache } from "./qrcode"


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
    const baseUrl = BASE_URL_PROD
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
                    if (showLoading) {
                        Taro.showToast({
                            title: '登录失败，请稍后重试',
                            icon: 'none',
                        })
                    }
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
                if (showLoading) {
                    Taro.showToast({
                        title: errorMsg,
                        icon: 'none',
                    })
                }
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

/**
 * 添加地址接口
 * @param addressData 地
 * 址信息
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
                    id: addressData.id,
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

/**
 * 删除地址
 * @param addressId 地址ID
 * @param showLoading 是否显示加载提示，默认 true
 * @returns Promise<boolean> 删除成功返回 true
 */
export async function deleteAddress(
    addressId: string,
    showLoading: boolean = true
): Promise<boolean> {
    try {
        await basicRequest<boolean>({
            url: routes.ll.deleteAddress.path.replace(':id', addressId),
            isAuthRequired: true,
            showLoading,
            options: {
                method: 'DELETE'
            }
        })

        // DELETE 请求成功，显示成功提示
        Taro.showToast({
            title: '删除地址成功',
            icon: 'success'
        })

        // 触发地址删除事件，通知其他页面更新
        Taro.eventCenter.trigger('addressDeleted', addressId)

        return true
    } catch (error: any) {
        console.error('删除地址失败:', error)

        // 显示错误提示
        const errorMsg = error?.message || '删除地址失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none',
        })

        return Promise.reject(error)
    }
}

/**
 * 根据问题答案生成产品id
 * @param testData 问题答案
 * @returns Promise<string>
 */
export async function addQuestionnaireResult(testData: {
    answers: Array<{
        questionId: string
        question: string
        answer: string
        selectedOption: string
        timestamp: number
    }>
    startTime: number
    endTime?: number
    totalQuestions: number
    completedQuestions: number
    userName?: string
}) {

    try {
        const response = await basicRequest<{
            id: string
        }>({
            url: routes.ll.addQuestionnaireResult.path,
            showLoading: false,
            options: {
                method: routes.ll.addQuestionnaireResult.method as RequestMethod,
                data: {
                    content: JSON.stringify(testData),
                }
            }
        })

        return response
    } catch (error) {
        console.error('提交测试数据失败:', error)
        throw error
    }
}

/**
 * 根据产品id获取问卷结果详情
 * @param productId 产品id
 * @param showLoading 是否显示加载提示，默认 true
 * @returns Promise<QuestionnaireResultDetail>
 */
export async function getQuestionnaireResultDetail(
    productId: string,
    showLoading: boolean = true
): Promise<QuestionnaireResultDetail> {
    try {
        const result = await basicRequest<QuestionnaireResultDetail>({
            url: routes.ll.getQuestionnaireResultDetail.path.replace(':id', productId),
            isAuthRequired: true,
            showLoading
        })

        // 如果没有返回数据，抛出错误
        if (!result) {
            throw new Error('获取问卷结果详情失败，未返回数据')
        }

        return result
    } catch (error: any) {
        console.error('获取问卷结果详情失败:', error)

        // 显示错误提示
        const errorMsg = error?.message || '获取详情失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none',
        })

        return Promise.reject(error)
    }
}


/**
 * 创建订单
 * @param orderData 订单数据
 * @param showLoading 是否显示加载提示，默认 true
 * @returns Promise<OrderCreateResponse>
 */
export async function orderCreate(
    orderData: OrderCreateRequest,
    showLoading: boolean = true
): Promise<OrderCreateResponse> {
    try {
        const result = await basicRequest<OrderCreateResponse>({
            url: routes.ll.orderCreate.path,
            isAuthRequired: true,
            showLoading,
            options: {
                method: 'POST',
                data: {
                    addressId: orderData.addressId,
                    productId: orderData.productId,
                    skuId: orderData.skuId,
                    quantity: orderData.quantity,
                    remark: orderData.remark || '',
                    orderType: orderData.orderType,
                }
            }
        })

        // 如果没有返回数据，抛出错误
        if (!result) {
            throw new Error('创建订单失败，未返回数据')
        }

        return result
    } catch (error: any) {
        console.error('创建订单失败:', error)

        // 显示错误提示
        const errorMsg = error?.message || '创建订单失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none',
        })

        return Promise.reject(error)
    }
}

/**
 * 获取收货地址列表
 * @param showLoading 是否显示加载提示，默认 true
 * @returns Promise<AddressInfo[]> 返回地址列表数组
 */
export async function getAddressList(
    showLoading: boolean = true
): Promise<AddressInfo[]> {
    try {
        const result = await basicRequest<AddressInfo[]>({
            url: routes.ll.getAddressList.path,
            isAuthRequired: true,
            showLoading
        })

        // 如果没有返回数据，返回空数组
        return result || []
    } catch (error: any) {
        console.error('获取收货地址列表失败:', error)

        // 显示错误提示
        const errorMsg = error?.message || '获取地址列表失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none',
        })

        return Promise.reject(error)
    }
}

/**
 * 获取SKU列表
 * @param productId 产品ID
 * @param showLoading 是否显示加载提示，默认 true
 * @returns Promise<SkuInfo[]> 返回SKU列表数组
 */
export async function getSkuList(
    productId: string,
    showLoading: boolean = true
): Promise<SkuInfo[]> {
    try {
        const result = await basicRequest<SkuInfo[]>({
            url: routes.ll.getSkuList.path.replace(':productId', productId),
            isAuthRequired: true,
            showLoading
        })

        // 如果没有返回数据，返回空数组
        return result || []
    } catch (error: any) {
        console.error('获取SKU列表失败:', error)

        // 显示错误提示
        const errorMsg = error?.message || '获取SKU列表失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none',
        })

        return Promise.reject(error)
    }
}

/**
 * 刷新机器码
 * @param machineId 机器ID
 * @param showLoading 是否显示加载提示，默认 true
 * @returns Promise<boolean> 刷新成功返回 true
 */
export async function refreshMachineCode(
    machineId: string,
    showLoading: boolean = true
): Promise<boolean> {
    try {
        await basicRequest<any>({
            url: routes.ll.refreshMachineCode.path.replace(':id', machineId),
            isAuthRequired: true,
            showLoading
        })

        return true
    } catch (error: any) {
        console.error('刷新机器码失败:', error)

        // 显示错误提示
        const errorMsg = error?.message || '刷新机器码失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none',
        })

        return Promise.reject(error)
    }
}

/**
 * 获取订单详情
 * @param orderId 订单ID
 * @param showLoading 是否显示加载提示，默认 true
 * @returns Promise<OrderDetail> 返回订单详情
 */
export async function getOrderDetail(
    orderId: string,
    showLoading: boolean = true
): Promise<OrderDetail> {
    try {
        const result = await basicRequest<OrderDetail>({
            url: routes.ll.getOrderDetail.path.replace(':id', orderId),
            isAuthRequired: true,
            showLoading
        })

        // 如果没有返回数据，抛出错误
        if (!result) {
            throw new Error('获取订单详情失败，未返回数据')
        }

        return result
    } catch (error: any) {
        console.error('获取订单详情失败:', error)

        // 显示错误提示
        const errorMsg = error?.message || '获取订单详情失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none',
        })

        return Promise.reject(error)
    }
}

/**
 * 获取商品列表
 * @param showLoading 是否显示加载提示，默认 true
 * @returns Promise<ProductInfo[]> 返回商品列表数组
 */
export async function getProductList(
    showLoading: boolean = true
): Promise<ProductInfo[]> {
    try {
        const result = await basicRequest<ProductInfo[]>({
            url: routes.ll.getProductList.path + '?productType=2&pageNum=1&pageSize=1000',
            isAuthRequired: true,
            showLoading
        })

        // 如果没有返回数据，返回空数组
        return result || []
    } catch (error: any) {
        console.error('获取商品列表失败:', error)

        // 显示错误提示
        const errorMsg = error?.message || '获取商品列表失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none',
        })

        return Promise.reject(error)
    }
}


/**
 * 获取微信支付参数
 * @param orderId 订单ID
 * @param showLoading 是否显示加载提示，默认 true
 * @returns Promise<WechatPayParams> 返回微信支付参数
 */
export async function getWechatPayParams(
    orderId: string,
    showLoading: boolean = true
): Promise<WechatPayParams> {
    try {
        // 获取小程序 appId
        const accountInfo = Taro.getAccountInfoSync()
        const appId = accountInfo?.miniProgram?.appId || ''

        const result = await basicRequest<WechatPayParamsResponse>({
            url: routes.ll.getWechatPayParams.path,
            isAuthRequired: true,
            showLoading,
            options: {
                method: 'POST',
                data: {
                    id: orderId
                }
            }
        })

        // 如果没有返回数据，抛出错误
        if (!result) {
            throw new Error('获取微信支付参数失败，未返回数据')
        }

        // 将 API 返回的数据转换为 WechatPayParams 格式
        const payParams: WechatPayParams = {
            appId: appId,
            timeStamp: result.timeStamp.toString(),
            nonceStr: result.nonceStr,
            package: `prepay_id=${result.prepayId}`,
            signType: 'RSA', // 默认使用 RSA 签名类型
            paySign: result.paySign
        }

        return payParams
    } catch (error: any) {
        console.error('获取微信支付参数失败:', error)

        // 显示错误提示
        const errorMsg = error?.message || '获取支付参数失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none',
        })

        return Promise.reject(error)
    }
}


/**
 * 获取订单列表
 * @param showLoading 是否显示加载提示，默认 true
 * @returns Promise<OrderInfo[]> 返回订单列表数组
 */
export async function getOrderList(
    showLoading: boolean = true
): Promise<OrderInfo[]> {
    try {
        const result = await basicRequest<OrderInfo[]>({
            url: routes.ll.getOrderList.path,
            isAuthRequired: true,
            showLoading
        })

        // 如果没有返回数据，返回空数组
        return result || []
    } catch (error: any) {
        console.error('获取订单列表失败:', error)

        // 显示错误提示
        const errorMsg = error?.message || '获取订单列表失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none',
        })

        return Promise.reject(error)
    }
}


// 付费订单喷香
export async function paidSpray(
    orderId: string,
    showLoading: boolean = true
): Promise<boolean> {
    try {
        await basicRequest<any>({
            url: routes.ll.paidSpray.path,
            isAuthRequired: true,
            showLoading,
            options: {
                method: 'POST',
                data: {
                    id: orderId
                }
            }
        })

        // 请求成功，显示成功提示
        Taro.showToast({
            title: '喷香成功',
            icon: 'success'
        })

        return true
    } catch (error: any) {
        console.error('付费订单喷香失败:', error)

        // 显示错误提示
        const errorMsg = error?.message || '喷香失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none',
        })

        return Promise.reject(error)
    }
}

// 免费喷香
export async function freeSpray(
    productId: string,
    showLoading: boolean = true
): Promise<boolean> {
    try {
        await basicRequest<any>({
            url: routes.ll.freeSpray.path,
            isAuthRequired: true,
            showLoading,
            options: {
                method: 'POST',
                data: {
                    productId: productId
                }
            }
        })

        // 请求成功，显示成功提示
        Taro.showToast({
            title: '喷香成功',
            icon: 'success'
        })

        return true
    } catch (error: any) {
        console.error('免费喷香失败:', error)

        // 显示错误提示
        const errorMsg = error?.message || '喷香失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none',
        })

        return Promise.reject(error)
    }
}


// 更改灯光效果
export async function changeLightEffect(
    index: number,
    showLoading: boolean = false
): Promise<boolean> {
    const qrcodeId = getCache("qrcodeId")

    if (!qrcodeId) {
        console.warn('changeLightEffect skipped: no qrcodeId found')
        return false
    }

    try {
        await basicRequest<any>({
            url: routes.ll.changeLightEffect.path,
            isAuthRequired: true,
            showLoading: false,
            options: {
                method: 'POST',
                data: {
                    questionNumber: index,
                    color: index,
                    qrcodeId
                }
            }
        })

        return true
    } catch (error: any) {
        console.error('更改灯光效果失败:', error)
        return Promise.reject(error)
    }
}

// 问卷流程：开始占用机器
export async function startQuestionnaire(
    showLoading: boolean = false
): Promise<boolean> {
    try {
        const qrcodeId = getCache("qrcodeId")

        if (!qrcodeId) {
            console.warn('changeLightEffect skipped: no qrcodeId found')
            return false
        }

        await basicRequest<any>({
            url: routes.ll.startQuestionnaire.path,
            isAuthRequired: true,
            showLoading,
            options: {
                method: routes.ll.startQuestionnaire.method as RequestMethod
            }
        })

        return true
    } catch (error: any) {
        console.error('开始问卷失败:', error)
        return false
    }
}

// 问卷流程：心跳保活
export async function keepQuestionnaireAlive(
    showLoading: boolean = false
): Promise<boolean> {
    try {
        await basicRequest<any>({
            url: routes.ll.heartbeat.path,
            isAuthRequired: true,
            showLoading,
            options: {
                method: routes.ll.heartbeat.method as RequestMethod
            }
        })

        return true
    } catch (error: any) {
        console.error('问卷心跳失败:', error)
        return Promise.reject(error)
    }
}

// 问卷流程：立即释放机器
export async function releaseQuestionnaire(
    reason: string = 'user_leave',
    timestamp: string = new Date().toISOString(),
    showLoading: boolean = true
): Promise<boolean> {
    try {
        const qrcodeId = getCache("qrcodeId")

        if (!qrcodeId) {
            console.warn('changeLightEffect skipped: no qrcodeId found')
            return false
        }
        await basicRequest<any>({
            url: routes.ll.userLeave.path,
            isAuthRequired: true,
            showLoading,
            options: {
                method: routes.ll.userLeave.method as RequestMethod,
                data: {
                    reason,
                    timestamp
                }
            }
        })

        return true
    } catch (error: any) {
        console.error('释放问卷资源失败:', error)
        return Promise.reject(error)
    }
}


// 随机获取姓名
export async function getRandomName(
    showLoading: boolean = false
): Promise<string[]> {
    try {
        const result = await basicRequest<{ tagName: string }[]>({
            url: routes.ll.getRandomName.path,
            isAuthRequired: true,
            showLoading
        })
        return result?.map(item => item.tagName) || []
    } catch (error: any) {
        console.error('随机获取姓名失败:', error)
        return Promise.reject(error)
    }
}




/**
 * 获取设备绑定价格
 * @param qrCodeId 设备ID
 * @param showLoading 是否显示加载提示，默认 true
 * @returns Promise<OrderDetail> 返回订单详情
 */
export async function getMachinePrice(
    qrCodeId: string,
    showLoading: boolean = true
): Promise<IPrice> {
    try {
        const result = await basicRequest<IPrice>({
            url: routes.ll.getMachinePrice.path.replace(':id', qrCodeId),
            isAuthRequired: true,
            showLoading
        })

        // 如果没有返回数据，抛出错误
        if (!result) {
            throw new Error('获取价格有问题，未返回数据')
        }

        return result
    } catch (error: any) {
        console.error('获取价格数据失败:', error)

        // 显示错误提示
        const errorMsg = error?.message || '获取订单详情失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none',
        })

        return Promise.reject(error)
    }
}



/**
 * 创建现场体验订单
 * @param orderData 订单数据
 * @param showLoading 是否显示加载提示，默认 true
 * @returns Promise<OrderCreateResponse>
 */
export async function experienceOrderCreate(
    orderData: ExperienceCreateRequest,
    showLoading: boolean = true
): Promise<ExperienceCreateResponse> {
    try {
        const result = await basicRequest<ExperienceCreateResponse>({
            url: routes.ll.createExperienceOrder.path,
            isAuthRequired: true,
            showLoading,
            options: {
                method: 'POST',
                data: {
                    productId: orderData.productId,
                },
            }
        })

        // 如果没有返回数据，抛出错误
        if (!result) {
            throw new Error('创建订单失败，未返回数据')
        }

        return result
    } catch (error: any) {
        console.error('创建订单失败:', error)

        // 显示错误提示
        const errorMsg = error?.message || '创建订单失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none',
        })

        return Promise.reject(error)
    }
}

/**
 * 创建扫码记录
 * @param machineId 机器ID
 * @param showLoading 是否显示加载提示，默认 true
 * @returns Promise<boolean> 创建成功返回 true
 */
export async function createScanRecord(
    machineId: string,
    showLoading: boolean = true
): Promise<boolean> {
    try {
        await basicRequest<any>({
            url: routes.ll.createRecord.path,
            isAuthRequired: true,
            showLoading,
            options: {
                method: 'POST',
                data: {
                    machineId: machineId
                }
            }
        })

        return true
    } catch (error: any) {
        console.error('创建扫码记录失败:', error)

        // 显示错误提示
        const errorMsg = error?.message || '创建扫码记录失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none',
        })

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

/**
 * 获取香水历史数据
 * @param pageNum 页码，默认 1
 * @param pageSize 每页数量，默认 10
 * @param showLoading 是否显示加载提示，默认 true
 * @returns Promise<PerfumeHistoryResponse> 返回历史数据
 */
export async function getPerfumeHistory(
    pageNum: number = 1,
    pageSize: number = 10,
    showLoading: boolean = true
): Promise<PerfumeHistoryResponse> {
    try {
        // 构建查询参数
        const queryParams = new URLSearchParams({
            pageNum: pageNum.toString(),
            pageSize: pageSize.toString(),
        })
        const url = `${routes.ll.getHistoryData.path}?${queryParams.toString()}`

        const result = await basicRequest<PerfumeHistoryResponse>({
            url,
            isAuthRequired: true,
            showLoading
        })

        // 如果没有返回数据，返回默认结构
        if (!result) {
            return {
                hasMore: false,
                pageSize,
                total: 0,
                pageNum,
                records: []
            }
        }

        return result
    } catch (error: any) {
        console.error('获取香水历史数据失败:', error)

        // 显示错误提示
        const errorMsg = error?.message || '获取历史数据失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none'
        })

        return Promise.reject(error)
    }
}


/**
 * 获取订单状态统计（体验/购买等）
 * @param showLoading 是否显示加载提示，默认 true
 * @returns Promise<OrderStatusCountSummary> 返回各状态数量
 */
export async function getOrderStatusCount(
    showLoading: boolean = true
): Promise<OrderStatusCountSummary> {
    const defaultResult: OrderStatusCountSummary = {
        pendingReceive: 0,
        pendingPayment: 0,
        pendingShipment: 0,
        completed: 0
    }

    try {
        const result = await basicRequest<OrderStatusCountSummary>({
            url: routes.ll.getCoutOrders.path,
            isAuthRequired: true,
            showLoading
        })

        return result || defaultResult
    } catch (error: any) {
        console.error('获取订单状态统计失败:', error)
        const errorMsg = error?.message || '获取订单状态统计失败，请稍后重试'
        Taro.showToast({
            title: errorMsg,
            icon: 'none'
        })
        return Promise.reject(error)
    }
}
