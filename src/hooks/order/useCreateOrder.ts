import { useState } from 'react'
import Taro from '@tarojs/taro'
import { request, trackEvent } from '@/business/actions/api'
import { routes } from '@/data'

/**
 * 创建订单参数
 */
export interface CreateOrderParams {
    /** 配方ID */
    recipeId: string
    /** 香水名称 */
    perfumeName: string
    /** 价格（单位：分） */
    price: number | null
    /** 二维码ID（机器ID） */
    qrCodeId: string | null
    /** 图片URL */
    imageUrl?: string
    /** 是否开发环境 */
    dev?: boolean
}

/**
 * 创建订单响应
 */
export interface CreateOrderResponse {
    id: string
    [key: string]: any
}

/**
 * 创建订单成功回调参数
 */
export interface OrderSuccessParams {
    orderId: string
    recipeId: string
}

/**
 * 创建订单 Hook
 * @returns {Object} 返回创建订单相关的状态和方法
 */
export function useCreateOrder() {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    /**
     * 创建订单
     * @param params 订单参数
     * @param trackingInfo 追踪信息（可选）
     * @param onSuccess 成功回调（可选）
     * @param onError 失败回调（可选）
     */
    const createOrder = async (
        params: CreateOrderParams,
        trackingInfo?: {
            pagePath?: string
            elementId?: string
            eventProperties?: Record<string, any>
        },
        onSuccess?: (data: OrderSuccessParams) => void,
        onError?: (errorMsg: string) => void
    ) => {
        // 参数验证
        if (!params.recipeId) {
            const errorMsg = '配方ID不能为空'
            setError(errorMsg)
            Taro.showToast({ title: errorMsg, icon: 'none' })
            onError?.(errorMsg)
            return null
        }

        if (!params.qrCodeId) {
            const errorMsg = '请先扫码绑定设备'
            setError(errorMsg)
            Taro.showToast({ title: errorMsg, icon: 'none' })
            onError?.(errorMsg)
            return null
        }

        setLoading(true)
        setError(null)

        try {
            // 记录追踪事件
            if (trackingInfo) {
                trackEvent(trackingInfo.elementId || '创建订单', {
                    pagePath: trackingInfo.pagePath || '',
                    elementId: trackingInfo.elementId || 'create_order',
                    eventProperties: trackingInfo.eventProperties || {}
                })
            }

            // 构建订单数据
            const orderBody = {
                recipeId: params.recipeId,
                perfumeName: params.perfumeName,
                price: params.price,
                qrCodeId: params.qrCodeId,
                imageUrl: params.imageUrl || ''
            }

            console.log('创建订单参数:', orderBody)

            // 发送创建订单请求
            const res = await request<CreateOrderResponse>({
                url: routes.launched.createOrder.path,
                options: {
                    method: 'POST',
                    data: orderBody
                },
                dev: params.dev || false,
                isAuthRequired: true
            })

            console.log('创建订单响应:', res)

            if (res && res.id) {
                const successData = {
                    orderId: res.id,
                    recipeId: params.recipeId
                }

                // 调用成功回调
                if (onSuccess) {
                    onSuccess(successData)
                } else {
                    // 默认行为：跳转到订单确认页面
                    Taro.navigateTo({
                        url: `/packageA/order-confirm/index?orderId=${res.id}&recipeId=${params.recipeId}`
                    })
                }

                setLoading(false)
                return res
            } else {
                throw new Error('订单创建失败，请稍后重试')
            }
        } catch (err) {
            const errorMsg = err instanceof Error ? err.message : '订单创建失败'
            console.error('创建订单失败:', err)
            setError(errorMsg)
            setLoading(false)
            
            Taro.showToast({
                title: errorMsg,
                icon: 'none'
            })

            onError?.(errorMsg)
            return null
        }
    }

    return {
        loading,
        error,
        createOrder
    }
}

