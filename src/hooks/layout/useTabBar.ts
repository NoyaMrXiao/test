import { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'

export function useTabBar() {
  const [selectedTab, setSelectedTab] = useState(0)

  const tabRoutes = [
    '/pages/index/index',
    '/pages/ai-chat/index',
    '/pages/my/index'
  ]

  useEffect(() => {
    // 监听路由变化，更新选中的tab
    const updateSelectedTab = () => {
      const pages = Taro.getCurrentPages()
      const currentPage = pages[pages.length - 1]
      const currentRoute = `/${currentPage.route}`
      
      const index = tabRoutes.findIndex(route => route === currentRoute)
      if (index !== -1) {
        setSelectedTab(index)
      }
    }

    updateSelectedTab()
    
    // 监听页面展示事件
    Taro.eventCenter.on('onShow', updateSelectedTab)
    
    return () => {
      Taro.eventCenter.off('onShow', updateSelectedTab)
    }
  }, [])

  return {
    selectedTab,
    setSelectedTab
  }
} 