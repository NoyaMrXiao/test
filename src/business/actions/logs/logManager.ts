import Taro from '@tarojs/taro'
import { request } from '@/business/actions/api'
import { RequestMethod } from '@/types'
import { routes } from '@/data/route'
import { getCache } from '../qrcode'
import { getTimezoneName } from '@/utils/timezone'
import { 
  createUserBehaviorEvent
} from '../api'

/**
 * 日志管理器 - 负责收集、缓存和批量上传用户行为日志
 */

// 日志存储键名
const LOG_STORAGE_KEY = 'pending_user_logs'
const LOG_UPLOAD_THRESHOLD = 10 // 达到这个数量时自动上传
const LOG_UPLOAD_INTERVAL = 30000 // 30秒自动上传一次
const MAX_LOG_AGE = 7 * 24 * 60 * 60 * 1000 // 7天，超过这个时间的日志会被清理

// 待上传的日志队列
let logQueue: Array<any> = []
let uploadTimer: NodeJS.Timeout | null = null
let isUploading = false

/**
 * 初始化日志管理器
 */
export function initLogManager() {
  console.log('📊 初始化日志管理器')
  
  // 从本地存储加载未上传的日志
  loadPendingLogs()
  
  // 启动定时上传
  startAutoUpload()
  
  // 监听小程序生命周期
  setupLifecycleListeners()
}

/**
 * 从本地存储加载未上传的日志
 */
function loadPendingLogs() {
  try {
    const stored = Taro.getStorageSync(LOG_STORAGE_KEY)
    if (stored && Array.isArray(stored)) {
      // 清理过期的日志（超过7天）
      const now = Date.now()
      const validLogs = stored.filter((log: any) => {
        const logTime = log.timestamp || log.createdAt || 0
        return now - logTime < MAX_LOG_AGE
      })
      
      if (validLogs.length > 0) {
        logQueue = validLogs
        console.log(`📦 加载了 ${logQueue.length} 条待上传日志`)
      } else {
        logQueue = []
        Taro.removeStorageSync(LOG_STORAGE_KEY)
      }
    }
  } catch (error) {
    console.error('加载待上传日志失败:', error)
    logQueue = []
  }
}

/**
 * 保存日志到本地存储
 */
function savePendingLogs() {
  try {
    Taro.setStorageSync(LOG_STORAGE_KEY, logQueue)
  } catch (error) {
    console.error('保存待上传日志失败:', error)
  }
}

/**
 * 添加日志到队列
 */
export async function addLogToQueue(eventData: {
  eventName: string
  pagePath?: string
  elementId?: string
  eventProperties?: Record<string, any>
}): Promise<void> {
  try {
    // 创建完整的用户行为事件对象
    const behaviorEvent = await createUserBehaviorEvent(eventData)
    
    // 获取扫码绑定的二维码ID
    const scannedQrcodeId = getCache<string>('qrCodeId')
    
    // 构建发送给服务器的设备信息
    const serverDeviceInfo = {
      userAgent: `Taro/${behaviorEvent.deviceInfo?.platform || 'unknown'}`,
      platform: behaviorEvent.deviceInfo?.platform || 'unknown',
      language: 'zh-CN',
      timezone: getTimezoneName(),
      system: behaviorEvent.deviceInfo?.system || 'unknown',
      model: behaviorEvent.deviceInfo?.model || 'unknown',
      brand: behaviorEvent.deviceInfo?.brand || 'unknown',
      screenWidth: behaviorEvent.deviceInfo?.screenWidth || 0,
      screenHeight: behaviorEvent.deviceInfo?.screenHeight || 0
    }
    
    // 构建日志对象
    const logEntry = {
      eventId: behaviorEvent.eventId,
      sessionId: behaviorEvent.sessionId,
      eventName: behaviorEvent.eventName,
      qrCodeId: scannedQrcodeId || undefined,
      pagePath: behaviorEvent.pagePath,
      elementId: behaviorEvent.elementId,
      eventProperties: behaviorEvent.eventProperties,
      userProperties: behaviorEvent.userProperties,
      deviceInfo: serverDeviceInfo,
      timestamp: behaviorEvent.timestamp
    }
    
    // 添加到队列
    logQueue.push(logEntry)
    
    // 保存到本地存储
    savePendingLogs()
    
    // 检查是否达到上传阈值
    if (logQueue.length >= LOG_UPLOAD_THRESHOLD) {
      console.log(`📊 日志队列达到阈值 (${LOG_UPLOAD_THRESHOLD})，触发自动上传`)
      await uploadLogsBatch()
    }
  } catch (error) {
    console.error('添加日志到队列失败:', error)
    // 即使失败也不影响主流程
  }
}

