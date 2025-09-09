/**
 * 微信小程序扫码检测工具
 * 用于检测用户是否通过扫码进入小程序
 */
import { getCache, setCache } from '@/actions/qrcode'

import Taro from '@tarojs/taro'
import { ScanDetectionResult, WechatLaunchOptions } from '@/types'

/**
 * 检测用户是否通过扫码进入小程序（禁止长按识别和相册选取）
 * @param options 微信小程序启动参数
 * @returns 扫码检测结果
 */
export function detectScanEntry(options: WechatLaunchOptions): ScanDetectionResult {
  console.log('🔍 开始检测扫码进入...', options)
  
  // 检测扫码进入的几种方式
  let isScanEntry = false
  let scanMethod: 'qrcode_scan' | 'qrcode_url' | 'referrer_scan' | 'path_scan' | '' = ''
  let qrCodeId: string | undefined
  let decodedUrl: string | undefined
  
  // 1. 检查 scene 参数 - 微信小程序扫码进入的标识
  if (options.scene) {
    console.log('📱 scene 参数:', options.scene)
    
    // 扫码方式检测：
    // 1011: 扫描二维码
    // 1012: 长按图片识别二维码（禁止，在app.ts中处理）
    // 1013: 扫描手机相册中选取的二维码（禁止，在app.ts中处理）
    // 1047: 扫描二维码
    // 1048: 长按图片识别二维码
    // 1049: 手机相册选取二维码
    const scanScenes = [1011, 1012, 1013, 1047, 1048, 1049]
    
    if (scanScenes.includes(options.scene)) {
      isScanEntry = true
      scanMethod = 'qrcode_scan'
      console.log('✅ 通过 scene 参数检测到扫码进入，scene:', options.scene)
    }
  }
  
  // 2. 如果检测到扫码进入，检查是否有二维码链接参数
  if (isScanEntry) {
    console.log('🔍 扫码进入检测成功，开始提取二维码ID...')
    console.log('📊 options.query:', options.query)
    
    if (options.query && options.query.q) {
      console.log('🔗 query.q 参数:', options.query.q)
      decodedUrl = decodeURIComponent(options.query.q)
      console.log('🔓 解码后的二维码链接:', decodedUrl)
      
      // 提取二维码ID
      const idMatch = decodedUrl.match(/\?id=([^&]+)/)
      if (idMatch) {
        qrCodeId = idMatch[1]
        console.log('🆔 提取到二维码ID:', qrCodeId)
      } else {
        console.log('⚠️ 未在二维码链接中找到ID参数')
        console.log('🔍 尝试其他ID提取方式...')
        
        // 尝试其他可能的ID提取方式
        const alternativePatterns = [
          /[?&]id=([^&]+)/i,
          /[?&]qr[=:]([^&]+)/i,
          /[?&]qrcode[=:]([^&]+)/i,
          /[?&]code[=:]([^&]+)/i
        ]
        
        for (const pattern of alternativePatterns) {
          const match = decodedUrl.match(pattern)
          if (match) {
            qrCodeId = match[1]
            console.log('🆔 通过备用方式提取到二维码ID:', qrCodeId)
            break
          }
        }
      }
    } else {
      console.log('⚠️ 未找到 query.q 参数')
    }
  }
  
  // 输出检测结果
  if (isScanEntry) {
    console.log('🎉 用户通过扫码进入小程序')
    console.log('📊 扫码方式:', scanMethod)
    if (qrCodeId) {
      console.log('🆔 二维码ID:', qrCodeId)
    }
    if (decodedUrl) {
      console.log('🔗 解码链接:', decodedUrl)
    }
  } else {
    console.log('❌ 用户非扫码进入小程序')
    console.log('📱 进入方式: 直接启动或其他方式')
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

/**
 * 检测用户是否通过扫码进入小程序（宽松模式，支持多种扫码方式）
 * @param options 微信小程序启动参数
 * @returns 扫码检测结果
 */
export function detectScanEntryLoose(options: WechatLaunchOptions): ScanDetectionResult {
  console.log('🔍 开始检测扫码进入（宽松模式）...', options)
  
  // 检测扫码进入的几种方式
  let isScanEntry = false
  let scanMethod: 'qrcode_scan' | 'qrcode_url' | 'referrer_scan' | 'path_scan' | '' = ''
  let qrCodeId: string | undefined
  let decodedUrl: string | undefined
  
  // 1. 检查 scene 参数 - 微信小程序扫码进入的标识
  if (options.scene) {
    console.log('📱 scene 参数:', options.scene)
    
    // 微信小程序 scene 值说明：
    // 1011: 扫描二维码（主要扫码方式）
    // 1047: 扫描二维码
    // 1048: 长按图片识别二维码
    // 1049: 手机相册选取二维码
    // 1012: 长按图片识别二维码
    // 1013: 手机相册选取二维码
    const scanScenes = [1011, 1047, 1048, 1049, 1012, 1013]
    
    if (scanScenes.includes(options.scene)) {
      isScanEntry = true
      scanMethod = 'qrcode_scan'
      console.log('✅ 通过 scene 参数检测到扫码进入')
    }
  }
  
  // 2. 检查 query 参数中的 q 参数 - 包含二维码链接
  if (options.query && options.query.q) {
    console.log('🔗 query.q 参数:', options.query.q)
    decodedUrl = decodeURIComponent(options.query.q)
    console.log('🔓 解码后的二维码链接:', decodedUrl)
    
    // 检查是否包含二维码相关参数
    const qrPatterns = [
      /\?id=([^&]+)/,           // ?id=xxx
      /[?&]qr[=:]([^&]+)/i,     // ?qr=xxx 或 ?qr:xxx
      /[?&]qrcode[=:]([^&]+)/i, // ?qrcode=xxx 或 ?qrcode:xxx
      /[?&]code[=:]([^&]+)/i,   // ?code=xxx 或 ?code:xxx
    ]
    
    for (const pattern of qrPatterns) {
      const match = decodedUrl.match(pattern)
      if (match) {
        isScanEntry = true
        scanMethod = 'qrcode_url'
        qrCodeId = match[1]
        console.log('✅ 通过 query.q 参数检测到扫码进入，二维码ID:', qrCodeId)
        break
      }
    }
    
    // 如果没有匹配到具体模式，但包含二维码相关关键词，也认为是扫码
    if (!isScanEntry && (
      decodedUrl.includes('qr') || 
      decodedUrl.includes('qrcode') || 
      decodedUrl.includes('scan') ||
      decodedUrl.includes('code')
    )) {
      isScanEntry = true
      scanMethod = 'qrcode_url'
      console.log('✅ 通过关键词检测到扫码进入')
    }
  }
  
  // 3. 检查 referrerInfo - 从其他小程序或H5页面跳转
  if (options.referrerInfo && options.referrerInfo.appId) {
    console.log('🔗 referrerInfo:', options.referrerInfo)
    
    // 如果是从其他小程序跳转过来，可能也是扫码
    if (options.referrerInfo.appId !== 'wx' || options.referrerInfo.extraData) {
      isScanEntry = true
      scanMethod = 'referrer_scan'
      console.log('✅ 通过 referrerInfo 检测到扫码进入')
    }
  }
  
  // 4. 检查启动参数中的其他扫码标识
  if (options.path && (
    options.path.includes('scan') || 
    options.path.includes('qr') ||
    options.path.includes('code')
  )) {
    isScanEntry = true
    scanMethod = 'path_scan'
    console.log('✅ 通过 path 参数检测到扫码进入')
  }
  
  // 输出检测结果
  if (isScanEntry) {
    console.log('🎉 用户通过扫码进入小程序')
    console.log('📊 扫码方式:', scanMethod)
    if (qrCodeId) {
      console.log('🆔 二维码ID:', qrCodeId)
    }
    if (decodedUrl) {
      console.log('🔗 解码链接:', decodedUrl)
    }
  } else {
    console.log('❌ 用户非扫码进入小程序')
    console.log('📱 进入方式: 直接启动或其他方式')
  }
  
  return {
    isScanEntry,
    scanMethod,
    qrCodeId,
    decodedUrl,
    options
  }
}
