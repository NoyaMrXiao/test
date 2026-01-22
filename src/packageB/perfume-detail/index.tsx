import { useEffect, useState } from 'react'
import { View, Text, Image } from '@tarojs/components'
import Taro, { useRouter, useShareAppMessage } from '@tarojs/taro'
import { AppContainer } from '@/components/layout'
import { Button } from '@/components'
import { trackEvent } from '@/business/actions/api'

type PerfumeDetail = {
  id: string
  name: string
  notes: string
  desc: string
  img: string
  price?: string
}

const fallbackPerfume: PerfumeDetail = {
  id: 'perfume',
  name: '香水系列',
  notes: '花香·木质',
  desc: '一款适合日常的香氛，清爽柔和，留香舒适。',
  img: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&auto=format&fit=crop',
  price: '¥399'
}

const PerfumeDetailPage = () => {
  const router = useRouter()
  const [perfume, setPerfume] = useState<PerfumeDetail>(fallbackPerfume)

  useEffect(() => {
    const data = router.params?.data
    if (!data) {
      return
    }
    try {
      const parsed = JSON.parse(decodeURIComponent(data))
      setPerfume((prev) => ({
        ...prev,
        ...parsed
      }))
    } catch (error) {
      console.error('解析香水详情参数失败', error)
    }
  }, [router.params])

  useShareAppMessage(() => {
    return {
      title: perfume.name,
      path: `/packageB/perfume-detail/index?data=${encodeURIComponent(JSON.stringify(perfume))}`,
      imageUrl: perfume.img
    }
  })

  return (
    <AppContainer
      showNavigation
      navigationConfig={{
        title: '香水详情',
        showBack: true,
        showHome: true
      }}
      className="bg-white"
    >
      <View className="px-5 pb-24 pt-4">
        <View className="overflow-hidden ">
          <Image
            lazyLoad
            src={perfume.img}
            className="h-60 w-full"
            mode="aspectFill"
          />
        </View>
        <View className="mt-5">
          <View className="flex items-end justify-between">
            <Text className="text-2xl block font-bold text-stone-900">
              {perfume.name}
            </Text>
            {perfume.price ? (
              <Text className="text-lg font-semibold text-stone-900">
                {perfume.price}
              </Text>
            ) : null}
          </View>
          <View className="mt-2 inline-flex items-center rounded-full border border-black bg-white px-3 py-1 text-xs text-stone-600">
            {perfume.notes}
          </View>
          <Text className="mt-4 block text-sm leading-6 text-stone-600">
            {perfume.desc}
          </Text>
        </View>
        <View className="mt-6 overflow-hidden rounded-2xl border border-black bg-white text-sm text-stone-700">
          <View className="px-4 pt-4 pb-3">
            <Text className="block font-semibold text-stone-900">
              基本信息
            </Text>
            <Text className="mt-2 block">
              香调：{perfume.notes}
            </Text>
            <Text className="mt-1 block">
              适合：日常通勤 / 约会 / 休闲
            </Text>
            <Text className="mt-1 block">
              留香：约 6-8 小时
            </Text>
          </View>
          <View className="h-px bg-black" />
          <View className="px-4 py-3 text-xs text-stone-500">
            <Text>建议：可搭配润肤后使用，留香更持久。</Text>
          </View>
        </View>
      </View>
      <View className="fixed bottom-0 left-0 right-0 border-t border-black bg-white/95 px-5 py-3 backdrop-blur">
        <View className="flex items-center justify-between">
          <View>
            <Text className="text-xs text-stone-500">价格</Text>
            <Text className="mt-1 block text-lg font-semibold text-stone-900">
              {perfume.price || '¥399'}
            </Text>
          </View>
          <Button
            size="lg"
            className="w-40 text-lg font-bold"
            onClick={() => {
              trackEvent('点击商品详情购买入口', {
                pagePath: '/packageB/perfume-detail/index',
                eventProperties: {
                  perfumeId: perfume.id,
                  perfumeName: perfume.name
                }
              })
              Taro.navigateTo({
                url: '/packageA/section1/index'
              })
            }}
          >
            定制并购买
          </Button>
        </View>
      </View>
    </AppContainer>
  )
}

export default PerfumeDetailPage
