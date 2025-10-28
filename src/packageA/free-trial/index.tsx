import { memo, useState, useEffect } from 'react'
import { View, Text, Swiper, SwiperItem, Image, Button as TaroButton } from '@tarojs/components'
import { Button } from '@/components'
import Taro, { useShareAppMessage, useRouter } from '@tarojs/taro'
import { trackEvent, request } from '@/actions/api'
import { products } from '@/data/products'
import { share, chevronUp, chevronDown } from '@/assets'
import { TabContain } from '@/components/layout/TabContain'
import { getCache, setCache } from '@/actions/qrcode'
import { routes } from '@/data/route'
import { RequestMethod } from '@/types'

// 产品ID到喷口ID的映射关系（根据实际机器配置调整）
const PRODUCT_NOZZLE_MAP: Record<number, number> = {
  0: 1,  // 甜腐 -> 喷口1
  1: 2,  // 霓虹 -> 喷口2  
  2: 3,  // 茶雾 -> 喷口3
  3: 4,  // 烟后 -> 喷口4
  4: 5,  // 花刃 -> 喷口5
  5: 6,  // 黑天鹅绒 -> 喷口6
  6: 7,  // 冻水 -> 喷口7
  7: 8,  // 生苹果 -> 喷口8
  8: 9,  // 热灰 -> 喷口9
  9: 10, // 深蓝 -> 喷口10
  10: 11, // 淡雾 -> 喷口11
  11: 12, // 鲜果肉 -> 喷口12
}

interface ProductItemProps {
  product: typeof products[0]
  index: number
}

