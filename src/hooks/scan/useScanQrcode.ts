import { useEffect, useState } from 'react'
import Taro from '@tarojs/taro'
import { trackEvent } from '@/business/actions/api'
import { setCache, getCache } from '@/business/actions/qrcode'
import { refreshMachineCode, createScanRecord } from '@/business/actions/api_ll'
/**
 * 扫码成功回调参数
 */
export interface ScanSuccessParams {
    /** 二维码ID */
    qrcodeId: string
    /** 完整的扫码结果 */
    result: string
}

/**
 * 扫码追踪信息
 */
export interface ScanTrackingInfo {
    /** 页面路径 */
    pagePath?: string
    /** 元素ID */
    elementId?: string
    /** 事件属性 */
    eventProperties?: Record<string, any>
}

/**
 * 扫码配置
 */
export interface ScanQrcodeConfig {
    /** 是否只支持二维码（默认false，支持条形码） */
    onlyFromCamera?: boolean
    /** 扫码类型（默认['qrCode', 'barCode']） */
    scanType?: ('qrCode' | 'barCode' | 'datamatrix' | 'pdf417')[]
    /** 是否自动保存到缓存（默认true） */
    autoSaveToCache?: boolean
    /** 缓存的key名（默认'qrCodeId'） */
    cacheKey?: string
    /** URL参数名（从URL中提取ID的参数名，默认'id'） */
    urlParamName?: string
}

/**
 * 扫码绑定设备 Hook
 * @returns {Object} 返回扫码相关的状态和方法
 */
export function useScanQrcode() {
    const [scanning, setScanning] = useState(false)
    const [qrcodeId, setQrcodeId] = useState<string | null>(null)
    const [error, setError] = useState<string | null>(null)

    /**
     * 从URL中提取ID
     * @param url 扫码得到的URL
     * @param paramName 参数名
     * @returns ID或null
     */
    const extractIdFromUrl = (url: string, paramName: string = 'id'): string | null => {
        try {
            // 支持多种URL格式：
            // 1. https://app.leeloong.cn/wx/?id=72
            // 2. https://app.leeloong.cn/wx?id=72
            // 3. id=72

            // 方法1：使用split
            if (url.includes(`${paramName}=`)) {
                const parts = url.split(`${paramName}=`)
                if (parts.length > 1) {
                    // 获取参数值，并去除可能的其他参数
                    const id = parts[1].split('&')[0].split('#')[0]
                    return id || null
                }
            }

            // 方法2：使用URL API (如果是完整URL)
            if (url.startsWith('http://') || url.startsWith('https://')) {
                const urlObj = new URL(url)
                const id = urlObj.searchParams.get(paramName)
                if (id) return id
            }

            return null
        } catch (err) {
            console.error('提取ID失败:', err)
            return null
        }
    }

    /**
     * 扫码绑定设备
     * @param trackingInfo 追踪信息（可选）
     * @param config 扫码配置（可选）
     * @param onSuccess 成功回调（可选）
     * @param onError 失败回调（可选）
     */
    const scanQrcode = (
        trackingInfo?: ScanTrackingInfo,
        config?: ScanQrcodeConfig,
        onSuccess?: (data: ScanSuccessParams) => void,
        onError?: (errorMsg: string) => void
    ) => {
        // 默认配置
        const {
            onlyFromCamera = false,
            scanType = ['qrCode', 'barCode'],
            autoSaveToCache = true,
            cacheKey = 'qrCodeId',
            urlParamName = 'id'
        } = config || {}

        setScanning(true)
        setError(null)

        // 记录追踪事件
        if (trackingInfo) {
            trackEvent(trackingInfo.elementId || '扫码绑定设备', {
                pagePath: trackingInfo.pagePath || '',
                elementId: trackingInfo.elementId || 'scan_qrcode',
                eventProperties: trackingInfo.eventProperties || {}
            })
        }

        Taro.scanCode({
            onlyFromCamera,
            scanType,
            success: (res) => {
                console.log('扫码结果:', res)

                // 提取ID
                const id = extractIdFromUrl(res.result, urlParamName)

                if (!id) {
                    const errorMsg = '无法从二维码中提取ID，请扫描正确的二维码'
                    setError(errorMsg)
                    setScanning(false)

                    Taro.showToast({
                        title: '扫码失败，请重新扫码',
                        icon: 'none'
                    })

                    onError?.(errorMsg)
                    return
                }

                console.log('提取的ID:', id)
                refreshMachineCode(id)
                // 保存到缓存
                if (autoSaveToCache) {
                    setCache(cacheKey, id)
                }

                // 后台调用创建扫码记录API
                createScanRecord(id, false).catch(err => {
                    console.error('创建扫码记录失败（后台运行）:', err)
                    // 后台运行，不显示错误提示，只记录日志
                })

                // 更新状态
                setQrcodeId(id)
                setScanning(false)

                // 调用成功回调
                if (onSuccess) {
                    onSuccess({
                        qrcodeId: id,
                        result: res.result
                    })
                } else {
                    // 默认行为：显示成功提示
                    Taro.showToast({
                        title: '绑定成功',
                        icon: 'success'
                    })
                }
            },
            fail: (err) => {
                const errorMsg = err.errMsg || '扫码失败'
                console.error('扫码失败:', err)
                setError(errorMsg)
                setScanning(false)

                Taro.showToast({
                    title: '扫码失败，请重新扫码',
                    icon: 'none'
                })

                onError?.(errorMsg)
            }
        })
    }

    /**
     * 从缓存中加载二维码ID
     * @param cacheKey 缓存的key名（默认'qrCodeId'）
     * @returns 二维码ID或null
     */
    const loadQrcodeFromCache = (cacheKey: string = 'qrCodeId'): string | null => {
        const cachedId = getCache<string>(cacheKey)
        if (cachedId) {
            setQrcodeId(cachedId)
            setCache('experience_type', 'onsite')
        }
        return cachedId
    }

    /**
     * 清除二维码ID
     * @param cacheKey 缓存的key名（默认'qrCodeId'）
     */
    const clearQrcode = (cacheKey: string = 'qrCodeId') => {
        setQrcodeId(null)
        setCache(cacheKey, null)
    }

    useEffect(() => {
        loadQrcodeFromCache('qrCodeId')
    }, [])
    return {
        scanning,
        qrcodeId,
        error,
        scanQrcode,
        loadQrcodeFromCache,
        clearQrcode,
        setQrcodeId // 允许外部手动设置
    }
}

