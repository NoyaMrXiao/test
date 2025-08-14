import { useState, useCallback, useEffect } from 'react'
import { View, ScrollView, Text, Image } from '@tarojs/components'
import Taro, { useRouter, showToast } from '@tarojs/taro'
import { AppContainer } from '../../components/layout'
import {
  FormulaHeader,
  FormulaComposition,
  PurchaseSection,
  BackButton
} from '../../components'
import { useNavBarInfo } from '@/hooks/useSystemInfo'
import { star, starFilled, triangle } from '@/assets'
import { usePageData } from '@/usehooks/usePageData'
import { routes } from '@/data/route'
import { PriceConfigInfo, RequestMethod, RecipeSummary } from '@/types'
import { request } from '@/actions/api'

export interface IOrderResponse {
  id: string
  orderNumber: string
  userId: string
  recipeId: string
  perfumeName: string
  status: string
  price: number
  imageUrl: string
  description: string
}

const EXPERIENCE_SPRAY = 'EXPERIENCE_SPRAY'

export default function FormulaDetail() {
  const router = useRouter()
  const formulaId = router.params?.recipeId || '1'
  const { statusBarHeight, navBarHeight, totalHeight } = useNavBarInfo()
  const [scrollTop, setScrollTop] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false) // 默认未收藏

  const { data: priceData, error } = usePageData<PriceConfigInfo>({
    url: routes.launched.pricesByType.path + '/' + EXPERIENCE_SPRAY,
    method: routes.launched.pricesByType.method as RequestMethod,
  })

  const { data: formulaData, error: formulaError } = usePageData<RecipeSummary>({
    url: routes.launched.getPerfumeDetail.path + '/' + formulaId,
    method: routes.launched.getPerfumeDetail.method as RequestMethod,
  })

  useEffect(() => {
    setIsFavorite(formulaData?.isFavorite || false)
  }, [formulaData])


  const createOrder = async () => {
    console.log('priceData:', priceData)
    console.log('priceData?.amount:', priceData?.amount)
    console.log('formulaData:', formulaData)

    const bodyData = {
      recipeId: formulaId,
      perfumeName: formulaData!.name,
      price: priceData?.amount || 0.1,
      imageUrl: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/julia-zolotova-M_xIaxQE3Ms-unsplash.jpg',
    }

    console.log('createOrder bodyData:', bodyData)
    try {
      const res = await request<IOrderResponse>({
        url: routes.launched.createOrder.path,
        options: {
          method: routes.launched.createOrder.method as RequestMethod,
          data: bodyData
        }
      })
      console.log('res', res)
      Taro.navigateTo({
        url: `/packageA/order-confirm/index?orderId=${res?.id}&recipeId=${res?.recipeId}`
      })
      return res
    } catch (error) {
      console.log('error', error)
    }

  }

  const handlePurchase = useCallback(() => {
    if (!formulaData) {
      showToast({
        title: '配方数据加载中，请稍后再试',
        icon: 'none'
      })
      return
    }

    if (!priceData || !priceData.amount) {
      showToast({
        title: '价格信息加载中，请稍后再试',
        icon: 'none'
      })
      return
    }

    Taro.vibrateShort()
    // 创建订单
    createOrder()
  }, [formulaId, formulaData, priceData])

  const handleUse = useCallback(() => {
    if (!formulaData) return

    Taro.vibrateShort()
    // 跳转到喷香页面
    Taro.navigateTo({
      url: `/packageA/spray/index?recipeId=${formulaId}`
    })
  }, [formulaId, formulaData])

  const handleBuyBottle = useCallback(() => {
    if (!formulaData) return

    Taro.vibrateShort()
    // 跳转到整瓶购买页面
    Taro.navigateTo({
      url: `/packageB/buyPerfume/buyPerfume?recipeId=${formulaData.id}`
    })
  }, [formulaId, formulaData])

  const handleFavorite = async () => {
    try {
      const newFavoriteStatus = !isFavorite

      // 立即更新UI状态，提供即时反馈
      setIsFavorite(newFavoriteStatus)

      // 显示操作提示
      showToast({
        title: newFavoriteStatus ? '收藏中...' : '取消收藏中...',
        icon: 'loading'
      })

      // 调用API
      if (newFavoriteStatus) {

        await request({
          url: routes.launched.addFavorite.path.replace(':id', formulaId),
          options: {
            method: routes.launched.addFavorite.method as RequestMethod,
          }
        })
      } else {
        await request({
          url: routes.launched.removeFavorite.path.replace(':id', formulaId),
          options: {
            method: routes.launched.removeFavorite.method as RequestMethod,
          }
        })
      }

      // 操作成功提示
      showToast({
        title: newFavoriteStatus ? '已收藏到我的配方' : '已取消收藏',
        icon: 'success'
      })

    } catch (error) {
      // 操作失败，回滚UI状态
      setIsFavorite(isFavorite)
      showToast({
        title: '操作失败，请重试',
        icon: 'error'
      })
      console.error('收藏操作失败:', error)
    }
  }

  const handleScroll = useCallback((e) => {
    const { scrollTop: currentScrollTop } = e.detail
    setScrollTop(currentScrollTop)
  }, [])

  // 计算导航栏透明度，当滚动超过100px时开始变化
  const getNavBarOpacity = () => {
    const threshold = 100
    if (scrollTop <= threshold) {
      return 0
    } else if (scrollTop >= threshold + 50) {
      return 1
    } else {
      return (scrollTop - threshold) / 50
    }
  }

  const navBarOpacity = getNavBarOpacity()

  // 根据背景透明度动态选择图标样式
  const getIconStyle = () => {
    if (navBarOpacity > 0.5) {
      // 背景较白时，使用深色图标
      return {
        backButtonVariant: 'default' as const,
        favoriteButtonStyle: {
          backgroundColor: 'white',
          border: '1px solid rgba(119, 222, 224, 0.2)', // border-primary-20
          boxShadow: '0 4px 20px rgba(119, 222, 224, 0.15)' // shadow-glass
        },
        iconStyle: {
          filter: 'brightness(0) opacity(0.7)'
        }
      }
    } else {
      // 背景透明时，使用浅色图标
      return {
        backButtonVariant: 'glass' as const,
        favoriteButtonStyle: {
          backgroundColor: 'rgba(255, 255, 255, 0.2)',
          border: '1px solid rgba(119, 222, 224, 0.3)', // border-primary-30
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 32px rgba(119, 222, 224, 0.15)' // shadow-glass
        },
        iconStyle: {
          filter: 'brightness(0) invert(1) opacity(0.9)'
        }
      }
    }
  }

  const iconStyle = getIconStyle()

  // 如果数据还在加载中，显示加载状态
  if (!formulaData) {
    return (
      <AppContainer showTabBar={false} backgroundColor="bg-bg-secondary">
        <View className="flex items-center justify-center h-screen">
          <Text className="text-neutral-60">加载中...</Text>
        </View>
      </AppContainer>
    )
  }

  return (
    <AppContainer
      showTabBar={false}
    >
      <View
        className="fixed top-0 left-0 right-0 bg-glass-bg z-50 transition-all duration-300"
        style={{
          paddingTop: statusBarHeight + 'px',
          height: (totalHeight) + 'px',
          opacity: navBarOpacity,
          backdropFilter: navBarOpacity > 0 ? 'blur(10px)' : 'none'
        }}
      >
        {/* 导航栏内容 */}
        <View
          className="flex items-center justify-between"
          style={{
            height: `${navBarHeight}px`
          }}
        >
          {/* 左侧按钮组 */}
          <View className="flex items-center">
            <BackButton
              className="ml-4"
              variant={iconStyle.backButtonVariant}
              size="md"
            />
            <View
              className="flex items-center justify-center rounded-full w-8 h-8 ml-4 transition-all duration-300 cursor-pointer shadow-glass"
              style={iconStyle.favoriteButtonStyle}
              onClick={handleFavorite}
            >
              <Image
                src={isFavorite ? starFilled : star}
                className="w-5 h-5"
                style={isFavorite ? {} : iconStyle.iconStyle}
              />
            </View>
          </View>

          {/* 卡片名称 - 当背景为白色时显示 */}
          {navBarOpacity > 0.5 && (
            <View className="absolute left-1/2 transform -translate-x-1/2">
              <Text
                className="text-neutral text-lg font-bold truncate px-4"
                style={{
                  opacity: navBarOpacity
                }}
              >
                {formulaData.name}
              </Text>
            </View>
          )}

          {/* 右侧占位，保持布局平衡 */}
          <View className="w-20" />
        </View>
      </View>
      <ScrollView
        className="h-screen bg-bg-primary"
        scrollY
        onScroll={handleScroll}
      >
        {/* 香氛标题信息 */}
        <FormulaHeader
          name={formulaData.name}
          code={formulaData.code}
          description={`${formulaData.nameEn || ''} · ${formulaData.type}`}
          imageUrl="https://odefonts.oss-cn-shanghai.aliyuncs.com/static/julia-zolotova-M_xIaxQE3Ms-unsplash.jpg"
          textGradient="premium"
        />

        {/* 朝上的圆角三角形装饰 */}
        <View className="flex justify-center -translate-y-16">
          <Image src={triangle} className="w-16 h-full" mode="widthFix" />
        </View>

        <View className="bg-bg-primary -translate-y-20 rounded-t-3xl">
          {/* 用户人格特质展示 - 使用设计系统色彩 */}
          <View className="mx-4 mb-8 pt-4">
            <View className="bg-gradient-to-br from-primary-10 via-accent-10 to-primary-20 rounded-2xl p-5 border border-primary-20 text-center shadow-glass">
              <View className="bg-gradient-primary mx-auto rounded-full px-4 py-2 mb-3 w-fit shadow-primary">
                <Text className="text-sm font-semibold text-white">
                  {formulaData.userPersona?.title || '经典型'}
                </Text>
              </View>
              <Text className="text-neutral-80 leading-6 text-sm text-center">
                {formulaData.userPersona?.description || '追求品质与经典的香水爱好者，喜欢传统而优雅的香调。'}
              </Text>
            </View>
          </View>

          {/* 配方组成 - 与购买区域形成视觉连贯 */}
          <View className="mb-4">
            <FormulaComposition
              notes={formulaData.notes || {
                top: '',
                middle: '',
                base: ''
              }}
            />
          </View>



          {/* 购买区域 - 使用设计系统色彩 */}
          <View className="relative">
            {/* 背景装饰 - 使用设计系统渐变 */}
            <View className="absolute inset-0 bg-gradient-to-b from-primary-10 via-accent-10 to-primary-20" />

            <PurchaseSection
              price={priceData?.amount || 0}
              totalDuration={formulaData.lastingTime}
              remainingUses={formulaData.remainingUses}
              usageCount={formulaData.usageCount}
              onPurchase={handlePurchase}
              onUse={handleUse}
              onBuyBottle={handleBuyBottle}
            />
          </View>
        </View>
      </ScrollView>
    </AppContainer>
  )
} 