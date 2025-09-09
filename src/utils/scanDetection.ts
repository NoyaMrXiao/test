/**
 * 微信小程序扫码检测工具
 * 用于检测用户是否通过扫码进入小程序
 */
import { getCache, setCache } from '@/actions/qrcode'

import Taro from '@tarojs/taro'
import { ScanDetectionResult, WechatLaunchOptions } from '@/types'

/**
 * 检测用户是否通过扫码进入小程序
 * @param options 微信小程序启动参数
 * @returns 扫码检测结果
 */
export function detectScanEntry(options: WechatLaunchOptions): ScanDetectionResult {
  console.log('🔍 检测扫码进入...', options)
  
  let isScanEntry = false
  let scanMethod: 'qrcode_scan' | 'qrcode_url' | 'referrer_scan' | 'path_scan' | '' = ''
  let qrCodeId: string | undefined
  let decodedUrl: string | undefined
  
  // 检查 scene 参数
  if (options.scene) {
    console.log('📱 scene 参数:', options.scene)
    
    // 所有扫码方式都认为是扫码进入
    const scanScenes = [1011, 1012, 1013, 1047, 1048, 1049]
    
    if (scanScenes.includes(options.scene)) {
      isScanEntry = true
      scanMethod = 'qrcode_scan'
      console.log('✅ 扫码进入，scene:', options.scene)
    }
  }
  
  // 提取二维码ID
  if (isScanEntry && options.query && options.query.q) {
    decodedUrl = decodeURIComponent(options.query.q)
    console.log('🔓 二维码链接:', decodedUrl)
    
    // 提取ID
    const idMatch = decodedUrl.match(/\?id=([^&]+)/)
    if (idMatch) {
      qrCodeId = idMatch[1]
      console.log('🆔 二维码ID:', qrCodeId)
    }
  }
  
  return {
    isScanEntry,
    scanMethod,
    qrCodeId,
    decodedUrl,
    options
  }
}

/**
 * 保存二维码ID到缓存
 * @param qrCodeId 二维码ID
 */
export function saveQrCodeId(qrCodeId: string): void {
  try {
    setCache('qrCodeId', qrCodeId)
    console.log('💾 二维码ID已保存到缓存:', qrCodeId)
  } catch (error) {
    console.error('❌ 保存二维码ID失败:', error)
  }
}

/**
 * 从缓存获取二维码ID
 * @returns 二维码ID或null
 */
export function getQrCodeId(): string | null {
  try {
    return getCache('qrCodeId') || null
  } catch (error) {
    console.error('❌ 获取二维码ID失败:', error)
    return null
  }
}

/**
 * 清除二维码ID缓存
 */
export function clearQrCodeId(): void {
  try {
    Taro.removeStorageSync('qrCodeId')
    console.log('🗑️ 二维码ID缓存已清除')
  } catch (error) {
    console.error('❌ 清除二维码ID缓存失败:', error)
  }
}

/**
 * 检查是否已保存二维码ID
 * @returns 是否已保存二维码ID
 */
export function hasQrCodeId(): boolean {
  return getQrCodeId() !== null
}

