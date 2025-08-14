import { useEffect, useState, useRef } from 'react'
import Taro from '@tarojs/taro'
import { routes, BASE_URL_DEV, BASE_URL_PROD } from '@/data/route'

interface UseFetchOptions {
  url: string
  method?: 'GET' | 'POST'
  postData?: Record<string, any>
  isAuthRequired?: boolean
  isDev?: boolean
  depend?: boolean
  cacheKey?: string // 新增：缓存 key，若传入则启用缓存
}


export function useFetch<T = any>({
  url,
  method = 'GET',
  postData,
  isAuthRequired = true,
  isDev = true,
  cacheKey,
}: UseFetchOptions) {
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // if (!depend) return

    const token = Taro.getStorageSync('token')
    if (!token && url !== routes.launched.recommend.path && isAuthRequired) {

      Taro.showToast({
        title: '请先登录',
        icon: 'none',
        duration: 2000
      })
      Taro.navigateTo({
        url: '/pages/login/login',
      })
      return
    }

    const baseUrl = isDev ? BASE_URL_DEV : BASE_URL_PROD

    console.log('baseUrl', baseUrl + url)
    const fetchData = async () => {

      Taro.showLoading({
        title: '加载中...',
      })
      try {
        const res = await Taro.request({
          url: baseUrl + url,
          method,
          header: {
            'Content-Type': 'application/json',
            Authorization: token,
          },
          ...(method === 'POST' && postData ? { data: postData } : {}),
        })
        console.log('res', res)

        if (res.statusCode === 200) {
          // 检查响应数据是否有效
          if (res.data && typeof res.data === 'object') {
            if (res.data.data !== undefined) {
              setData(res.data.data)
            } else {
              setData(res.data)
            }
          } else {
            console.warn('API响应数据格式异常:', res.data)
            setError('数据格式错误')
          }
        } else {
          setError(`接口返回错误 code=${res.statusCode}`)
        }
      } catch (err) {
        console.error('请求错误:', err)
        setError('网络请求失败')
      } finally {
        Taro.hideLoading()
      }
    }

    fetchData()
  }, [url, method, isDev, JSON.stringify(postData), cacheKey])

  return { data, error }
}