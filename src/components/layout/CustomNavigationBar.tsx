import React from 'react'
import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useNavBarInfo } from '@/hooks/useSystemInfo'
import { chevronLeft, navHome } from '../../assets'

interface CustomNavigationBarProps {
  title: string
  showBack?: boolean
  backgroundColor?: string
  textColor?: string
  titleClassName?: string // 自定义标题样式
  rightButton?: {
    text: string
    onClick: () => void
  }
  onBack?: () => void
  showHome?: boolean
  showHomeAndBack?: boolean
}

const CustomNavigationBar: React.FC<CustomNavigationBarProps> = ({
  title,
  showBack = false,
  backgroundColor = 'bg-bg-secondary',
  textColor = 'text-black',
  titleClassName,
  rightButton,
  onBack,
  showHome = false,
  showHomeAndBack = false,
}) => {
  const { statusBarHeight, navBarHeight, menuButtonTop, totalHeight, menuButtonBottom } = useNavBarInfo()

  const handleBack = () => {
    if (onBack) {
      onBack()
    } else {
      Taro.navigateBack()
    }
  }

  // 在系统信息加载完成前显示默认高度，避免闪烁
  if (statusBarHeight === 0) {
    return (
      <View 
        className="fixed top-0 left-0 right-0 z-50"
        style={{ backgroundColor: backgroundColor }}
      >
        <View className="h-11"></View>
        <View className="relative flex items-center h-11 px-4">
          <View className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <Text className={titleClassName || `text-lg font-medium ${textColor} text-center`}>
              {title}
            </Text>
          </View>
        </View>
      </View>
    )
  }

  return (
    <>
      <View 
        className="fixed top-0 left-0 right-0"
        style={{ backgroundColor: backgroundColor }}
      >
        {/* 状态栏占位 - 使用真实的状态栏高度 */}
        <View style={{ height: `${statusBarHeight}px` }}></View>

        {/* 导航栏内容 - 使用计算出的导航栏高度 */}
        <View
          className="relative flex items-center px-4"
          style={{ height: `${navBarHeight}px` }}
        >
          {/* 左侧返回按钮 */}
          <View className="absolute left-4 z-10">
            {showBack && (
              <View
                className="flex items-center justify-center w-8 h-8 rounded-full active:bg-white/10 transition-colors"
                onClick={handleBack}
              >
                <Image src={chevronLeft} className="w-full h-full aspect-square" />
              </View>
            )}
          </View>

          {/* 左侧返回加上主页按钮 */}
          <View className="absolute left-4 z-10">
            {
              showHome && (
                <View className="flex items-center justify-center w-8 h-8 rounded-full active:bg-white/10 transition-colors" onClick={() => Taro.switchTab({ url: '/pages/index/index' })}>
                  <Image src={navHome} className="w-5 h-5" />
                </View>
              )
            }

          </View>

          <View className="absolute left-4 z-10 flex items-center">
            {
              showHomeAndBack && (
                <>
                  <Image onClick={handleBack} src={chevronLeft} className="w-5 h-5 mr-2" />
                  <Image onClick={() => Taro.switchTab({ url: '/pages/index/index' })} src={navHome} className="w-5 h-5" />
                </>
              )
            }

          </View>

          {/* 中间标题 - 绝对居中，但要避开胶囊按钮区域 */}
          <View
            className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
            style={{
              maxWidth: `${menuButtonTop - 80}px` // 留出左侧按钮空间
            }}
          >
            <Text className={titleClassName || `text-base ${textColor} text-center truncate`}>
              {title}
            </Text>
          </View>

          {/* 右侧按钮 - 与胶囊按钮对齐 */}
          <View
            className="absolute z-10"
            style={{
              right: `${menuButtonBottom + 10}px`, // 胶囊按钮右侧留出空间
              top: '50%',
              transform: 'translateY(-50%)'
            }}
          >
            {rightButton && (
              <View
                className="flex items-center justify-center px-2 py-1 active:bg-white/10 transition-colors rounded"
                onClick={rightButton.onClick}
              >
                <Text className={`text-sm ${textColor} font-medium`}>
                  {rightButton.text}
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
      <View
        style={{ height: `${totalHeight}px` }}
        className=""></View>
    </>
  )
}

export default CustomNavigationBar 