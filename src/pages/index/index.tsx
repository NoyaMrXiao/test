import { memo, useState, useEffect } from 'react'
import { View, Text, Image } from '@tarojs/components'
import { AppContainer } from '../../components/layout'
import { Button } from '@/components'
import Taro, { useShareAppMessage } from '@tarojs/taro'
import { useNavBarInfo } from '../../hooks/useSystemInfo'
import { trackEvent } from '@/actions/api'

// 使用memo优化组件渲染
const BrandLogo = memo(() => {
  return (
    <View className="flex flex-col items-center justify-center mb-8">
      <View className='text-4xl mb-1 font-bold text-text-primary'>
        偶的
      </View>

      <Text
        style={{
          lineHeight: '22px',
        }}
        className="text-xl mt-1 text-text-secondary font-medium">ODE</Text>
      <Text className="text-2xl text-text-secondary mb-4 text-center">
        AI调香体验机
      </Text>
      <View
        className='text-2xl font-bold whitespace-pre-line text-center'
      >
        {`选择你想要
        体验的模式`}
      </View>
    </View>
  )
})


const BottomSection = memo(({ onStartTest }: { onStartTest: () => void }) => {
  return (
    <View className='flex gap-5 flex-col items-center w-full'>
      <View className='rounded-3xl gap-7 flex flex-col items-center justify-center relative min-h-[180px] w-full py-8 px-5'>
        <Image 
        lazyLoad
        src='https://odefonts.oss-cn-shanghai.aliyuncs.com/static/card-bg-1.png' className='absolute rounded-3xl -z-10 top-0 left-0 w-full h-full object-cover' />
        <View
          style={{
            lineHeight: '22px',
          }}
          className='text-xl text-white whitespace-pre-line font-bold text-center relative z-10'>
          {`三分钟，AI调香师
          生成你的专属香气`}
        </View>
        <Button
          variant='primary'
          className='w-32 bg-white text-black hover:bg-white/80 text-base relative z-10'
          onClick={onStartTest}
        >
          立刻定制
        </Button>
      </View>
      <View className='rounded-3xl gap-7 flex flex-col items-center justify-center relative min-h-[180px] w-full py-8 px-5'>
        <Image
        lazyLoad
        src='https://odefonts.oss-cn-shanghai.aliyuncs.com/static/card-bg-2.png' className='absolute rounded-3xl -z-10 top-0 left-0 w-full h-full object-cover' />
        <View
          style={{
            lineHeight: '22px',
          }}
          className='text-xl text-white whitespace-pre-line font-bold text-center relative z-10'>
          {`一秒钟
          试试我们为你准备的香`}
        </View>
        <Button
          variant='primary'
          className='w-32 bg-white text-black hover:bg-white/80 text-base relative z-10'
          onClick={() => {
            trackEvent('点击免费喷香')
            Taro.navigateTo({
              url: '/packageA/free-trial/index'
            })
          }}
        >
          免费试喷
        </Button>
      </View>
    </View>
  )
})


const Index = () => {
  const { statusBarHeight, navBarHeight } = useNavBarInfo()
  const safeTopDistance = statusBarHeight + navBarHeight + 20
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)
  const [isReady, setIsReady] = useState(false)

  useShareAppMessage(() => {
    return {
      title: 'ODE - AI个性化香水定制',
      path: '/pages/index/index',
      imageUrl: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/index.svg'
    }
  })

  useEffect(() => {
    trackEvent('进入到首页')
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AppContainer
      showTabBar={true}
      className='h-screen flex flex-col'
    >
    
      {!isReady ? (
        <View className='flex-1 h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'>
          <Text className='text-base text-gray-500'>加载中...</Text>
        </View>
      ) : (
        <>
          {/* 背景图片 - 添加懒加载和加载状态 */}
          <Image
            src='https://odefonts.oss-cn-shanghai.aliyuncs.com/static/index.svg'
            className="w-full object-cover absolute top-0 left-0 z-0"
            mode='widthFix'
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            lazyLoad={true}
            showMenuByLongpress={false}
          />

          {/* 加载占位符 */}
          {!imageLoaded && !imageError && (
            <View className='w-full h-full bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 absolute top-0 left-0 z-0'>
            </View>
          )}

          {/* 错误状态占位符 */}
          {imageError && (
            <View className='w-full h-full absolute top-0 left-0 z-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50' />
          )}

          {/* 背景遮罩 */}
          {/* <View className='absolute top-0 left-0 w-full h-full bg-black/10 z-0' /> */}


          {/* 主要内容区域 */}
          <View
            className='h-full flex flex-col px-6 relative z-20'
            style={{
              paddingTop: `${safeTopDistance}px`,
              paddingBottom: '24px'
            }}
          >
            <BrandLogo />

            <BottomSection onStartTest={() => {
              trackEvent('点击开始定制', {
                pagePath: '/pages/index/index',
                eventProperties: {
                  entry_method: 'direct'
                }
              })
              Taro.navigateTo({
                url: '/packageA/dev/index'
              })
            }} />
          </View>
        </>
      )}

    </AppContainer>
  )
}

export default memo(Index)

