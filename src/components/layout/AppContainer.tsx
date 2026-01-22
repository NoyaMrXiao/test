import React, { ReactNode } from 'react'
import { View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import CustomNavigationBar from './CustomNavigationBar'
import CustomTabBar from './CustomTabBar'
import { cn } from '@/business/actions/util'

interface NavigationConfig {
  title: string
  showBack?: boolean
  backgroundColor?: string
  textColor?: string
  rightButton?: {
    text: string
    onClick: () => void
  }
  onBack?: () => void
  showHome?: boolean
  showHomeAndBack?: boolean
}

interface TabConfig {
  tabs: {
    icon: string
    text: string
    url: string
    isActive?: boolean
  }[]
  backgroundColor?: string
  textColor?: string
  activeTextColor?: string
}

interface AppContainerProps {
  children: ReactNode
  showNavigation?: boolean
  showTabBar?: boolean
  showHome?: boolean
  navigationConfig?: NavigationConfig
  tabConfig?: TabConfig
  backgroundColor?: string
  className?: string
}

const AppContainer: React.FC<AppContainerProps> = ({
  children,
  showNavigation = false,
  showTabBar = false,
  navigationConfig,
  backgroundColor = 'bg-bg-secondary',
  className = '',
}) => {
  const defaultNavigationConfig: NavigationConfig = {
    title: '页面标题',
    showBack: false,
    backgroundColor: backgroundColor,
    textColor: 'text-black',
    onBack: () => Taro.navigateBack()
  }

  const finalNavigationConfig = { ...defaultNavigationConfig, ...navigationConfig }
  
  return (
    <View 
      className={cn('min-h-screen bg-bg-primary', className)}
    >
      {/* 自定义导航栏 */}
      {showNavigation && (
        <CustomNavigationBar
          title={finalNavigationConfig.title}
          showBack={finalNavigationConfig.showBack}
          backgroundColor={finalNavigationConfig.backgroundColor}
          textColor={finalNavigationConfig.textColor}
          onBack={finalNavigationConfig.onBack}
          showHome={finalNavigationConfig.showHome}
          showHomeAndBack={finalNavigationConfig.showHomeAndBack}
        />
      )}

      {/* 页面内容 */}
      <View className={`${showTabBar ? 'pb-20' : ''} flex-1`}>
        {children}  
      </View>

      {/* 自定义Tab栏 */}
      {showTabBar && (
        <CustomTabBar />
      )}
    </View>
  )
}

export default AppContainer 