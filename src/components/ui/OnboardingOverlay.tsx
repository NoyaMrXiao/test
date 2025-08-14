import { View, Image } from '@tarojs/components'
import { useState, useEffect } from 'react'

interface OnboardingOverlayProps {
  /** 是否显示onboarding */
  visible: boolean
  /** 背景图片URL */
  backgroundImage?: string
  /** 主图片URL */
  mainImage: string
  /** 显示时长（毫秒） */
  duration?: number
  /** 动画时长（毫秒） */
  animationDuration?: number
  /** 显示完成后的回调 */
  onComplete?: () => void
  /** 自定义样式 */
  className?: string
  /** 背景图片样式 */
  backgroundStyle?: React.CSSProperties
  /** 主图片样式 */
  mainImageStyle?: React.CSSProperties
}

export default function OnboardingOverlay({
  visible,
  backgroundImage,
  mainImage,
  duration = 3000,
  animationDuration = 1000,
  onComplete,
  className = '',
  backgroundStyle = {},
  mainImageStyle = {}
}: OnboardingOverlayProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [overlayVisible, setOverlayVisible] = useState(false)
  const [imageVisible, setImageVisible] = useState(false)

  useEffect(() => {
    if (visible) {
      // 开始显示onboarding
      setIsVisible(true)
      setOverlayVisible(true)
      
      // 延迟显示图片，让放大动画更明显
      const imageTimer = setTimeout(() => {
        setImageVisible(true)
      }, 300)
      
      // 设置退出动画
      const exitTimer = setTimeout(() => {
        setOverlayVisible(false)
        setImageVisible(false)
      }, duration - animationDuration)
      
      // 完全隐藏
      const hideTimer = setTimeout(() => {
        setIsVisible(false)
        onComplete?.()
      }, duration)
      
      return () => {
        clearTimeout(imageTimer)
        clearTimeout(exitTimer)
        clearTimeout(hideTimer)
      }
    } else {
      setIsVisible(false)
      setOverlayVisible(false)
      setImageVisible(false)
    }
  }, [visible, duration, animationDuration, onComplete])

  if (!isVisible) {
    return null
  }

  return (
    <View
      style={{
        zIndex: 1000,
        opacity: overlayVisible ? 1 : 0,
        transition: `opacity ${animationDuration}ms ease-out`
      }}
      className={`fixed top-0 left-0 right-0 w-screen h-screen flex items-center justify-center bg-white ${className}`}
    >
      <View className='w-full relative'>
        {/* 背景图片 */}
        {backgroundImage && (
          <Image
            src={backgroundImage}
            style={{
              zIndex: 99,
              opacity: overlayVisible ? 0.3 : 0,
              transition: `opacity ${animationDuration}ms ease-out`,
              ...backgroundStyle
            }}
            className='w-full absolute top-0 left-0'
            mode='widthFix'
          />
        )}
        
        {/* 主图片容器 */}
        <View 
          className='relative mx-4 rounded-2xl overflow-hidden'
          style={{
            zIndex: 100,
            opacity: imageVisible ? 1 : 0,
            transform: imageVisible ? 'scale(1) translateY(0)' : 'scale(0.4) translateY(50px)',
            transition: `opacity ${animationDuration}ms ease-out, transform ${animationDuration * 2}ms cubic-bezier(0.34, 1.56, 0.64, 1)`,
            backgroundColor: 'white'
          }}
        >
          {/* 主图片 */}
          <Image
            src={mainImage}
            className='w-full'
            mode='widthFix'
            style={{
              ...mainImageStyle
            }}
          />
        </View>
      </View>
    </View>
  )
} 