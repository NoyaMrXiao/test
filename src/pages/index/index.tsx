import { memo, useEffect } from 'react'
import { View, Text, Image } from '@tarojs/components'
import { AppContainer } from '../../components/layout'
import { Button } from '@/components'
import Taro, { useShareAppMessage } from '@tarojs/taro'
import { trackEvent } from '@/actions/api'
import { changeLightEffect, startQuestionnaire } from '@/actions/api_ll'
import { useScanQrcode } from '@/usehooks'

const Index = () => {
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

  const perfumes = [
    {
      id: 'cedar-fir',
      name: '本我',
      notes: '木质·清冷',
      desc: '像清晨的山林，冷冽木质里带一点温柔树脂感。',
      price: '¥399',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-4512.png'
    },
    {
      id: 'white-rose-tea',
      name: '镜面',
      notes: '花香·轻甜',
      desc: '柔和花香与茶感并行，像一场轻盈的午后对话。',
      price: '¥379',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-4889.png'
    },
    {
      id: 'sea-salt-cotton',
      name: '暗涌',
      notes: '海洋·洁净',
      desc: '带着干净的海风与柔软织物的留白感。',
      price: '¥359',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-1275.png'
    },
    {
      id: 'ebony-night',
      name: '游离',
      notes: '辛香·深邃',
      desc: '温热的辛香与木质相互缠绕，氛围感拉满。',
      price: '¥419',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-1192.png'
    },
    {
      id: 'jasmine-moon',
      name: '失真',
      notes: '花香·柔润',
      desc: '夜色里的茉莉更温柔，像月光落在肩头。',
      price: '¥389',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-6821.png'
    },
    {
      id: 'peach-sparkle',
      name: '脉冲',
      notes: '果香·甜感',
      desc: '清甜果香冒着气泡感，像冰镇桃汁的第一口。',
      price: '¥339',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-6821.png'
    },
    {
      id: 'camellia-coldbrew',
      name: '零度',
      notes: '茶感·克制',
      desc: '清冽茶感与轻微苦韵，带来沉静的仪式感。',
      price: '¥369',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-6964.png'
    },
    {
      id: 'amber-breeze',
      name: '回声',
      notes: '琥珀·温暖',
      desc: '温暖的琥珀气息轻轻展开，柔和又迷人。',
      price: '¥409',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-4512.png'
    },
    { 
      id: 'pine-after-rain',
      name: '幻觉',
      notes: '森林·通透',
      desc: '雨后森林的清透气息，清爽又治愈。',
      price: '¥349',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-6964.png'
    },
    {
      id: 'iris-whisper',
      name: '偏执',
      notes: '粉感·轻柔',
      desc: '细腻粉感包裹着柔软花香，气质温柔克制。',
      price: '¥399',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-6821.png'
    },
    {
      id: 'citrus-glass',
      name: '热寂',
      notes: '柑橘·清新',
      desc: '一抹清亮柑橘，干净利落的日光感。',
      price: '¥329',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-6821.png'
    },
    {
      id: 'musk-dusk',
      name: '信标',
      notes: '麝香·温柔',
      desc: '柔软麝香收尾，像黄昏的光线慢慢沉下。',
      price: '¥429',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-6821.png'
    }
  ]

  return (
    <AppContainer
      showNavigation
      navigationConfig={{
        title: 'Olfano',
        showHome: false
      }}
      showTabBar={true}
      className=''
    >
      <View className="min-h-screen overflow-x-hidden bg-gradient-to-b from-rose-50/60 via-pink-50/50 to-amber-50/60">
        <View className="relative px-5 pt-4 pb-8">
          <View className="absolute -top-20 -right-16 h-56 w-56 rounded-full bg-amber-200/40 blur-3xl" />
          <View className="absolute top-40 -left-20 h-44 w-44 rounded-full bg-sky-200/40 blur-3xl" />
          <View className="overflow-hidden rounded-3xl">
            <Image
              lazyLoad
              src="https://odefonts.oss-cn-shanghai.aliyuncs.com/static/banner.png"
              className="h-56 w-full opacity-90"
              mode="aspectFill"
            />
          </View>
        </View>

        <View className="px-5">
          <View className="flex items-end justify-between">
            <Text className="text-base font-semibold text-stone-900">
              嗅界 · 12人格香谱
            </Text>
          </View>
          <View className="mt-4 grid grid-cols-2 gap-0 pb-10">
            {perfumes.map((item, index) => {
              const isLeftColumn = index % 2 === 0
              const isLastRow = index >= perfumes.length - (perfumes.length % 2 === 0 ? 2 : 1)
              return (
              <View
                key={item.id}
                className={`overflow-hidden p-4 ${isLeftColumn ? 'border-r border-stone-300' : ''} ${isLastRow ? '' : 'border-b border-stone-300'}`}
                onClick={() => {
                  const payload = encodeURIComponent(JSON.stringify({
                    id: item.id,
                    name: item.name,
                    notes: item.notes,
                    desc: item.desc,
                    img: item.img
                  }))
                  Taro.navigateTo({
                    url: `/packageB/perfume-detail/index?data=${payload}`
                  })
                }}
              >
                <View className="text-center mb-2">
                  <Text className="block text-lg font-semibold text-stone-900">
                    {item.name}
                  </Text>
                </View>
                <Image
                  lazyLoad
                  src={item.img}
                  className="h-36 w-full"
                  mode="aspectFill"
                />
              </View>
              )
            })}
          </View>
        </View>

        <View className="px-5 pb-12">
          <View className="relative overflow-hidden rounded-3xl border border-rose-100 bg-white p-5 text-stone-900 shadow-sm">
            <View className="absolute inset-0 bg-rose-50/40" />
            <Text className="text-base block font-semibold">
              今日礼遇
            </Text>
            <Text className="mt-1 text-xs text-stone-500">
              试香套装、会员折扣、全场包邮
            </Text>
            <View className="mt-4 grid grid-cols-3 gap-3 text-center">
              <View className="rounded-2xl border border-rose-100 bg-white p-3 shadow-sm">
                <Text className="block text-sm font-semibold text-stone-900">
                  试香套装
                </Text>
                <Text className="mt-1 block text-xs text-stone-500">
                  29 元起
                </Text>
              </View>
              <View className="rounded-2xl border border-rose-100 bg-white p-3 shadow-sm">
                <Text className="block text-sm font-semibold text-stone-900">
                  新客折扣
                </Text>
                <Text className="mt-1 block text-xs text-stone-500">
                  立减 50
                </Text>
              </View>
              <View className="rounded-2xl border border-rose-100 bg-white p-3 shadow-sm">
                <Text className="block text-sm font-semibold text-stone-900">
                  全场包邮
                </Text>
                <Text className="mt-1 block text-xs text-stone-500">
                  全国配送
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>

    </AppContainer >
  )
}

export default memo(Index)
