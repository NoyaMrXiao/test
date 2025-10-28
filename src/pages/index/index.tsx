import { memo, useState, useEffect } from 'react'
import { View, Text, Image } from '@tarojs/components'
import { AppContainer } from '../../components/layout'
import { logo, profile } from '@/assets'
import { Button } from '@/components'
import Taro, { useShareAppMessage } from '@tarojs/taro'
import { useNavBarInfo } from '../../hooks/useSystemInfo'
import { trackEvent } from '@/actions/api'

// 我的页面入口按钮
const MyPageButton = memo(() => {
  const [isVisible, setIsVisible] = useState(false)
  const { navBarHeight } = useNavBarInfo()
  const safeTopDistance =  navBarHeight + 10 // 导航栏 + 额外间距

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 300) // 延迟300ms开始动画

    return () => clearTimeout(timer)
  }, [])

  return (
    <View
      className={`absolute left-6 z-30 transition-all duration-1000 ${isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 -translate-y-4'
        }`}
      style={{
        top: `${safeTopDistance}px`
      }}
    >
      <View
        className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 hover:bg-white/30 transition-all duration-300"
        onClick={() => {
          Taro.vibrateShort()
          Taro.navigateTo({
            url: '/packageA/my/index'
          })
        }}
      >
        <Image
          src={profile}
          className="w-6 h-6"
          style={{
            filter: 'brightness(0) invert(1)' // 将图标变为白色
          }}
        />
      </View>
    </View>
  )
})

// 免费试香入口按钮
const FreeTrialButton = memo(() => {
  const [isVisible, setIsVisible] = useState(false)
  const { navBarHeight } = useNavBarInfo()
  const safeTopDistance = navBarHeight + 10 // 导航栏 + 额外间距

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 400) // 延迟400ms开始动画，比我的页面按钮稍晚

    return () => clearTimeout(timer)
  }, [])

  return (
    <View
      className={`absolute right-6 z-30 transition-all duration-1000 ${isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 -translate-y-4'
        }`}
      style={{
        top: `${safeTopDistance}px`
      }}
    >
      <View
        className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-solid border-white/30 hover:bg-white/30 transition-all duration-300"
        onClick={() => {
          Taro.vibrateShort()
          trackEvent('点击免费试香入口', {
            pagePath: '/pages/index/index',
            eventProperties: {
              entry_method: 'top_button'
            }
          })
          Taro.navigateTo({
            url: '/packageA/free-trial/index'
          })
        }}
      >
        <Text className="text-white text-sm font-bold">试</Text>
      </View>
    </View>
  )
})

// 使用memo优化组件渲染
const BrandLogo = memo(() => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 200) // 延迟200ms开始动画

    return () => clearTimeout(timer)
  }, [])

  return (
    <View className={`flex flex-col items-center justify-center mb-32 transition-all duration-1000 ${isVisible
        ? 'opacity-100 translate-y-0'
        : 'opacity-0 -translate-y-8'
      }`}>
      <Image
        src={logo}
        className={`w-20 h-20 object-contain transition-all duration-1000 ${isVisible ? 'scale-100 rotate-0' : 'scale-75 rotate-12'
          }`}
        style={{
          filter: 'brightness(0) invert(1)' // 将logo变为白色
        }}
      />
      <Text className={`text-lg text-white font-medium mt-3 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
        }`}>ODE</Text>
      <Text className={`text-sm text-white/80 mt-1 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
        }`}>AI个性化香水定制</Text>
    </View>
  )
})