/**
 * 批量上传日志
 */
export async function uploadLogsBatch(): Promise<void> {
  // 如果正在上传或队列为空，直接返回
  if (isUploading || logQueue.length === 0) {
    return
  }
  
  isUploading = true
  
  // 复制当前队列并清空（在 try 外部声明，以便在 catch 中使用）
  let logsToUpload: Array<any> = []
  
  try {
    // 复制当前队列并清空
    logsToUpload = [...logQueue]
    logQueue = []
    
    // 立即保存空队列到本地存储
    savePendingLogs()
    
    console.log(`📤 开始批量上传 ${logsToUpload.length} 条日志`)
    
    // 批量上传日志
    await request({
      url: routes.launched.logsBatch.path,
      dev: true,
      showLoading: false,
      options: {
        method: routes.launched.logsBatch.method as RequestMethod,
        data: {
          logs: logsToUpload
        }
      }
    })
    
    console.log(`✅ 成功批量上传 ${logsToUpload.length} 条日志`)
    
  } catch (error) {
    console.error('批量上传日志失败:', error)
    
    // 上传失败，将日志重新放回队列（优先上传失败的日志）
    logQueue = [...logsToUpload, ...logQueue]
    savePendingLogs()
  } finally {
    isUploading = false
  }
}

/**
 * 启动定时上传
 */
function startAutoUpload() {
  // 清除之前的定时器
  if (uploadTimer) {
    clearInterval(uploadTimer)
  }
  
  // 设置定时上传
  uploadTimer = setInterval(async () => {
    if (logQueue.length > 0) {
      console.log(`⏰ 定时上传触发，队列中有 ${logQueue.length} 条日志`)
      await uploadLogsBatch()
    }
  }, LOG_UPLOAD_INTERVAL)
  
  console.log(`⏰ 已启动定时上传，间隔 ${LOG_UPLOAD_INTERVAL / 1000} 秒`)
}

/**
 * 停止定时上传
 */
function stopAutoUpload() {
  if (uploadTimer) {
    clearInterval(uploadTimer)
    uploadTimer = null
  }
}

/**
 * 设置小程序生命周期监听
 */
function setupLifecycleListeners() {
  // 小程序退出时上传
  // 注意：小程序退出时可能来不及上传，所以主要依赖定时上传
  // 但我们可以尝试在页面隐藏时上传
  
  // 获取当前页面栈
  const pages = Taro.getCurrentPages()
  if (pages.length > 0) {
    // 监听页面卸载（小程序退出时）
    // 注意：Taro 小程序环境下，需要在 app.ts 的 useDidHide 中手动调用
  }
}

/**
 * 手动触发上传（用于小程序退出时）
 */
export async function flushLogs(): Promise<void> {
  console.log('🔄 手动触发日志上传')
  stopAutoUpload() // 停止定时器
  await uploadLogsBatch() // 立即上传
}

/**
 * 获取队列中的日志数量
 */
export function getLogQueueSize(): number {
  return logQueue.length
}

/**
 * 清理所有日志（谨慎使用）
 */
export function clearAllLogs(): void {
  logQueue = []
  Taro.removeStorageSync(LOG_STORAGE_KEY)
  console.log('🗑️ 已清理所有日志')
}
