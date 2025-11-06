import { memo, useState, useEffect } from 'react'
import { View, Text, Image } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { AppContainer } from '@/components/layout'
import { Button } from '@/components'
import { trackEvent } from '@/actions/api'
// import { getCache, setCache } from '@/actions/qrcode'
// import { useCreateOrder } from '@/usehooks/useCreateOrder'
import { nose, trIcon } from '@/assets'
import { paidSpray } from '@/actions/api_ll'

// 单个礼花片组件
const ConfettiPiece = memo(({ 
  color, 
  left, 
  delay 
}: { 
  color: string
  left: number
  delay: number
}) => {
  const [position, setPosition] = useState({ top: -20, opacity: 1, rotation: 0 })

  useEffect(() => {
    // 获取屏幕高度
    const { windowHeight } = Taro.getWindowInfo()
    const screenHeight = windowHeight || 667 // 默认高度
    
    const timer = setTimeout(() => {
      let frame = 0
      const totalFrames = 60 // 2秒动画，30fps
      
      const animate = () => {
        frame++
        const progress = frame / totalFrames
        
        setPosition({
          top: -20 + (screenHeight + 40) * progress,
          opacity: 1 - progress,
          rotation: progress * 720
        })

        if (frame < totalFrames) {
          setTimeout(() => animate(), 1000 / 30) // 30fps
        }
      }
      
      animate()
    }, delay * 1000)

    return () => clearTimeout(timer)
  }, [delay])

  return (
    <View
      className="absolute"
      style={{
        left: `${left}%`,
        top: `${position.top}px`,
        width: '8px',
        height: '12px',
        backgroundColor: color,
        opacity: position.opacity,
        transform: `rotate(${position.rotation}deg)`,
        pointerEvents: 'none',
        transition: 'none',
        borderRadius: '2px',
        boxShadow: `0 0 4px ${color}`
      }}
    />
  )
})

// 礼花组件
const Confetti = memo(({ show }: { show: boolean }) => {
  const [pieces, setPieces] = useState<Array<{
    id: number
    color: string
    left: number
    delay: number
  }>>([])

  useEffect(() => {
    if (show) {
      // 生成随机礼花片 - 增加数量到50个，让效果更明显
      const newPieces = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        color: ['#FF1493', '#FF69B4', '#FFC312', '#00CED1', '#FF6347', '#9370DB', '#32CD32', '#FF4500'][i % 8],
        left: 10 + Math.random() * 80, // 集中在中间区域
        delay: Math.random() * 0.8
      }))
      setPieces(newPieces)
    } else {
      setPieces([])
    }
  }, [show])

  if (!show || pieces.length === 0) return null

  return (
    <View 
      className="fixed top-0 left-0 right-0 bottom-0 overflow-hidden"
      style={{ 
        zIndex: 9999, 
        pointerEvents: 'none'
      }}
    >
      {pieces.map((piece) => (
        <ConfettiPiece
          key={piece.id}
          color={piece.color}
          left={piece.left}
          delay={piece.delay}
        />
      ))}
    </View>
  )
})

