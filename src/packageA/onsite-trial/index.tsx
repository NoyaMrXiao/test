import { memo, useState, useEffect } from 'react'
import { View, Text, Image } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { AppContainer } from '@/components/layout'
import { Button, Modal } from '@/components'
import { trackEvent } from '@/actions/api'
// import { getCache, setCache } from '@/actions/qrcode'
// import { useCreateOrder } from '@/usehooks/useCreateOrder'
import { nose, trIcon } from '@/assets'
import { paidSpray, getAddressList, changeLightEffect, releaseQuestionnaire} from '@/actions/api_ll'
import { ProductDetailModal } from "@/components/business/ProductDetailModal";
import { AddressInfo } from '@/types/index_ll'
import { updateUserProfile } from '@/actions/api_ll2'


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
    const [showPurchaseModal, setShowPurchaseModal] = useState(false)
    const [addressList, setAddressList] = useState<AddressInfo[]>([])
    const [showDemoModal, setShowDemoModal] = useState(false)
    const [showToastModal, setShowToastModal] = useState(true)

    const [selectedAddress, setSelectedAddress] = useState<AddressInfo | null>(null)
    const router = useRouter()
    // const { createOrder } = useCreateOrder()

    // 安全解码 URL 参数的辅助函数
    const decodeParam = (param: string | undefined, defaultValue: string = ''): string => {
        if (!param) return defaultValue
        try {
            return decodeURIComponent(param)
        } catch (error) {
            console.warn('URL 参数解码失败:', error)
            return param // 如果解码失败，返回原始值
        }
    }

    // 从路由参数获取配方信息（解码）
    const recipeId = router.params.orderId || ''
    const perfumeName = decodeParam(router.params.perfumeName || router.params.name, '专属香氛')
    const description = decodeParam(
        router.params.description,
        '浆果在腐烂前最甜的那一秒,玫瑰裹着广藿香的土腥气,欲望比优雅更诚实。'
    )
    // &userResultRecordId=${userResultRecordIdParam}
    const userResultRecordId = decodeParam(router.params.userResultRecordId)
    const imageUrl = decodeParam(router.params.imageUrl || router.params.image)
    const productId = decodeParam(router.params.productId)
    const trialPrice = router.params.trialPrice ? parseFloat(router.params.trialPrice) : null

    // 剩余次数状态，从路由参数初始化，默认为3次
    const initialRemainingCount = router.params.remainingCount ? parseInt(router.params.remainingCount, 10) : 3
    const [remainingCount, setRemainingCount] = useState(initialRemainingCount)

    useEffect(() => {
        trackEvent('进入到现场试闻页', {
            pagePath: '/packageA/onsite-trial/index',
            eventProperties: {
                recipeId,
                perfumeName
            }
        })
    }, [recipeId, perfumeName])

    // 页面首次加载时获取地址列表
    useEffect(() => {
        if (productId) {
            fetchAddressList(false)
        }
    }, [productId])

    // 获取地址列表的函数
    const fetchAddressList = async (showLoading = false) => {
        try {
            const addresses = await getAddressList(showLoading)
            setAddressList(addresses || [])

            // 优先选择默认地址
            const defaultAddress = addresses?.find((addr) => addr.isDefault === "1")
            if (defaultAddress) {
                setSelectedAddress(defaultAddress)
            } else if (addresses && addresses.length > 0) {
                // 如果没有默认地址，选择第一个地址
                setSelectedAddress(addresses[0])
            } else {
                // 如果没有地址，清空选中状态
                setSelectedAddress(null)
            }
        } catch (error) {
            console.error("获取地址列表失败:", error)
            // 不显示错误提示，因为 getAddressList 内部已经处理了
        }
    }

    // 监听地址相关事件
    useEffect(() => {
        // 监听地址选择事件
        const handleAddressSelected = (address: AddressInfo) => {
            console.log("现场试闻页：收到地址选择事件，地址:", address)
            setSelectedAddress(address)
        }

        // 监听地址添加事件
        const handleAddressAdded = () => {
            console.log("现场试闻页：监听到地址添加事件")
            fetchAddressList(false)
        }

        // 监听地址编辑事件
        const handleAddressEdited = (updatedAddress: AddressInfo) => {
            console.log("现场试闻页：监听到地址编辑事件")
            fetchAddressList(false)
            // 如果当前选中的地址被编辑了，更新选中状态
            if (selectedAddress && selectedAddress.id === updatedAddress.id) {
                setSelectedAddress(updatedAddress)
            }
        }

        // 监听地址删除事件
        const handleAddressDeleted = (deletedAddressId: string) => {
            console.log(
                "现场试闻页：监听到地址删除事件，删除地址ID:",
                deletedAddressId
            )
            fetchAddressList(false)
            // 如果当前选中的地址被删除了，清空选择
            if (
                selectedAddress &&
                selectedAddress.id?.toString() === deletedAddressId
            ) {
                setSelectedAddress(null)
            }
        }

        // 添加事件监听
        Taro.eventCenter.on("addressSelected", handleAddressSelected)
        Taro.eventCenter.on("addressAdded", handleAddressAdded)
        Taro.eventCenter.on("addressEdited", handleAddressEdited)
        Taro.eventCenter.on("addressDeleted", handleAddressDeleted)

        return () => {
            // 清理事件监听
            Taro.eventCenter.off("addressSelected", handleAddressSelected)
            Taro.eventCenter.off("addressAdded", handleAddressAdded)
            Taro.eventCenter.off("addressEdited", handleAddressEdited)
            Taro.eventCenter.off("addressDeleted", handleAddressDeleted)
        }
    }, [selectedAddress])

    // 处理购买整瓶
    const handleBuyBottle = () => {
        Taro.vibrateShort()
        trackEvent('点击购买整瓶', {
            pagePath: '/packageA/onsite-trial/index',
            eventProperties: {
                recipeId,
                perfumeName,
                productId
            }
        })
        setShowPurchaseModal(true)
    }

    // 选择地址
    const handleSelectAddress = () => {
        if (addressList.length === 0) {
            // 如果没有地址，跳转到添加地址页面
            Taro.navigateTo({
                url: "/packageB/address/addAddress?from=onsiteTrial",
            })
        } else {
            // 如果有地址，跳转到地址列表页面选择
            Taro.navigateTo({
                url: "/packageB/address/addressList?from=onsiteTrial",
            })
        }
    }

    // 处理现场试闻
    const handleStartTrial = async () => {
        if (isProcessing) return

        // 检查剩余次数
        if (remainingCount <= 0) {
            releaseQuestionnaire()
            Taro.showToast({
                title: '剩余次数已用完',
                icon: 'none',
                duration: 2000
            })
            return
        }

        setIsProcessing(true)
        Taro.vibrateShort()

        try {
            // changeLightEffect(7);
            await paidSpray(recipeId)

            // 减少剩余次数
            setRemainingCount((prev) => Math.max(0, prev - 1))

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
                if (
                    remainingCount - 1 <= 0
                ) {
                    setShowDemoModal(true)
                }
                setShowConfetti(false)
                setIsProcessing(false)
            }, 3000)
        } catch (error) {
            setIsProcessing(false)
            Taro.showToast({
                title: error instanceof Error ? error.message : '试闻失败，请稍后重试',
                icon: 'none',
                duration: 2000
            })
        }
    }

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
                        style={{
                            filter: 'drop-shadow(0 4px 30px rgba(0, 0, 0, 0.10))'
                        }}
                        className="bg-white text-start relative rounded-2xl overflow-hidden">
                        {/* 香水瓶图片 */}
                        <View className="flex items-center justify-center mt-8 px-8 py-8 bg-white">
                            {imageUrl ? (
                                <Image
                                    src={imageUrl}
                                    className="w-48 rounded-md h-48"
                                    mode="aspectFill"
                                    lazyLoad
                                />
                            ) : (
                                <Image
                                    src="https://odefonts.oss-cn-shanghai.aliyuncs.com/static/images/product1.png"
                                    className="w-48 rounded-md h-48"
                                    mode="aspectFill"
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
                    </View>
                </View>

                {/* 底部试闻信息区域 */}
                <View className="px-4 pb-6">
                    {/* 试闻图标和文字 */}
                    <View className="flex flex-col items-center mb-6">
                        <View className="flex flex-col items-center gap-2" onClick={handleStartTrial}>
                            <View className="w-24 h-24 rounded-full bg-white border border-gray-600 flex justify-center items-center">
                                <Image src={nose} className="w-6 h-6" />
                            </View>
                            <Text className="text-base font-semibold">现场试闻</Text>
                        </View>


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

            {/* 购买弹窗 */}
            {productId && (
                <ProductDetailModal
                    visible={showPurchaseModal}
                    onClose={() => setShowPurchaseModal(false)}
                    productId={productId}
                    product={{
                        id: recipeId,
                        name: perfumeName,
                        price: 598, // 默认价格，实际应该从API获取
                        imageUrl: imageUrl,
                        description: description,
                    }}
                    selectedAddress={selectedAddress}
                    onSelectAddress={handleSelectAddress}
                />
            )}
            <Modal
                visible={showToastModal}
                onClose={() => setShowToastModal(false)}
                onConfirm={() => setShowToastModal(false)}
                confirmText='好的！'
                maskClosable
                position='bottom'
            >
                <View className='space-y-2 text-center text-sm'>
                    <Text className='block text-black font-semibold text-lg'>“正在准备你的气味体验…”</Text>
                    <Text className='block text-center text-sm text-gray-600'>将手伸入喷香机内，点击小程序上的「现场试闻」，即可开始喷香体验。</Text>
                    <Image src='https://odefonts.oss-cn-shanghai.aliyuncs.com/static/prompt.svg' className='w-56 mt-2' mode="widthFix" />
                </View>
            </Modal>
            <Modal
                visible={showDemoModal}
                onClose={() => setShowDemoModal(false)}
                onConfirm={() => {
                    setShowDemoModal(false)
                    trackEvent('现场试闻页_喜欢这个气味吗_点击确认', {
                        pagePath: '/packageA/onsite-trial/index',
                        eventProperties: {
                            recipeId,
                            perfumeName,
                            userResultRecordId
                        }
                    })
                    if (userResultRecordId)
                        updateUserProfile({
                            id: userResultRecordId,
                            isLike: '1'
                        })
                    Taro.showToast({
                        title: '已记录你的喜好',
                        icon: 'success',
                        duration: 2000
                    })
                }

                }
                onCancel={() => setShowDemoModal(false)}
                cancelText='好的'
                confirmText='这个气味不错！'
                maskClosable
            >
                <View className='space-y-2 text-center text-sm'>
                    <Image src='https://odefonts.oss-cn-shanghai.aliyuncs.com/static/spray.png' className='w-56' mode="widthFix" />
                    <Text className='block text-black font-semibold text-lg'>喜欢这个气味吗？</Text>
                    <Text className='block text-sm text-gray-600'>如果你愿意，可以拿走机器旁边的一张香气卡。</Text>
                </View>
            </Modal>
        </AppContainer>
    )
}