// 单个产品展示组件
const ProductItem = memo(({ product, index }: ProductItemProps) => {
  
  const handleTryIt = async () => {
    Taro.vibrateShort()
    
    // 获取扫码绑定的机器ID
    const qrCodeId = getCache<string>('qrCodeId')
    
    if (!qrCodeId) {
      Taro.showToast({
        title: '请先扫码绑定设备',
        icon: 'none'
      })
      
      // 自动触发扫码
      setTimeout(() => {
        Taro.scanCode({
          success: (scanRes) => {
            const id = scanRes.result.split('?id=')[1]
            if (id) {
              setCache('qrCodeId', id)
              Taro.showToast({
                title: '绑定成功',
                icon: 'success'
              })
            }
          }
        })
      }, 1500)
      return
    }

    // 获取对应的喷口ID
    const nozzleId = PRODUCT_NOZZLE_MAP[index]
    
    if (!nozzleId) {
      Taro.showToast({
        title: '该产品暂不支持试香',
        icon: 'none'
      })
      return
    }

    try {
      Taro.showLoading({
        title: '正在喷香...',
        mask: true
      })

      // 调用免费试香API
      const response = await request<any>({
        url: routes.launched.freeTrial.path,
        dev: true,
        options: {
          method: routes.launched.freeTrial.method as RequestMethod,
          data: {
            nozzleId: nozzleId,
            qrCodeId: qrCodeId
          }
        }
      })

      Taro.hideLoading()

      // 追踪成功事件
      trackEvent('免费试香成功', {
        pagePath: '/packageA/free-trial/index',
        eventProperties: {
          product_name: product.name,
          product_index: index,
          nozzle_id: nozzleId,
          machine_id: qrCodeId,
          spray_id: response?.sprayId
        }
      })

      // 显示成功提示
      Taro.showToast({
        title: `${product.name} 试香成功`,
        icon: 'success',
        duration: 2000
      })

    } catch (error) {
      Taro.hideLoading()
      
      console.error('免费试香失败:', error)
      
      // 追踪失败事件
      trackEvent('免费试香失败', {
        pagePath: '/packageA/free-trial/index',
        eventProperties: {
          product_name: product.name,
          product_index: index,
          nozzle_id: nozzleId,
          machine_id: qrCodeId,
          error: error instanceof Error ? error.message : '未知错误'
        }
      })

      Taro.showToast({
        title: error instanceof Error ? error.message : '试香失败',
        icon: 'none',
        duration: 2000
      })
    }
  }

  const handleBuyNow = () => {
    Taro.vibrateShort()
    trackEvent('点击购买', {
      pagePath: '/packageA/free-trial/index',
      eventProperties: {
        product_name: product.name,
        product_index: index
      }
    })

    Taro.showToast({
      title: '即将上线',
      icon: 'none'
    })
  }

  return (
    <View
      className="w-full h-screen bg-white overflow-hidden relative"
    >
      {/* 内容区域 */}
      <View
        className="w-full overflow-hidden pb-20"
        style={{ height: 'calc(100vh - 80px)', paddingTop: '80px' }}
      >
        {/* 产品名称 */}
        <View className="text-center pt-2 px-8">
          <Text className="text-3xl font-bold text-black block">{product.name}</Text>
        </View>
        {/* 商品副标题 */}
        <View className="text-center pt-4">
          <Text className="text-sm text-text-secondary block">{product.subtitle}</Text>
        </View>
        {/* 商品图片 */}
        <View className="w-full px-8 py-6">
          <View className="w-full aspect-square">
            <Image
              src={product.image}
              className="w-full h-full"
              mode="aspectFit"
              showMenuByLongpress={false}
            />
          </View>
        </View>

        {/* 香调信息 */}
        <View className="px-8 py-4">
          <View className="grid grid-cols-3 text-center">
            {/* Top */}
            <View className="flex flex-col items-center border-r border-solid border-gray-300">
              <Text className="text-xs text-gray-500 mb-3 block">Top</Text>
              <View className="flex flex-col items-center gap-1 px-2">
                {product.notes[0].notes.map((note, noteIdx) => (
                  <Text key={noteIdx} className="text-sm text-black font-bold block">
                    {note}
                  </Text>
                ))}
              </View>
            </View>

            {/* Middle */}
            <View className="flex flex-col items-center border-r border-solid border-gray-300">
              <Text className="text-xs text-gray-500 mb-3 block">Middle</Text>
              <View className="flex flex-col items-center gap-1 px-2">
                {product.notes[1].notes.map((note, noteIdx) => (
                  <Text key={noteIdx} className="text-sm text-black font-medium block">
                    {note}
                  </Text>
                ))}
              </View>
            </View>

            {/* Base */}
            <View className="flex flex-col items-center">
              <Text className="text-xs text-gray-500 mb-3 block">Base</Text>
              <View className="flex flex-col items-center gap-1 px-2">
                {product.notes[2].notes.map((note, noteIdx) => (
                  <Text key={noteIdx} className="text-sm text-black font-medium block">
                    {note}
                  </Text>
                ))}
              </View>
            </View>
          </View>
        </View>

        {/* 商品描述 */}
        <View className="px-8 py-4">
          <Text className="text-sm text-black leading-relaxed text-center block">
            {product.description}
          </Text>
        </View>

        {/* 标签 */}
        <View className="px-8 py-3 flex justify-center mb-6">
          <View className="flex flex-row flex-wrap gap-2 justify-center">
            {product.tags.map((tag, tagIdx) => (
              <View
                key={tagIdx}
                className="bg-gray-100 px-3 py-1 rounded-lg border border-solid border-gray-200"
              >
                <Text className="text-gray-700 text-xs">{tag}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* 底部固定操作栏 */}
      <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-solid border-gray-200 px-4 py-3" style={{ height: '80px' }}>
        <TabContain>
          <View className="flex flex-row gap-3 items-center">
            {/* 分享按钮 */}
            <TaroButton
              className="flex items-center justify-center w-12 h-12 rounded-full bg-white border border-solid border-gray-300 active:bg-gray-50"
              openType="share"
            >
              <Image src={share} className="w-5 h-5" mode="aspectFit" />
            </TaroButton>

            {/* 操作按钮 */}
            <View className="flex-1 flex flex-row gap-2">
              <Button
                variant="success"
                className="flex-1 h-12"
                onClick={handleTryIt}
              >
                <Text className="text-white text-sm font-medium">免费试香</Text>
              </Button>

              <Button
                variant="primary"
                className="flex-1 h-12"
                onClick={handleBuyNow}
              >
                <Text className="text-white text-sm font-bold">购买</Text>
              </Button>
            </View>
          </View>
        </TabContain>
      </View>
    </View>
  )
})

const FreeTrialPage = () => {
  const router = useRouter()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isReady, setIsReady] = useState(false)

  // 页面加载时获取 URL 参数中的 index
  useEffect(() => {
    // 从 URL 参数中获取 index
    const { index } = router.params
    
    // 延迟一小段时间确保 Swiper 初始化完成
    const timer = setTimeout(() => {
      if (index) {
        const targetIndex = parseInt(index, 10)
        // 确保 index 在有效范围内
        if (!isNaN(targetIndex) && targetIndex >= 0 && targetIndex < products.length) {
          setCurrentIndex(targetIndex)
          
          trackEvent('通过分享链接进入', {
            pagePath: '/packageA/free-trial/index',
            eventProperties: {
              target_index: targetIndex,
              product_name: products[targetIndex]?.name
            }
          })
        }
      }
      setIsReady(true)
    }, 300) // 延迟 300ms

    return () => clearTimeout(timer)
  }, [router.params])

  useShareAppMessage(() => {
    const currentProduct = products[currentIndex]
    return {
      title: `${currentProduct?.name} - ODE免费试香`,
      path: '/packageA/free-trial/index?index=' + currentIndex,
      imageUrl: currentProduct?.image || 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/%E5%88%86%E4%BA%AB%E5%B0%81%E9%9D%A2/%E6%88%AA%E5%B1%8F2025-08-19%2011.51.06.png'
    }
  })

  const handleSwiperChange = (e) => {
    const newIndex = e.detail.current
    setCurrentIndex(newIndex)

    trackEvent('滑动产品', {
      pagePath: '/packageA/free-trial/index',
      eventProperties: {
        from_index: currentIndex,
        to_index: newIndex,
        product_name: products[newIndex]?.name
      }
    })
  }

  // 上一个产品
  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
      Taro.vibrateShort()
      trackEvent('点击上一个产品', {
        pagePath: '/packageA/free-trial/index',
        eventProperties: {
          current_index: currentIndex,
          target_index: currentIndex - 1
        }
      })
    }
  }

  // 下一个产品
  const handleNext = () => {
    if (currentIndex < products.length - 1) {
      setCurrentIndex(currentIndex + 1)
      Taro.vibrateShort()
      trackEvent('点击下一个产品', {
        pagePath: '/packageA/free-trial/index',
        eventProperties: {
          current_index: currentIndex,
          target_index: currentIndex + 1
        }
      })
    }
  }

  return (
    <View className="w-full h-screen" >
      {/* 加载状态 */}
      {!isReady && (
        <View className="absolute inset-0 z-50 bg-white flex items-center justify-center">
          <Text className="text-gray-500 text-sm">加载中...</Text>
        </View>
      )}

      {/* 产品指示器 */}
      <View className="absolute top-12 left-6 z-30 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full">
        <Text className="text-white text-xs">
          {currentIndex + 1} / {products.length}
        </Text>
      </View>

      {/* 向上按钮（上一个） */}
      {currentIndex > 0 && (
        <View
          className="absolute left-4 top-1/2 z-30 w-12 h-12 bg-gray-300/70 backdrop-blur-lg rounded-full flex items-center justify-center active:scale-95 transition-all border border-solid border-gray-200"
          style={{ transform: 'translateY(-50%)' }}
          onClick={handlePrevious}
        >
          <Image src={chevronUp} className="w-6 h-6" mode="aspectFit" />
        </View>
      )}

      {/* 向下按钮（下一个） */}
      {currentIndex < products.length - 1 && (
        <View
          className="absolute right-4 top-1/2 z-30 w-12 h-12 bg-gray-300/70 backdrop-blur-lg rounded-full flex items-center justify-center active:scale-95 transition-all border border-solid border-gray-200"
          style={{ transform: 'translateY(-50%)' }}
          onClick={handleNext}
        >
          <Image src={chevronDown} className="w-6 h-6" mode="aspectFit" />
        </View>
      )}

      {/* 垂直滑动的 Swiper */}
      <Swiper
        className="w-full h-screen"
        vertical
        circular={false}
        current={currentIndex}
        onChange={handleSwiperChange}
        skipHiddenItemLayout
      >
        {products.map((product, index) => (
          <SwiperItem key={index}>
            <ProductItem product={product} index={index} />
          </SwiperItem>
        ))}
      </Swiper>
    </View>
  )
}

export default memo(FreeTrialPage)

