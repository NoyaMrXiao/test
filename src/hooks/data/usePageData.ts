import { useState, useRef, useCallback } from 'react'
import Taro, { useLoad as taroUseLoad } from '@tarojs/taro'
import { routes } from '@/data/route'
import { request } from '@/business/actions/api'
import { RequestMethod, PaginatedResponse, RecipeSummary } from '@/types'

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
 * 分页数据配置选项
 */
interface UsePaginatedDataOptions extends UsePageDataOptions {
  pageSize?: number
  initialPage?: number
  enableAutoLoad?: boolean
}

/**
 * 分页状态
 */
interface PaginationState {
  currentPage: number
  pageSize: number
  total: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
  isLoading: boolean
  isRefreshing: boolean
  hasMore: boolean
}

/**
 * 分页数据返回值类型
 */
interface UsePaginatedDataReturn<T> {
  data: T[]
  pagination: PaginationState
  error: string | null
  refresh: () => Promise<void>
  loadMore: () => Promise<void>
  goToPage: (page: number) => Promise<void>
  setPageSize: (pageSize: number) => void
  reset: () => void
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
 * 处理分页响应数据
 */
const processPaginatedResponseData = (res: any): { data: any[], pagination: any } => {
  if (!res || typeof res !== 'object') {
    throw new Error('数据格式错误')
  }
  
  // 检查是否为分页响应格式
  if (res.data && res.pagination) {
    return {
      data: res.data,
      pagination: res.pagination
    }
  }
  
  // 兼容非分页格式，将整个响应作为数据
  return {
    data: res.data !== undefined ? res.data : res,
    pagination: {
      page: 1,
      limit: 10,
      total: Array.isArray(res.data) ? res.data.length : 1,
      totalPages: 1,
      hasNext: false,
      hasPrev: false
    }
  }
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
 * 分页数据加载钩子
 * 
 * @description 专门用于分页数据的加载，支持分页状态管理和加载更多功能
 * @example
 * ```typescript
 * const { data, pagination, error, refresh, loadMore } = usePaginatedData<RecipeSummary>({
 *   url: '/api/recipes',
 *   pageSize: 20,
 *   initialPage: 1,
 *   pageName: 'RecipeList'
 * })
 * ```
 */
export function usePaginatedData<T = any>(options: UsePaginatedDataOptions): UsePaginatedDataReturn<T> {
  const {
    pageSize = 10,
    initialPage = 1,
    enableAutoLoad = true,
    ...restOptions
  } = options

  // 分页状态管理
  const [pagination, setPagination] = useState<PaginationState>({
    currentPage: initialPage,
    pageSize,
    total: 0,
    totalPages: 0,
    hasNext: false,
    hasPrev: false,
    isLoading: false,
    isRefreshing: false,
    hasMore: true
  })

  const [data, setData] = useState<T[]>([])
  const [error, setError] = useState<string | null>(null)
  
  // 初始化状态追踪
  const isInitialized = useRef(false)
  const isLoadingRef = useRef(false)

  /**
   * 构建请求参数
   */
  const buildRequestParams = useCallback((page: number, size: number) => {
    return {
      ...restOptions.postData,
      page,
      limit: size
    }
  }, [restOptions.postData])

  /**
   * 核心数据加载逻辑
   */
  const loadData = useCallback(async (
    page: number = pagination.currentPage,
    size: number = pagination.pageSize,
    isLoadMore: boolean = false,
    showLoading: boolean = true
  ): Promise<void> => {
    // 防止重复请求
    if (isLoadingRef.current) {
      console.log(`${restOptions.pageName || 'Page'} 正在加载中，跳过重复请求`)
      return
    }

    isLoadingRef.current = true
    setError(null)

    // 更新加载状态
    setPagination(prev => ({
      ...prev,
      isLoading: true,
      isRefreshing: !isLoadMore
    }))

    try {
      // 检查登录状态
      if (!checkAuthStatus(restOptions.isAuthRequired || false, restOptions.url)) {
        isLoadingRef.current = false
        setPagination(prev => ({ ...prev, isLoading: false, isRefreshing: false }))
        return
      }

      // 显示加载提示
      if (showLoading && !isLoadMore) {
        Taro.showLoading({
          title: isInitialized.current ? '刷新中...' : '加载中...',
          mask: true
        })
      }

      const requestParams = buildRequestParams(page, size)
      console.log(`${restOptions.pageName || 'Page'} 开始请求分页数据:`, { 
        url: restOptions.url, 
        method: restOptions.method, 
        params: requestParams,
        isLoadMore 
      })

      // 发送请求
      const response = await request({
        url: restOptions.url,
        isAuthRequired: restOptions.isAuthRequired || false,
        dev: restOptions.isDev !== false,
        options: {
          method: restOptions.method || 'GET',
          data: requestParams
        }
      })

      // 处理分页响应数据
      const { data: responseData, pagination: responsePagination } = processPaginatedResponseData(response)

      // 更新数据
      if (isLoadMore) {
        // 加载更多时，追加数据
        setData(prev => [...prev, ...responseData])
      } else {
        // 刷新或首次加载时，替换数据
        setData(responseData)
      }

      // 更新分页状态
      setPagination(prev => ({
        ...prev,
        currentPage: page,
        pageSize: size,
        total: responsePagination.total,
        totalPages: responsePagination.totalPages,
        hasNext: responsePagination.hasNext,
        hasPrev: responsePagination.hasPrev,
        hasMore: responsePagination.hasNext,
        isLoading: false,
        isRefreshing: false
      }))

      // 触发成功回调
      if (!isInitialized.current) {
        isInitialized.current = true
        restOptions.onSuccess?.(responseData)
      }

      console.log(`${restOptions.pageName || 'Page'} 分页数据加载成功:`, {
        data: responseData,
        pagination: responsePagination
      })

    } catch (err) {
      console.error(`${restOptions.pageName || 'Page'} 分页数据加载失败:`, err)
      
      const errorMessage = err instanceof Error ? err.message : '网络请求失败'
      setError(errorMessage)
      
      // 触发错误回调
      if (!isInitialized.current) {
        isInitialized.current = true
        restOptions.onError?.(errorMessage)
      }

      // 显示错误提示
      Taro.showToast({
        title: errorMessage,
        icon: 'none',
        duration: 2000
      })

      // 重置加载状态
      setPagination(prev => ({ ...prev, isLoading: false, isRefreshing: false }))
      
    } finally {
      isLoadingRef.current = false
      if (showLoading && !isLoadMore) {
        Taro.hideLoading()
      }
      Taro.hideToast()
    }
  }, [pagination.currentPage, pagination.pageSize, buildRequestParams, restOptions])

  /**
   * 页面加载时自动执行数据加载
   */
  taroUseLoad(() => {
    console.log(`${restOptions.pageName || 'Page'} 页面开始加载`)
    if (enableAutoLoad) {
      loadData(initialPage, pageSize, false, true)
    }
  })

  /**
   * 手动刷新数据
   */
  const refresh = useCallback(async (): Promise<void> => {
    console.log(`${restOptions.pageName || 'Page'} 手动刷新分页数据`)
    await loadData(1, pagination.pageSize, false, true)
  }, [loadData, pagination.pageSize, restOptions.pageName])

  /**
   * 加载更多数据
   */
  const loadMore = useCallback(async (): Promise<void> => {
    if (!pagination.hasMore || pagination.isLoading) {
      console.log(`${restOptions.pageName || 'Page'} 没有更多数据或正在加载中`)
      return
    }

    console.log(`${restOptions.pageName || 'Page'} 加载更多数据`)
    await loadData(pagination.currentPage + 1, pagination.pageSize, true, false)
  }, [loadData, pagination.hasMore, pagination.isLoading, pagination.currentPage, pagination.pageSize, restOptions.pageName])

  /**
   * 跳转到指定页面
   */
  const goToPage = useCallback(async (page: number): Promise<void> => {
    if (page < 1 || page > pagination.totalPages) {
      console.log(`${restOptions.pageName || 'Page'} 页码超出范围:`, page)
      return
    }

    console.log(`${restOptions.pageName || 'Page'} 跳转到第 ${page} 页`)
    await loadData(page, pagination.pageSize, false, true)
  }, [loadData, pagination.totalPages, pagination.pageSize, restOptions.pageName])

  /**
   * 设置页面大小
   */
  const setPageSize = useCallback((newPageSize: number): void => {
    console.log(`${restOptions.pageName || 'Page'} 设置页面大小为:`, newPageSize)
    setPagination(prev => ({ ...prev, pageSize: newPageSize }))
    // 重新加载第一页数据
    loadData(1, newPageSize, false, true)
  }, [loadData, restOptions.pageName])

  /**
   * 重置分页状态
   */
  const reset = useCallback((): void => {
    console.log(`${restOptions.pageName || 'Page'} 重置分页状态`)
    setData([])
    setError(null)
    setPagination({
      currentPage: initialPage,
      pageSize,
      total: 0,
      totalPages: 0,
      hasNext: false,
      hasPrev: false,
      isLoading: false,
      isRefreshing: false,
      hasMore: true
    })
    isInitialized.current = false
  }, [initialPage, pageSize, restOptions.pageName])

  return {
    data,
    pagination,
    error,
    refresh,
    loadMore,
    goToPage,
    setPageSize,
    reset
  }
}

/**
 * 列表数据加载钩子（兼容旧版本）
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
export function useListData<T = any>(options: UsePageDataOptions & { pageSize?: number; currentPage?: number }): UsePageDataReturn<T[]> {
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
 * 用户配方列表分页数据加载钩子
 * 
 * @description 专门用于用户配方列表的分页数据加载，自动处理 GetUserRecipesRequest 参数
 * @example
 * ```typescript
 * const { data, pagination, error, refresh, loadMore } = useUserRecipesData({
 *   pageSize: 20,
 *   type: 'all',
 *   pageName: 'MyFormulas'
 * })
 * ```
 */
export function useUserRecipesData(options: {
  pageSize?: number
  initialPage?: number
  type?: string
  pageName?: string
  onSuccess?: (data: any) => void
  onError?: (error: string) => void
}) {
  const { pageSize = 10, initialPage = 1, pageName = 'UserRecipes', onSuccess, onError } = options

  return usePaginatedData<RecipeSummary>({
    url: routes.launched.getcardlist.path,
    method: routes.launched.getcardlist.method as RequestMethod,
    pageSize,
    initialPage,
    pageName,
    isAuthRequired: true,
    onSuccess,
    onError
  })
}

/**
 * 导出类型定义供外部使用
 */
export type {
  UsePageDataOptions,
  UsePageDataReturn,
  UsePaginatedDataOptions,
  UsePaginatedDataReturn,
  PaginationState,
  RequestMethod
}