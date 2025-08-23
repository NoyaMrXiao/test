import Taro from '@tarojs/taro'
import { BASE_URL_DEV, BASE_URL_PROD } from '@/data/route'
import { routes } from '@/data/route'
import { ApiResponse, RequestMethod } from '@/types'

/**
 * 用户行为追踪事件接口
 */
interface UserBehaviorEvent {
  eventId: string                        // 事件唯一标识，必填
  sessionId: string                      // 会话ID，必填
  eventName: string                      // 事件名称，必填
  pagePath?: string                      // 页面路径，可选
  elementId?: string                     // 元素ID，可选
  eventProperties?: Record<string, any>  // 事件属性，可选
  userProperties?: Record<string, any>   // 用户属性，可选
  deviceInfo?: {                         // 设备信息，可选
    platform?: string
    version?: string
    system?: string
    model?: string
    brand?: string
    screenWidth?: number
    screenHeight?: number
  }
  locationInfo?: {                       // 位置信息，可选
    province?: string
    city?: string
    latitude?: number
    longitude?: number
  }
  timestamp: number                      // 时间戳(毫秒)，必填
}



/**
 * 追踪信息接口（保持向后兼容）
 */
interface TrackingInfo {
  event_id?: string
  session_id?: string
  event_type?: string
  page_name?: string
  element_id?: string
  timestamp?: number
  device_info?: {
    device_id?: string
    device_type?: string
    app_version?: string
  }
}

/**
 * 请求选项接口
 */
interface RequestOptions {
  method?: RequestMethod
  data?: any
  header?: Record<string, string>
  tracking?: TrackingInfo
}

/**
 * 生成唯一事件ID
 */
function generateEventId(): string {
  return `event_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

/**
 * 会话管理系统 - 支持多层会话追踪
 */

/**
 * 设备ID - 永久标识符（用于用户识别）
 */
function getDeviceId(): string {
  let deviceId = Taro.getStorageSync('device_id')
  if (!deviceId) {
    deviceId = `device_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    Taro.setStorageSync('device_id', deviceId)
  }
  return deviceId
}

/**
 * App会话ID - 每次启动小程序生成（用于行为轨迹追踪）
 */
