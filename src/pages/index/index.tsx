import { memo, useState, useEffect } from 'react'
import { View, Text, Image } from '@tarojs/components'
import { AppContainer } from '../../components/layout'
import { Button, Modal } from '@/components'
import Taro, { useShareAppMessage } from '@tarojs/taro'
import { trackEvent } from '@/actions/api'

const Index = () => {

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

  return (
    <AppContainer
      showTabBar={true}
      className='h-screen bg-white relative flex flex-col'
    >

      <Image
        lazyLoad
        src='https://odefonts.oss-cn-shanghai.aliyuncs.com/static/index.webp'
        className='w-full absolute z-10 top-0 left-0'
        mode="widthFix"
      />
      <View className='absolute px-16 text-base w-full flex flex-col bottom-32 text-center'>
        <Text className='block font-bold'>
          回答几道小小的问题，
        </Text>
        <Text className='block font-bold'>
          我们会为你点亮属于你自己的香。
        </Text>
        <Button
          onClick={() => {
            trackEvent('点击首页开始定制按钮')
            Taro.navigateTo({
              url: '/packageA/section1/index',
            })
          }}
          size='lg' className='my-2 text-lg font-bold w-full mx-auto'>
          开始定制你的香氛
        </Button>
      </View>
    </AppContainer >
  )
}

export default memo(Index)