const CoreValue = memo(() => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 500) // 延迟500ms开始动画

    return () => clearTimeout(timer)
  }, [])

  return (
    <View className={`flex-1 flex flex-col justify-center items-center transition-all duration-1000 ${isVisible
        ? 'opacity-100 translate-y-0'
        : 'opacity-0 translate-y-8'
      }`}>
      <Text className={`text-2xl font-bold text-white mb-4 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
        }`}>
        AI精准匹配 · 立即喷香体验
      </Text>

      <Text className={`text-white/90 text-center text-base leading-relaxed mb-8 px-4 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
        智能算法分析喜好，<Text className='font-semibold'>2分钟</Text>生成专属配方
      </Text>
    </View>
  )
})

const BottomSection = memo(({ onStartTest }: { onStartTest: () => void }) => {
  const [isPressed, setIsPressed] = useState(false)
  const [isFreeTrialPressed, setIsFreeTrialPressed] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  // 页面载入时触发动画
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 800) // 延迟800ms开始动画

    return () => clearTimeout(timer)
  }, [])

  const handlePressIn = () => {
    setIsPressed(true)
  }

  const handlePressOut = () => {
    setIsPressed(false)
  }

  const handleFreeTrialPressIn = () => {
    setIsFreeTrialPressed(true)
  }

  const handleFreeTrialPressOut = () => {
    setIsFreeTrialPressed(false)
  }

  const handleClick = () => {
    // 添加点击反馈
    setIsPressed(true)
    setTimeout(() => {
      setIsPressed(false)
      onStartTest()
    }, 150)
  }

  const handleFreeTrialClick = () => {
    // 添加点击反馈
    setIsFreeTrialPressed(true)
    setTimeout(() => {
      setIsFreeTrialPressed(false)
      Taro.vibrateShort()
      trackEvent('点击免费试香入口', {
        pagePath: '/pages/index/index',
        eventProperties: {
          entry_method: 'bottom_button'
        }
      })
      Taro.navigateTo({
        url: '/packageA/free-trial/index'
      })
    }, 150)
  }

  return (
    <View className='flex mt-10 flex-col items-center'>
      <View className={`pb-12 w-full flex justify-center gap-4 relative transition-all duration-1000 ${isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-8'
        }`}>

        {/* 免费试香按钮 */}
        <Button
          variant='secondary'
          className={`w-32 h-12 shadow-lg flex items-center justify-center relative z-10 transition-all duration-500 ${isFreeTrialPressed
              ? 'scale-95 shadow-xl'
              : 'scale-100 hover:scale-105'
            }`} 
          onClick={handleFreeTrialClick}
          onTouchStart={handleFreeTrialPressIn}
          onTouchEnd={handleFreeTrialPressOut}
        >
          <Text className={`text-white text-base font-bold text-center transition-all duration-200 ${isFreeTrialPressed ? 'scale-95' : 'scale-100'
            }`}>
            免费试香
          </Text>
        </Button>

        {/* 主按钮 */}
        <Button
          variant='primary'
          className={`w-32 h-12 shadow-lg flex items-center justify-center relative z-10 transition-all duration-500 ${isPressed
              ? 'scale-95 shadow-xl'
              : 'scale-100 hover:scale-105'
            }`} 
          onClick={handleClick}
          onTouchStart={handlePressIn}
          onTouchEnd={handlePressOut}
        >
          <Text className={`text-white text-base font-bold text-center transition-all duration-200 ${isPressed ? 'scale-95' : 'scale-100'
            }`}>
            开始定制
          </Text>
        </Button>

        {/* 点击波纹效果 */}
        {isFreeTrialPressed && (
          <View className='absolute left-0 top-0 w-32 h-12 flex items-center justify-center pointer-events-none'>
            <View className='w-32 h-12 bg-white/20 animate-ping' />
            <View className='absolute w-40 h-16 bg-white/10 animate-ping' style={{ animationDelay: '0.2s' }} />
          </View>
        )}

        {isPressed && (
          <View className='absolute right-0 top-0 w-32 h-12 flex items-center justify-center pointer-events-none'>
            <View className='w-32 h-12 bg-white/20 animate-ping' />
            <View className='absolute w-40 h-16 bg-white/10 animate-ping' style={{ animationDelay: '0.2s' }} />
          </View>
        )}

      </View>
    </View>
  )
})

 
const Index = () => {
  const { statusBarHeight, navBarHeight } = useNavBarInfo()
  const safeTopDistance = statusBarHeight + navBarHeight + 20
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)

  useShareAppMessage(() => {
    return {
      title: 'ODE - AI个性化香水定制',
      path: '/pages/index/index',
      imageUrl: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/%E5%88%86%E4%BA%AB%E5%B0%81%E9%9D%A2/%E6%88%AA%E5%B1%8F2025-08-19%2011.51.06.png'
    }
  })

  useEffect(() => {
    trackEvent('进入到首页')
  }, [])

  return (
    <AppContainer
      showTabBar={true}
      className='h-screen flex flex-col'
    >

      {/* 背景图片 - 添加懒加载和加载状态 */}
      <Image
        src='https://odefonts.oss-cn-shanghai.aliyuncs.com/static/images/22.gif'
        className={`w-full h-full object-cover absolute top-0 left-0 z-0 transition-opacity duration-500 ${
          imageLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        mode='aspectFill'
        onLoad={() => setImageLoaded(true)}
        onError={() => setImageError(true)}
        lazyLoad={true}
        showMenuByLongpress={false}
      />

      {/* 加载占位符 */}
      {!imageLoaded && !imageError && (
        <View className='w-full h-full absolute top-0 left-0 z-0'>
          <Image
            src='https://odefonts.oss-cn-shanghai.aliyuncs.com/static/images/221.png'
            className='w-full h-full object-cover'
            mode='aspectFill'
          />
        </View>
      )}

      {/* 错误状态占位符 */}
      {imageError && (
        <View className='w-full h-full absolute top-0 left-0 z-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50' />
      )}

      {/* 背景遮罩 */}
      <View className='absolute top-0 left-0 w-full h-full bg-black/10 z-0' />

      {/* 我的页面入口按钮 */}
      <MyPageButton />
      
      {/* 免费试香入口按钮 */}
      <FreeTrialButton />

      {/* 主要内容区域 */}
      <View
        className='flex-1 flex justify-between flex-col px-6 relative z-20'
        style={{
          paddingTop: `${safeTopDistance}px`,
          paddingBottom: '32px'
        }}
      >
        <BrandLogo />
        <CoreValue />
        <BottomSection onStartTest={() => {
          trackEvent('点击开始定制', {
            pagePath: '/pages/index/index',
            eventProperties: {
              entry_method: 'direct'
            }
          })
          Taro.navigateTo({
            url: '/pages/dev/index'
          })
        }} />
      </View>

    </AppContainer>
  )
}

export default memo(Index)