export function generateAppSession(): string {
  const appSessionId = `app_session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  const appSessionData = {
    sessionId: appSessionId,
    startTime: Date.now(),
    lastActivity: Date.now(),
    launchCount: (Taro.getStorageSync('launch_count') || 0) + 1
  }

  Taro.setStorageSync('current_app_session', appSessionData)
  Taro.setStorageSync('launch_count', appSessionData.launchCount)

  return appSessionId
}

/**
 * 活动会话ID - 基于用户活动的会话（30分钟无活动自动过期）
 */
function getActivitySession(): string {
  const stored = Taro.getStorageSync('activity_session')
  const now = Date.now()
  const ACTIVITY_TIMEOUT = 30 * 60 * 1000 // 30分钟

  if (stored && (now - stored.lastActivity < ACTIVITY_TIMEOUT)) {
    // 更新最后活动时间
    stored.lastActivity = now
    Taro.setStorageSync('activity_session', stored)
    return stored.sessionId
  }

  // 生成新的活动会话
  const newActivitySession = {
    sessionId: `activity_${now}_${Math.random().toString(36).substr(2, 9)}`,
    startTime: now,
    lastActivity: now
  }

  Taro.setStorageSync('activity_session', newActivitySession)
  return newActivitySession.sessionId
}

/**
 * 获取当前会话信息
 */
export function getCurrentSessionInfo() {
  return {
    deviceId: getDeviceId(),
    appSessionId: Taro.getStorageSync('current_app_session')?.sessionId || 'unknown',
    activitySessionId: getActivitySession(),
    launchCount: Taro.getStorageSync('launch_count') || 0
  }
}

/**
 * 获取用户属性
 */
function getUserProperties(): Record<string, any> {
  const userInfo = Taro.getStorageSync('userInfo')
  if (!userInfo) return {}

  return {
    nickName: userInfo.nickName,
    gender: userInfo.gender,
    homeCity: userInfo.homeCity,
    vip_level: userInfo.vipLevel || 'normal', // 如果有会员等级
    registration_date: userInfo.createTime
  }
}


/**
 * 获取设备信息（新版本格式）
 */
async function getDeviceInfoNew(): Promise<UserBehaviorEvent['deviceInfo']> {
  try {
    const systemInfo = await Taro.getWindowInfo()
    const deviceInfo = await Taro.getDeviceInfo()
    const appInfo = Taro.getAppBaseInfo()

    const deviceInfoResult = {
      platform: 'miniprogram',
      version: appInfo.version || '1.0.0',
      system: deviceInfo.system,
      model: deviceInfo.model,
      brand: deviceInfo.brand,
      screenWidth: systemInfo.screenWidth,
      screenHeight: systemInfo.screenHeight
    }

    console.log('设备信息获取成功:', deviceInfoResult)
    return deviceInfoResult
  } catch (error) {
    console.error('获取设备信息失败:', error)
    return {
      platform: 'miniprogram',
      version: '1.0.0',
      system: 'unknown',
      model: 'unknown'
    }
  }
}

/**
 * 验证设备信息是否完整获取
 */
function validateDeviceInfo(deviceInfo: UserBehaviorEvent['deviceInfo']): boolean {
  return !!(
    deviceInfo &&
    deviceInfo.platform &&
    deviceInfo.system &&
    deviceInfo.model &&
    deviceInfo.system !== 'unknown' &&
    deviceInfo.model !== 'unknown'
  )
}

/**
 * 获取当前页面信息
 */
function getCurrentPageInfo() {
  const pages = Taro.getCurrentPages()
  const currentPage = pages[pages.length - 1]
  return {
    page_name: currentPage?.route || 'unknown',
    page_params: currentPage?.options || {}
  }
}


/**
 * 通用请求函数（支持类型推导、默认参数、统一错误处理和用户行为追踪）
 * @param url 接口路径（会自动拼接 BASE_URL）
 * @param options 请求配置参数
 * @returns Promise<T>
 */
export async function request<T>({
  url,
  isAuthRequired = true,
  dev = true,
  options = {},
  showLoading = true
}: {
  url: string
  dev?: boolean
  isAuthRequired?: boolean
  options?: RequestOptions
  showLoading?: boolean
}) {
  try {
    // 获取认证 token
    const token = Taro.getStorageSync('token')
    const userInfo = Taro.getStorageSync('userInfo')

    console.log('当前用户信息:', userInfo)
    console.log('当前token:', token)

    // 如果需要认证但没有 token，则提示登录
    if (isAuthRequired && !token) {
      console.warn('需要认证但未找到 token')
      Taro.showToast({
        title: '请先登录',
        icon: 'none',
      })
      return Promise.reject(new Error('请先登录'))
    }

    // 检查是否需要刷新 token
    if (token && shouldRefreshToken()) {
      console.log('Token 即将过期，提前刷新...')
      const refreshResult = await refreshToken()
      if (!refreshResult) {
        console.warn('Token 刷新失败，继续使用当前 token')
      }
    }

    const requestUrl = dev ? BASE_URL_DEV + url : BASE_URL_PROD + url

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
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
      console.log('已添加 Bearer token 到请求头')
    }

    const res = await Taro.request<ApiResponse<T>>({
      url: requestUrl,
      method: options.method || 'GET' as RequestMethod,
      data: options.data || {},
      header: headers,
    })

    if (res.data.success) {
      return res.data.data
    } else {
      // 检查是否是 token 过期错误
      if (res.data.message?.includes('token') || res.data.message?.includes('unauthorized') || res.statusCode === 401) {
        console.warn('Token 可能已过期，尝试刷新...')

        // 尝试刷新 token
        const refreshResult = await refreshToken()
        if (refreshResult) {
          // 重新发起原请求
          console.log('Token 刷新成功，重新发起请求')
          return await request<T>({ url, isAuthRequired, dev, options })
        }
      }

      if (res.statusCode === 429) {
        Taro.showToast({
          title: '请求过于频繁，请稍后再试',
          icon: 'none',
        })
        return Promise.reject(new Error('请求过于频繁，请稍后再试'))
      }
      // 后端接口返回错误
      Taro.showToast({
        title: `网络错误，请稍后重试`,
        icon: 'none',
      })
      return Promise.reject(new Error(`HTTP ${res.data.message}`))
    }

  } catch (err) {
    // 网络错误、断网、超时等
    Taro.showToast({
      title: '网络异常',
      icon: 'none',
    })
    return Promise.reject(err)
  } finally {
    if (showLoading) {
      Taro.hideToast()
    }
    if (showLoading) {
      Taro.hideLoading()
    }
  }
}



/**
 * 创建完整的用户行为事件对象
 */
export async function createUserBehaviorEvent(params: {
  eventName: string
  pagePath?: string
  elementId?: string
  eventProperties?: Record<string, any>
  includeLocation?: boolean
}): Promise<UserBehaviorEvent> {
  const deviceInfo = await getDeviceInfoNew()
  const pageInfo = getCurrentPageInfo()
  const sessionInfo = getCurrentSessionInfo()

  // 验证设备信息是否完整
  const isDeviceInfoComplete = validateDeviceInfo(deviceInfo)
  if (!isDeviceInfoComplete) {
    console.warn('设备信息获取不完整:', deviceInfo)
  }

  const event: UserBehaviorEvent = {
    eventId: generateEventId(),
    sessionId: sessionInfo.activitySessionId,
    eventName: params.eventName,
    pagePath: params.pagePath || pageInfo.page_name,
    elementId: params.elementId,
    eventProperties: {
      ...params.eventProperties,
      device_info_complete: isDeviceInfoComplete
    },
    userProperties: getUserProperties(),
    deviceInfo,
    timestamp: Date.now()
  }

  // 可选：获取位置信息
  if (params.includeLocation) {
    try {
      const location = await Taro.getLocation({ type: 'gcj02' })
      event.locationInfo = {
        latitude: location.latitude,
        longitude: location.longitude
        // province 和 city 需要通过地理编码获取，这里暂时省略
      }
    } catch (error) {
      console.log('获取位置信息失败:', error)
    }
  }

  console.log('创建用户行为事件:', {
    eventName: event.eventName,
    deviceInfoComplete: isDeviceInfoComplete,
    deviceModel: deviceInfo?.model,
    deviceSystem: deviceInfo?.system
  })

  return event
}

/**
 * 专门的追踪请求函数，用于发送用户行为数据（新版本）
 * 使用新的 /logs 接口
 */
export async function trackUserBehavior(eventData: {
  eventName: string
  pagePath?: string
  elementId?: string
  eventProperties?: Record<string, any>
  includeLocation?: boolean
}) {
  try {
    const behaviorEvent = await createUserBehaviorEvent(eventData)
    console.log('发送用户行为事件:', behaviorEvent)

    // 使用新的 /logs 接口
    return await request({
      url: routes.launched.addOperLog.path,
      dev: true,
      options: {
        method: routes.launched.addOperLog.method as RequestMethod,
        data: {
          eventId: behaviorEvent.eventId,
          sessionId: behaviorEvent.sessionId,
          eventName: behaviorEvent.eventName,
          pagePath: behaviorEvent.pagePath,
          elementId: behaviorEvent.elementId,
          eventProperties: behaviorEvent.eventProperties,
          userProperties: behaviorEvent.userProperties,
          deviceInfo: {
            userAgent: `Taro/${behaviorEvent.deviceInfo?.platform || 'unknown'}`,
            platform: behaviorEvent.deviceInfo?.platform || '',
            screenResolution: `${behaviorEvent.deviceInfo?.screenWidth || 0}x${behaviorEvent.deviceInfo?.screenHeight || 0}`,
            language: 'zh-CN',
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
          },
          locationInfo: behaviorEvent.locationInfo ? {
            country: 'China',
            region: behaviorEvent.locationInfo.province || '',
            city: behaviorEvent.locationInfo.city || '',
            latitude: behaviorEvent.locationInfo.latitude,
            longitude: behaviorEvent.locationInfo.longitude
          } : undefined,
          timestamp: behaviorEvent.timestamp
        }
      }
    })
  } catch (error) {
    console.error('用户行为追踪失败:', error)
    // 追踪失败不应该影响主要功能
  }
}

/**
 * 通用事件追踪函数 - 简化版本
 * 替代之前多个专门的追踪函数
 */
export async function trackEvent(
  eventName: string,
  options: {
    pagePath?: string
    elementId?: string
    eventProperties?: Record<string, any>
    includeLocation?: boolean
  } = {}
) {
  const sessionInfo = getCurrentSessionInfo()

  // 自动添加会话信息到事件属性中
  const enhancedProperties = {
    ...options.eventProperties,
    app_session_id: sessionInfo.appSessionId,
    activity_session_id: sessionInfo.activitySessionId,
    device_id: sessionInfo.deviceId
  }

  return await trackUserBehavior({
    eventName,
    pagePath: options.pagePath,
    elementId: options.elementId,
    eventProperties: enhancedProperties,
    includeLocation: options.includeLocation
  })
}


/**
 * 检查 token 是否需要刷新
 */
function shouldRefreshToken(): boolean {
  const tokenExpiry = Taro.getStorageSync('tokenExpiry')
  if (!tokenExpiry) return false

  const now = Date.now()
  const expiryTime = parseInt(tokenExpiry)
  const timeUntilExpiry = expiryTime - now

  // 如果 token 在 5 分钟内过期，则刷新
  return timeUntilExpiry < 5 * 60 * 1000
}

/**
 * 清理认证信息
 */
export function clearAuthInfo() {
  Taro.removeStorageSync('token')
  Taro.removeStorageSync('refreshToken')
  Taro.removeStorageSync('tokenExpiry')
  Taro.removeStorageSync('userInfo')
  console.log('认证信息已清理')
}

/**
 * 检查认证状态
 */
export function checkAuthStatus() {
  const token = Taro.getStorageSync('token')
  const userInfo = Taro.getStorageSync('userInfo')
  const tokenExpiry = Taro.getStorageSync('tokenExpiry')

  if (!token || !userInfo) {
    return { isAuthenticated: false, reason: 'no_token_or_user' }
  }

  if (tokenExpiry) {
    const now = Date.now()
    const expiryTime = parseInt(tokenExpiry)
    if (now >= expiryTime) {
      return { isAuthenticated: false, reason: 'token_expired' }
    }
  }

  return {
    isAuthenticated: true,
    userInfo,
    tokenExpiry: tokenExpiry ? new Date(parseInt(tokenExpiry)).toISOString() : null
  }
}

/**
 * 刷新访问令牌
 */
async function refreshToken(): Promise<boolean> {
  try {
    const refreshToken = Taro.getStorageSync('refreshToken')
    if (!refreshToken) {
      console.warn('没有找到 refresh token')
      return false
    }

    console.log('开始刷新 token...')

    // 调用刷新 token 接口
    const response = await Taro.request<ApiResponse<{
      accessToken: string
      refreshToken: string
      expiresIn: number
    }>>({
      url: (process.env.NODE_ENV === 'development' ? BASE_URL_DEV : BASE_URL_PROD) + '/auth/refresh',
      method: 'POST',
      data: {
        refreshToken: refreshToken
      },
      header: {
        'Content-Type': 'application/json'
      }
    })

    if (response.data.success && response.data.data) {
      const { accessToken, refreshToken: newRefreshToken } = response.data.data

      // 更新本地存储的 token
      Taro.setStorageSync('token', accessToken)
      Taro.setStorageSync('refreshToken', newRefreshToken)

      console.log('Token 刷新成功')
      return true
    } else {
      console.error('Token 刷新失败:', response.data.message)
      // 刷新失败时清理认证信息
      clearAuthInfo()
      return false
    }
  } catch (error) {
    console.error('Token 刷新异常:', error)
    // 刷新异常时清理认证信息
    clearAuthInfo()
    return false
  }
}

/**
 * 发送测试数据并获取结果
 */
export async function submitTestData(testData: {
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
  console.log('🚀 开始发送测试数据到API...')
  console.log('📊 测试数据详情:', {
    答案数量: testData.answers?.length || 0,
    开始时间: new Date(testData.startTime).toLocaleString(),
    结束时间: testData.endTime ? new Date(testData.endTime).toLocaleString() : '未设置',
    总题数: testData.totalQuestions,
    完成题数: testData.completedQuestions,
    用户名: testData.userName || '未设置'
  })

  if (testData.answers && testData.answers.length > 0) {
    console.log('📝 答案详情:')
    testData.answers.forEach((answer, index) => {
      console.log(`  第${index + 1}题: ${answer.question} -> ${answer.selectedOption}`)
    })
  }

  try {
    console.log('🌐 准备发送API请求...')
    console.log('📍 请求URL:', routes.launched.aiGenerate.path)
    console.log('🔧 请求方法:', routes.launched.aiGenerate.method)
    console.log('📦 请求数据:', {
      content: JSON.stringify(testData),
      contentLength: JSON.stringify(testData).length,
      timestamp: Date.now()
    })

    const startTime = Date.now()

    const response = await request<{
      recipeId: string
    }>({
      url: routes.launched.aiGenerate.path,
      dev: true,
      showLoading: false,
      options: {
        method: routes.launched.aiGenerate.method as RequestMethod,
        data: {
          content: JSON.stringify(testData),
        }
      }
    })

    const endTime = Date.now()
    const duration = endTime - startTime

    console.log('✅ API请求成功!')
    console.log('⏱️  请求耗时:', duration, 'ms')
    console.log('📥 响应数据:', response)

    return response
  } catch (error) {
    console.error('❌ API请求失败!')
    console.error('🚨 错误详情:', error)

    if (error instanceof Error) {
      console.error('📋 错误名称:', error.name)
      console.error('💬 错误消息:', error.message)
      console.error('📚 错误堆栈:', error.stack)
    }

    // 记录失败时的测试数据，便于调试
    console.error('📊 失败的测试数据:', testData)

    throw error
  }
}