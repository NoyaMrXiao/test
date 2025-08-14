import { useEffect } from 'react'
import Taro from '@tarojs/taro'

interface UseLoadingHandlerOptions {
  loading: boolean
  error?: string | null
  loadingTitle?: string
}

export function useLoadingHandler({ loading, error, loadingTitle = '加载中...' }: UseLoadingHandlerOptions) {
  useEffect(() => {
    if (loading) {
      Taro.showLoading({
        title: loadingTitle,
      })
    } else {
      Taro.hideLoading()
    }

    if (error) {
      Taro.showToast({
        title: error,
        icon: 'error',
        duration: 3000
      })
    }
    return () => {
      Taro.hideLoading()
    }
  }, [loading, error, loadingTitle])
} 