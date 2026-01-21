import { memo, useState, useEffect } from 'react'
import { View, Text, Image } from '@tarojs/components'
import { AppContainer } from '../../components/layout'
import { Button, Modal } from '@/components'
import Taro, { useShareAppMessage } from '@tarojs/taro'
import { trackEvent } from '@/actions/api'
import { SwiperItem, Swiper } from '@tarojs/components'
import { useTabHeight } from '@/usehooks'
import { changeLightEffect, startQuestionnaire } from '@/actions/api_ll'
import { useScanQrcode } from '@/usehooks'

const Index = () => {
  const tabHeight = useTabHeight()
  const { qrcodeId } = useScanQrcode()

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

  const [swiperIndex, setSwiperIndex] = useState(0)
  const indicators = [0, 1]

  return (
    <AppContainer
      showTabBar={true}
      className='h-screen flex flex-col'
    >
        <View className='pointer-events-none blur-md absolute top-0 right-0 h-64 w-64 bg-gradient-to-bl from-sky-100/70 to-transparent' />
        <View className='text-center max-w-40 mx-auto mt-24 '>
          <Text className='font-bold text-2xl '>
            你需要什么样的气味？
          </Text>
        </View>
        <View className='p-4'>
          <Image
            lazyLoad
            src='https://odefonts.oss-cn-shanghai.aliyuncs.com/static/silver-bell-snow-crowned-rose-tags.webp'
            className='w-full'
            mode="widthFix"
          />
        </View>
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
              if (!qrcodeId) {
                Taro.navigateTo({
                  url: '/packageA/section1/index',
                })
              }
              changeLightEffect(1)
              startQuestionnaire()
                .then(res => {
                  if (res) {
                    Taro.navigateTo({
                      url: '/packageA/section1/index',
                    })
                  } else {
                    Taro.showToast(
                      {

                        title: '机器繁忙，请稍后再试',
                        icon: "error",
                        duration: 2000
                      }
                    )
                  }
                }
                )

            }}
            size='lg' className='mb-2 mt-5  text-lg font-bold w-full mx-auto'>
            开始定制你的香氛
          </Button>
        </View>
    </AppContainer >
  )
}

export default memo(Index)