export default function OnsiteTrial() {
    const [isProcessing, setIsProcessing] = useState(false)
    const [showConfetti, setShowConfetti] = useState(false)
    const router = useRouter()
    // const { createOrder } = useCreateOrder()

    // 从路由参数获取配方信息
    const recipeId = router.params.orderId || ''
    const perfumeName = router.params.perfumeName || router.params.name || '专属香氛'
    const description = router.params.description || '浆果在腐烂前最甜的那一秒,玫瑰裹着广藿香的土腥气,欲望比优雅更诚实。'
    const imageUrl = router.params.imageUrl || router.params.image || ''
    const trialPrice = router.params.trialPrice ? parseFloat(router.params.trialPrice) : null
    const remainingCount = router.params.remainingCount ? parseInt(router.params.remainingCount, 10) : 5 // 剩余次数，默认5次

    useEffect(() => {
        trackEvent('进入到现场试闻页', {
            pagePath: '/packageA/onsite-trial/index',
            eventProperties: {
                recipeId,
                perfumeName
            }
        })
    }, [recipeId, perfumeName])

    // 处理购买整瓶
    const handleBuyBottle = () => {
        Taro.vibrateShort()
        trackEvent('点击购买整瓶', {
            pagePath: '/packageA/onsite-trial/index',
            eventProperties: {
                recipeId,
                perfumeName
            }
        })

        // 跳转到购买页面
        Taro.navigateTo({
            url: `/packageB/product/index?id=${recipeId}&name=${encodeURIComponent(perfumeName)}`
        })
    }

    // 处理现场试闻（调试模式：直接触发礼花效果）
    const handleStartTrial = async () => {
        if (isProcessing) return

        setIsProcessing(true)
        Taro.vibrateShort()
        await paidSpray(recipeId)
        // 调试模式：直接触发礼花效果，不创建订单
        setShowConfetti(true)
        
        // 显示成功提示
        Taro.showToast({
            title: '试闻成功',
            icon: 'success',
            duration: 2000
        })

        // 3秒后关闭礼花效果并重置状态
        setTimeout(() => {
            setShowConfetti(false)
            setIsProcessing(false)
        }, 3000)
    }

    // 创建试闻订单（调试模式下已禁用）
    // const createTrialOrder = async (qrCodeId: string) => {
    //     if (!recipeId) {
    //         Taro.showToast({
    //             title: '缺少配方信息',
    //             icon: 'none'
    //         })
    //         setIsProcessing(false)
    //         return
    //     }

    //     trackEvent('点击开始现场试闻', {
    //         pagePath: '/packageA/onsite-trial/index',
    //         eventProperties: {
    //             recipeId,
    //             perfumeName,
    //             qrCodeId
    //         }
    //     })

    //     try {
    //         const orderResult = await createOrder(
    //             {
    //                 recipeId,
    //                 perfumeName,
    //                 price: trialPrice ? trialPrice * 100 : null,
    //                 qrCodeId: qrCodeId,
    //                 imageUrl
    //             },
    //             {
    //                 pagePath: '/packageA/onsite-trial/index',
    //                 elementId: 'start_onsite_trial',
    //                 eventProperties: {
    //                     recipeId,
    //                     perfumeName
    //                 }
    //             },
    //             () => {
    //                 // 订单创建成功后触发礼花效果
    //                 setShowConfetti(true)
                    
    //                 // 显示成功提示
    //                 Taro.showToast({
    //                     title: '试闻成功',
    //                     icon: 'success',
    //                     duration: 2000
    //                 })

    //                 // 礼花效果后跳转到喷香页面
    //                 setTimeout(() => {
    //                     setShowConfetti(false)
    //                     setTimeout(() => {
    //                         Taro.navigateTo({
    //                             url: `/packageA/spray/index?recipeId=${recipeId}`
    //                         })
    //                     }, 500)
    //                 }, 3000)
    //             },
    //             (errorMsg) => {
    //                 console.error('订单创建失败:', errorMsg)
    //                 setIsProcessing(false)
    //             }
    //         )

    //         if (!orderResult) {
    //             setIsProcessing(false)
    //         }
    //     } catch (error) {
    //         console.error('开始试闻失败:', error)
    //         Taro.showToast({
    //             title: error instanceof Error ? error.message : '试闻失败，请稍后再试',
    //             icon: 'none'
    //         })
    //         setIsProcessing(false)
    //     }
    // }

    const navigationConfig = {
        title: '现场试闻',
        backgroundColor: '#ffffff',
        textColor: 'text-black',
        showHomeAndBack: true
    }

    return (
        <AppContainer
            showNavigation={true}
            navigationConfig={navigationConfig}
            className="flex flex-col h-screen"
        >
            {/* 礼花效果 */}
            <Confetti show={showConfetti} />
            
            <View className="flex flex-col justify-between min-h-full">
                {/* 主要内容区域 - 香水卡片 */}
                <View className="px-4 relative pt-6">
                    <View
                        className="absolute top-0 right-0 w-16 h-16 rounded-full flex items-center justify-center"
                        style={{ zIndex: 10 }}
                    >
                        <Image src={trIcon} className="w-20 h-20 object-contain" />
                    </View>
                    <View
                        style={ {
                                filter: 'drop-shadow(0 4px 30px rgba(0, 0, 0, 0.10))'
                            }}
                        className="bg-white text-start relative rounded-2xl overflow-hidden">
                        {/* 香水瓶图片 */}
                        <View className="flex items-center justify-center px-8 py-8 bg-white">
                            {imageUrl ? (
                                <Image
                                    src={imageUrl}
                                    className="w-48 h-48 object-contain"
                                    mode="aspectFit"
                                    lazyLoad
                                />
                            ) : (
                                <Image
                                    src="https://odefonts.oss-cn-shanghai.aliyuncs.com/static/images/product1.png"
                                    className="w-48 h-48 object-contain"
                                    mode="aspectFit"
                                    lazyLoad
                                />
                            )}
                        </View>

                        {/* 香水名称 */}
                        <View className="px-6 text-left">
                            <Text className="text-xl font-bold text-black block">
                                {perfumeName}
                            </Text>
                        </View>

                        {/* 香水描述 */}
                        <View className="px-6 mb-5 text-left">
                            <Text className="text-xs text-text-secondary leading-relaxed block whitespace-pre-line">
                                {description}
                            </Text>
                        </View>

                        {/* 购买整瓶按钮 */}
                        <View className="px-6 pb-6 text-left">
                            <Button
                                size="md"
                                onClick={handleBuyBottle}
                                variant="primary"
                            >
                                <Text className="text-sm font-medium text-white">购买整瓶</Text>
                            </Button>
                        </View>
                    </View>
                </View>

                {/* 底部试闻信息区域 */}
                <View className="px-4 pb-6">
                    {/* 试闻图标和文字 */}
                    <View className="flex flex-col items-center mb-6">
                        {/* 图标容器 */}
                        {/* 主图标 - 鼻子 */}
                        <View
                            onClick={handleStartTrial}
                            className="w-20 h-20 flex items-center justify-center active:scale-95 transition-all">
                            <Image src={nose} className="w-20 h-20" />
                        </View>

                        {/* 试闻文字 */}
                        <Text className="text-base  font-medium text-black mb-1 block">
                            现场试闻
                        </Text>
                        <Text className="text-sm text-gray-400 block">
                            (剩余{remainingCount}次)
                        </Text>
                    </View>

                    {/* Tips 提示区域 */}
                    <View className="mt-6 flex flex-col items-center">
                        <Text className="text-xs text-text-secondary mb-2 block">Tips</Text>
                        <Text className="text-xs w-64 text-text-secondary text-center leading-relaxed block">
                            喷香后可等待几秒,待酒精挥发后可闻到准确气味
                            现场体验订单须在3分钟内完成体验,一经售出概不退款
                        </Text>
                    </View>
                </View>
            </View>
        </AppContainer>
    )
}
