/**
 * 扫码检测 Hook
 * 用于在页面中检测用户是否通过扫码进入
 */

import { useEffect, useState } from 'react'
import { useLoad } from '@tarojs/taro'
import { detectScanEntry, detectScanEntryLoose, getQrCodeId, hasQrCodeId } from '@/utils/scanDetection'
import { ScanDetectionResult, WechatLaunchOptions } from '@/types'

interface UseScanDetectionOptions {
  strict?: boolean // 是否使用严格模式（只允许 scene=1011）
  onScanDetected?: (result: ScanDetectionResult) => void // 扫码检测成功回调
  onNonScanDetected?: (result: ScanDetectionResult) => void // 非扫码检测回调
}

export function useScanDetection(options: UseScanDetectionOptions = {}) {
  const { strict = true, onScanDetected, onNonScanDetected } = options
  
  const [scanResult, setScanResult] = useState<ScanDetectionResult | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  
  useLoad((loadOptions) => {
    console.log('🔍 页面加载，开始检测扫码...', loadOptions)
    setIsLoading(true)
    
    // 使用严格模式或宽松模式检测
    const result = strict 
      ? detectScanEntry(loadOptions as WechatLaunchOptions)
      : detectScanEntryLoose(loadOptions as WechatLaunchOptions)
    
    setScanResult(result)
    setIsLoading(false)
    
    // 触发回调
    if (result.isScanEntry) {
      onScanDetected?.(result)
    } else {
      onNonScanDetected?.(result)
    }
  })
  
  return {
    scanResult,
    isLoading,
    isScanEntry: scanResult?.isScanEntry || false,
    scanMethod: scanResult?.scanMethod || '',
    qrCodeId: scanResult?.qrCodeId,
    decodedUrl: scanResult?.decodedUrl,
    hasStoredQrCodeId: hasQrCodeId(),
    storedQrCodeId: getQrCodeId()
  }
}

/**
 * 简化版扫码检测 Hook（只返回是否扫码进入）
 */
export function useIsScanEntry() {
  const { isScanEntry, isLoading } = useScanDetection()
  
  return {
    isScanEntry,
    isLoading
  }
}
