import { View, Text, Image } from '@tarojs/components'
import { useLoad, navigateTo, showToast, useRouter } from '@tarojs/taro'
import { useEffect, useState } from 'react'
import { AppContainer } from '../../components/layout'
import { trackPageView, trackButtonClick, trackFormSubmit } from '../../actions/api'
import Taro from '@tarojs/taro'
import { Button, PurchaseModal, ShareModal } from '@/components'
import { TopIcon } from '@/assets'
import { imgUrl } from '@/data'
import { BuyBottleCard } from '@/components/business/PurchaseSection'

interface SprayInfo {
  orderId: string
  recipeName: string
  recipeId: string
}

export default function SpraySuccess() {
  const router = useRouter()

  const [sprayInfo, setSprayInfo] = useState<SprayInfo>({
    orderId: '',
    recipeName: '午夜花开',
    recipeId: '',
  })

  const [showPurchaseModal, setShowPurchaseModal] = useState(false)
  const [showShareModal, setShowShareModal] = useState(false)
  const [isGeneratingImage, setIsGeneratingImage] = useState(false)
  const [shareImageUrl, setShareImageUrl] = useState('')

  useLoad(async () => {
    console.log('spray-success 页面加载')
    console.log('URL参数:', router.params)

    // 从URL参数读取数据作为备用方案
    if (router.params) {
      const urlData = {
        orderId: router.params.orderId || '',
        recipeName: decodeURIComponent(router.params.recipeName || '午夜花开'),
        recipeId: router.params.recipeId || '',
      }

      console.log('从URL参数读取的数据:', urlData)
      setSprayInfo(urlData)
    }

    // 追踪页面访问
    try {
      await trackPageView('/packageA/spray/spray-success', {
        recipeName: sprayInfo.recipeName,
        timestamp: Date.now()
      })
    } catch (error) {
      console.error('页面访问追踪失败:', error)
    }

    // 自动显示购买弹窗
    setTimeout(() => {
      setShowPurchaseModal(true)
    }, 800)
  })

  useEffect(() => {
    console.log('设置 spray 事件监听')

    const handleSpray = (data: any) => {
      console.log('接收到 spray 事件数据:', data)

      // 更新 sprayInfo 状态
      if (data) {
        setSprayInfo({
          recipeName: data.recipeName || sprayInfo.recipeName,
          orderId: data.orderId || sprayInfo.orderId,
          recipeId: data.recipeId || sprayInfo.recipeId,
        })
      }
    }

    // 立即监听事件
    Taro.eventCenter.on('spray', handleSpray)

    // 清理事件监听
    return () => {
      console.log('清理 spray 事件监听')
      Taro.eventCenter.off('spray', handleSpray)
    }
  }, [sprayInfo.recipeName])

  const handleClose = async () => {
    // 追踪关闭按钮点击
    try {
      await trackButtonClick('close_button', '关闭', '/packageA/spray/spray-success', {
        action: 'close_success_page',
      })
    } catch (error) {
      console.error('关闭按钮追踪失败:', error)
    }

    navigateTo({ url: '/pages/index/index' })
  }

  const handlePurchase = async () => {
    // 追踪购买按钮点击
    try {
      await trackButtonClick('purchase_button', '购买同款配方', '/packageA/spray/spray-success', {
        recipeName: sprayInfo.recipeName,
        action: 'show_purchase_modal',
      })
    } catch (error) {
      console.error('购买按钮追踪失败:', error)
    }

    navigateTo({
      url: `/packageB/buyPerfume/buyPerfume?recipeId=${sprayInfo.recipeId}`
    })
  }

  const handleConfirmPurchase = async () => {
    // 追踪确认购买
    try {
      await trackButtonClick('confirm_purchase', '去购买', '/packageA/spray/spray-success', {
        recipeName: sprayInfo.recipeName,
        action: 'confirm_purchase',
      })
    } catch (error) {
      console.error('确认购买追踪失败:', error)
    }

    setShowPurchaseModal(false)
    navigateTo({
      url: `/packageB/buyPerfume/buyPerfume?recipeId=${sprayInfo.recipeId}`
    })
  }

  const handleClosePurchaseModal = () => {
    setShowPurchaseModal(false)
  }

  const handleShare = async () => {
    // 追踪分享按钮点击
    try {
      await trackButtonClick('share_button', '立即分享', '/packageA/spray/spray-success', {
        recipeName: sprayInfo.recipeName,
        action: 'show_share_modal',
      })
    } catch (error) {
      console.error('分享按钮追踪失败:', error)
    }

    setShowShareModal(true)
  }

  const handleGenerateShareImage = async () => {
    setIsGeneratingImage(true)

    // 模拟生成分享图片
    setTimeout(() => {
      const imageUrl = 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/share-card-sample.jpg'
      setShareImageUrl(imageUrl)
      setIsGeneratingImage(false)
      showToast({ title: '分享图片已生成', icon: 'success' })
    }, 2000)
  }

  const handleSaveToAlbum = async () => {
    // 保存图片到相册
    showToast({ title: '已保存到相册', icon: 'success' })
    try {
      await trackButtonClick('save_to_album', '保存相册', '/packageA/spray/spray-success', {
        recipeName: sprayInfo.recipeName,
        action: 'save_share_image'
      })
    } catch (error) {
      console.error('保存相册追踪失败:', error)
    }
  }

  const handleShareToWechat = async () => {
    // 分享到微信
    showToast({ title: '正在打开微信分享', icon: 'success' })
    try {
      await trackButtonClick('share_to_wechat', '微信分享', '/packageA/spray/spray-success', {
        recipeName: sprayInfo.recipeName,
        action: 'share_to_wechat'
      })
    } catch (error) {
      console.error('微信分享追踪失败:', error)
    }
  }

  const handleCloseShareModal = () => {
    setShowShareModal(false)
    setShareImageUrl('')
  }


  const navigationConfig = {
    title: '体验成功',
    showBack: false,
    showHome: true,
    backgroundColor: '#ffffff',
    textColor: 'text-gray-800',
    rightButton: {
      text: '✕',
      onClick: handleClose
    }
  }

  return (
    <AppContainer
      showNavigation={true}
      navigationConfig={navigationConfig}
      backgroundColor="#f8fafc"
      className="flex relative bg-gradient-to-b from-blue-50 to-white flex-col h-screen"
    >
      <View className="flex flex-col h-full px-6 py-4">
        <Image src={TopIcon} className="w-full mt-10" mode="widthFix" />
        {/* 底部操作区 */}
        <View className="mt-auto mb-6 space-y-4">
          {/* 购买同款香水卡片 */}
          <BuyBottleCard onBuyBottle={handlePurchase} />

          {/* 分享卡片 */}
          <View className="bg-gradient-to-br from-orange-10 via-orange-20 to-orange-30 rounded-3xl p-5 border border-orange-20 shadow-md">
            <View className="flex items-center justify-between mb-4">
              <View className="flex items-center gap-3">
                <View className="w-12 h-12 bg-gradient-to-br from-orange to-orange-dark rounded-2xl flex items-center justify-center shadow-md">
                  <Text className="text-white text-base">📤</Text>
                </View>
                <View>
                  <Text className="text-base font-bold block text-neutral">分享给好友</Text>
                  <Text className="text-sm text-neutral-60">好友可获得免费喷香体验</Text>
                </View>
              </View>
              <View className="text-right">
                <Text className="text-sm block text-orange font-medium">免费体验</Text>
                <Text className="text-xs block text-orange-60">限时活动</Text>
              </View>
            </View>

            <Button
              onClick={handleShare}
              variant="secondary"
              className="w-full bg-gradient-to-r from-orange to-orange-dark hover:from-orange-dark hover:to-orange shadow-lg"
            >
              <View className="relative z-10 flex items-center justify-center gap-2">
                <Text className="text-base font-bold text-white">立即分享</Text>
              </View>
            </Button>
          </View>
        </View>
      </View>

      {/* 购买弹窗 */}
      <PurchaseModal
        visible={showPurchaseModal}
        sprayInfo={sprayInfo}
        onClose={handleClosePurchaseModal}
        onConfirmPurchase={handleConfirmPurchase}
      />

      {/* 分享弹窗 */}
      <ShareModal
        visible={showShareModal}
        recipeName={sprayInfo.recipeName}
        onClose={handleCloseShareModal}
        onGenerateImage={handleGenerateShareImage}
        onSaveToAlbum={handleSaveToAlbum}
        onShareToWechat={handleShareToWechat}
        shareImageUrl={shareImageUrl}
        isGeneratingImage={isGeneratingImage}
      />
    </AppContainer>
  )
} 