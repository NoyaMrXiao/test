import { useState, useRef, useCallback } from 'react'
import Taro, { useLoad as taroUseLoad } from '@tarojs/taro'
import { routes } from '@/data/route'
import { request, trackUserBehavior } from '@/actions/api'
import { RequestMethod } from '@/types'

/**
 * usePageData 配置选项
 */
interface UsePageDataOptions {
  url: string
  method?: RequestMethod
  postData?: Record<string, any>
  isAuthRequired?: boolean
  isDev?: boolean
  pageName?: string
  onSuccess?: (data: any) => void
  onError?: (error: string) => void
}

/**
 * usePageData 返回值类型
 */
interface UsePageDataReturn<T> {
  data: T | null
  error: string | null
  refresh: () => Promise<void>
  reload: () => void
  setData: (data: T | null) => void
}

/**
 * 列表数据配置选项
 */
interface UseListDataOptions extends UsePageDataOptions {
  pageSize?: number
  currentPage?: number
}

/**
 * 检查用户登录状态
 */
const checkAuthStatus = (isAuthRequired: boolean, url: string): boolean => {
  if (!isAuthRequired) return true
  
  const token = Taro.getStorageSync('token')
  const isPublicRoute = url === routes.launched.recommend.path
  
  if (!token && !isPublicRoute) {
    Taro.showToast({
      title: '请先登录',
      icon: 'none',
      duration: 2000
    })
    Taro.navigateTo({
      url: '/pages/login/index'
    })
    return false
  }
  
  return true
}

/**
 * 处理 API 响应数据
 */
const processResponseData = (res: any): any => {
  if (!res || typeof res !== 'object') {
    throw new Error('数据格式错误')
  }
  
  // 兼容不同的响应格式
  return res.data !== undefined ? res.data : res
}

/**
 * 页面数据加载钩子
 * 
 * @description 提供统一的页面数据加载、错误处理和状态管理功能
 * @example
 * ```typescript
 * const { data, loading, error, refresh } = usePageData<User[]>({
 *   url: '/api/users',
 *   method: 'GET',
 *   pageName: 'UserList'
 * })
 * ```
 */
export function usePageData<T = any>(options: UsePageDataOptions): UsePageDataReturn<T> {
  const {
    url,
    method = 'GET',
    postData,
    isAuthRequired = false,
    isDev = true,
    pageName,
    onSuccess,
    onError
  } = options

  // 状态管理
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<string | null>(null)
  
  // 初始化状态追踪
  const isInitialized = useRef(false)
  const isLoadingRef = useRef(false)

  /**
   * 核心数据加载逻辑
   */
  const loadData = useCallback(async (showLoading = true): Promise<void> => {
    // 防止重复请求
    if (isLoadingRef.current) {
      console.log(`${pageName || 'Page'} 正在加载中，跳过重复请求`)
      return
    }

    isLoadingRef.current = true
    setError(null)

    try {
      // 检查登录状态
      if (!checkAuthStatus(isAuthRequired, url)) {
        isLoadingRef.current = false
        return
      }

      // 显示加载提示
      if (showLoading) {
        Taro.showLoading({
          title: isInitialized.current ? '刷新中...' : '加载中...',
          mask: true
        })
      }

      console.log(`${pageName || 'Page'} 开始请求数据:`, { url, method, postData })

      // 发送请求
      const response = await request({
        url,
        isAuthRequired,
        dev: isDev,
        options: {
          method,
          data: postData
        }
      })
      console.log('response', response)

      trackUserBehavior({
        eventType: 'page_view',
        eventName: url,
        pagePath: pageName,
        eventProperties: {
          method,
          data: postData,
          response: response
        }
      })
      // 处理响应数据
      const processedData = processResponseData(response)
      
      setData(processedData)
      
      // 触发成功回调
      if (!isInitialized.current) {
        isInitialized.current = true
        onSuccess?.(processedData)
      }

      console.log(`${pageName || 'Page'} 数据加载成功:`, processedData)

    } catch (err) {
      console.error(`${pageName || 'Page'} 数据加载失败:`, err)
      
      const errorMessage = err instanceof Error ? err.message : '网络请求失败'
      setError(errorMessage)
      
      // 触发错误回调
      if (!isInitialized.current) {
        isInitialized.current = true
        onError?.(errorMessage)
      }

      // 显示错误提示
      Taro.showToast({
        title: errorMessage,
        icon: 'none',
        duration: 2000
      })
      
    } finally {
      isLoadingRef.current = false
      if (showLoading) {
        Taro.hideLoading()
      }
      Taro.hideToast()
    }
  }, [url, method, postData, isAuthRequired, isDev, pageName, onSuccess, onError])

  /**
   * 页面加载时自动执行数据加载
   */
  taroUseLoad(() => {
    console.log(`${pageName || 'Page'} 页面开始加载`)
    loadData()
  })

  /**
   * 手动刷新数据
   */
  const refresh = useCallback(async (): Promise<void> => {
    console.log(`${pageName || 'Page'} 手动刷新数据`)
    await loadData(true)
  }, [loadData, pageName])

  /**
   * 重新加载页面
   */
  const reload = useCallback((): void => {
    console.log(`${pageName || 'Page'} 重新加载页面`)
    
    const currentPages = Taro.getCurrentPages()
    const currentPage = currentPages[currentPages.length - 1]
    
    if (currentPage?.route) {
      Taro.reLaunch({
        url: '/' + currentPage.route
      })
    } else {
      console.log(`${pageName || 'Page'} 无法获取当前页面路由，执行数据刷新`)
      refresh()
    }
  }, [pageName, refresh])

  /**
   * 手动设置数据
   */
  const setDataManually = useCallback((newData: T | null): void => {
    console.log(`${pageName || 'Page'} 手动设置数据:`, newData)
    setData(newData)
  }, [pageName])

  return {
    data,
    error,
    refresh,
    reload,
    setData: setDataManually
  }
}

/**
 * 列表数据加载钩子
 * 
 * @description 专门用于列表数据的加载，支持分页参数
 * @example
 * ```typescript
 * const { data, loading, error, refresh } = useListData<User>({
 *   url: '/api/users',
 *   pageSize: 20,
 *   currentPage: 1,
 *   pageName: 'UserList'
 * })
 * ```
 */
export function useListData<T = any>(options: UseListDataOptions): UsePageDataReturn<T[]> {
  const { 
    pageSize = 10, 
    currentPage = 1, 
    ...restOptions 
  } = options

  return usePageData<T[]>({
    ...restOptions,
    postData: {
      ...restOptions.postData,
      pageSize,
      currentPage
    }
  })
}

/**
 * 导出类型定义供外部使用
 */
export type {
  UsePageDataOptions,
  UsePageDataReturn,
  UseListDataOptions,
  RequestMethod
}