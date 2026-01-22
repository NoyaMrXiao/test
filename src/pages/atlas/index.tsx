import { useMemo, useState } from 'react'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import { AppContainer } from '@/components/layout'

const Atlas = () => {
  const perfumes = [
    {
      id: 'cedar-fir',
      name: '本我',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-4512.png',
    },
    {
      id: 'white-rose-tea',
      name: '镜面',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-4889.png',
    },
    {
      id: 'sea-salt-cotton',
      name: '暗涌',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-1275.png',
    },
    {
      id: 'ebony-night',
      name: '游离',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-1192.png',
    },
    {
      id: 'jasmine-moon',
      name: '失真',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-6821.png',
    },
    {
      id: 'peach-sparkle',
      name: '脉冲',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-6821.png',
    },
    {
      id: 'camellia-coldbrew',
      name: '零度',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-6964.png',
    },
    {
      id: 'amber-breeze',
      name: '回声',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-4512.png',
    },
    {
      id: 'pine-after-rain',
      name: '幻觉',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-6964.png',
    },
    {
      id: 'iris-whisper',
      name: '偏执',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-6821.png',
    },
    {
      id: 'citrus-glass',
      name: '热寂',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-6821.png',
    },
    {
      id: 'musk-dusk',
      name: '信标',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-6821.png',
    },
  ]

  const experiencedIds = new Set(['cedar-fir', 'jasmine-moon', 'amber-breeze', 'musk-dusk'])
  const sortedPerfumes = [...perfumes].sort((a, b) => {
    const aExperienced = experiencedIds.has(a.id)
    const bExperienced = experiencedIds.has(b.id)
    if (aExperienced === bExperienced) return 0
    return aExperienced ? -1 : 1
  })

  const giftCards = [
    {
      id: 'gift-cedar',
      name: '本我',
      status: '已赠送',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-4512.png',
    },
    {
      id: 'gift-echo',
      name: '回声',
      status: '已收到',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-4512.png',
    },
    {
      id: 'gift-iris',
      name: '偏执',
      status: '已赠送',
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/jimeng-2026-01-14-6821.png',
    },
  ]
  const [giftTab, setGiftTab] = useState<'received' | 'sent'>('received')
  const filteredGiftCards = useMemo(() => {
    return giftCards.filter((card) => (
      giftTab === 'received' ? card.status === '已收到' : card.status === '已赠送'
    ))
  }, [giftCards, giftTab])

  return (
    <AppContainer
      showNavigation
      showTabBar
      navigationConfig={{
        title: '香水图鉴',
        showBack: false,
        showHome: false,
      }}
      className="bg-gradient-to-b from-sky-50/40 via-white to-emerald-50/40"
    >
      <View className="px-5 pt-6 pb-10">
        <Text className="text-base font-semibold text-stone-900">我的历史体验图谱</Text>
        <ScrollView
          scrollX
          showScrollbar={false}
          className="mt-4 w-full"
        >
          <View className="grid grid-rows-2 grid-flow-col auto-cols-max gap-4">
            {sortedPerfumes.map((item) => {
              const isExperienced = experiencedIds.has(item.id)
              return (
                <View
                  key={item.id}
                  className="w-40 shrink-0 text-center"
                >
                  <Image
                    lazyLoad
                    src={item.img}
                    className={`h-36 w-full ${isExperienced ? '' : 'grayscale opacity-70'}`}
                    mode="aspectFill"
                  />
                  <Text className={`mt-3 block text-sm font-semibold ${isExperienced ? 'text-stone-900' : 'text-stone-500'}`}>
                    {item.name}
                  </Text>
                </View>
              )
            })}
          </View>
        </ScrollView>
      </View>
      <View className="px-5  pb-10">
        <Text className="text-base font-semibold text-stone-900">礼品卡包</Text>
        <View className="mt-3 flex gap-3">
          <View
            className={`px-4 py-2 text-xs ${giftTab === 'received' ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-500'}`}
            onClick={() => setGiftTab('received')}
          >
            已收到
          </View>
          <View
            className={`px-4 py-2 text-xs ${giftTab === 'sent' ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-500'}`}
            onClick={() => setGiftTab('sent')}
          >
            已送出
          </View>
        </View>
        <ScrollView
          scrollX
          showScrollbar={false}
          className="mt-4 w-full"
        >
          <View className="flex gap-4">
            {filteredGiftCards.map((card) => (
              <View
                key={card.id}
                className="w-44 text-center shrink-0 p-4"
              >
                <Image
                  lazyLoad
                  src={card.img}
                  className="h-28 w-full"
                  mode="aspectFill"
                />
                <Text className="mt-3 block text-sm font-semibold text-stone-900">
                  {card.name}
                </Text>
                <Text className={`mt-1 text-xs ${card.status === '已收到' ? 'text-emerald-600' : 'text-rose-500'}`}>
                  {card.status}
                </Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </AppContainer>
  )
}

export default Atlas
