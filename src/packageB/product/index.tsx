import { View, Text, ScrollView, Image, Button as TaroButton } from '@tarojs/components'
import { useState, useEffect } from 'react'
import Taro, { useRouter, useShareAppMessage } from '@tarojs/taro'
import { TabContain } from '@/components/layout/TabContain'
import { chevronLeft, navHome, share } from '@/assets'
import { Button } from '@/components'
import { ProductDetailModal } from '@/components/business/ProductDetailModal'
import { useCreateOrder, useNavBarInfo, useScanQrcode } from '@/usehooks'
import { getCache } from '@/actions/qrcode'

// 商品数据接口
interface ProductData {
    id: string
    name: string
    subtitle: string
    price: number
    originalPrice: number
    trialPrice: number
    image: string
    description: string
    notes: {
        top: string[]
        middle: string[]
        base: string[]
    }
    // 详细描述
    detailDescription: string
    // 气味人格
    personality: {
        title: string
        enTitle: string
        description: string
    }
    // 气味特质等信息
    features: {
        title: string
        tags: string[]
    }[]
    // 香评
    review: {
        author: string
        date: string
        title: string
        content: string
    }
}

// 模拟商品数据
const mockProducts: Record<string, ProductData> = {
    '1': {
        id: '1',
        name: '「反转巴黎」',
        subtitle: `丰收女神的亲吻
献给清醒的晨风`,
        price: 598,
        originalPrice: 5.99,
        trialPrice: 0.01,
        image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/bg0.png',
        description: '浆果在腐烂前最甜的那一秒，玫瑰竟有了土壤气。欲望比优雅更迷人。',
        notes: {
            top: ['黑加仑', '树莓'],
            middle: ['保加利亚玫瑰', '橙花'],
            base: ['广藿香', '麝香']
        },
        detailDescription: `在清晨的光里，玫瑰还未完全开放。
露珠在花瓣上闪着微光，仿佛在练习如何去相信这个世界。
那是春天的前一刻，空气里带着未成形的甜意，
也带着时间最温柔的等待。

前调的粉红胡椒与佛手柑——
像初醒的心绪，有一点跃动的明亮。
随之展开的千叶玫瑰与白茶，层层叠叠，如一封写给自己的信，
在芬芳中慢慢学会温柔与坚定。
香草与麝香的尾调，让香气落回体温，如一场无声的拥抱。

这支香献给那些温柔但不被消解、安静但极有力量的人。
她提醒你——真正的盛开不需观众，光会找到懂得它的人。
而你，只需继续生长。

它属于那些温柔却有力量的人，
他们不声张、不急躁，
却在自己的节奏里盛放出最完整的自己。`,
        personality: {
            title: '温柔觉醒型',
            enTitle: 'Fresh Spirit',
            description: `你像一朵不慌不忙的花。
你的节奏不被世界催促，
你的温柔有着自己的重量。
你不追逐炫目的光
而是让光自己靠近你——
因为你本身，便是一场温柔光焰的纪事。

你的温度是玫瑰的，不炙热、不冷淡，
而是介于理性与情感之间的恰好。
你的存在让人联想到那些安静而完整的清晨，
一切都恰到好处——
连风经过你，也变得轻一点、慢一点。

你相信：
柔软并非妥协，
而是一种被淬炼出的芬芳的勇气`
        },
        features: [
            {
                title: '气味特质',
                tags: ['偏好轻盈透明的气味', '追求自然舒适感', '不喜欢过于甜腻的气味']
            },
            {
                title: '推荐使用',
                tags: ['晨间出门', '运动后清爽', '约会', '派对']
            },
            {
                title: '不适合使用',
                tags: ['运动后清爽', '约会', '派对']
            }
        ],
        review: {
            author: '调香师Emma',
            date: '2025-10-30',
            title: '非常适合日常的清新配方',
            content: '"这是一款非常适合日常的清新配方，海盐的加入让柑橘调更加立体，不会过于甜腻。白茶中调增加了优雅感，适合你的气质"'
        }
    },
    '2': {
        id: '2',
        name: '404号房',
        subtitle: '烟草与威士忌',
        price: 599,
        originalPrice: 5.99,
        trialPrice: 0.01,
        image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/bg0.png',
        description: '这是一款带着秘密气息的香水。开场是烟草与黑胡椒的辛烈，仿佛推开一扇未知的门；随之而来的威士忌与木质调带来微醺和深邃，像夜晚的低语。',
        notes: {
            top: ['威士忌', '黑胡椒'],
            middle: ['烟草', '辛辣'],
            base: ['皮革', '木质']
        },
        detailDescription: `在清晨的光里，玫瑰还未完全开放。
露珠在花瓣上闪着微光，仿佛在练习如何去相信这个世界。
那是春天的前一刻，空气里带着未成形的甜意，
也带着时间最温柔的等待。

前调的粉红胡椒与佛手柑——
像初醒的心绪，有一点跃动的明亮。
随之展开的千叶玫瑰与白茶，层层叠叠，如一封写给自己的信，
在芬芳中慢慢学会温柔与坚定。
香草与麝香的尾调，让香气落回体温，如一场无声的拥抱。

这支香献给那些温柔但不被消解、安静但极有力量的人。
她提醒你——真正的盛开不需观众，光会找到懂得它的人。
而你，只需继续生长。

它属于那些温柔却有力量的人，
他们不声张、不急躁，
却在自己的节奏里盛放出最完整的自己。`,
        personality: {
            title: '温柔觉醒型',
            enTitle: 'Fresh Spirit',
            description: `你像一朵不慌不忙的花。
你的节奏不被世界催促，
你的温柔有着自己的重量。
你不追逐炫目的光
而是让光自己靠近你——
因为你本身，便是一场温柔光焰的纪事。

你的温度是玫瑰的，不炙热、不冷淡，
而是介于理性与情感之间的恰好。
你的存在让人联想到那些安静而完整的清晨，
一切都恰到好处——
连风经过你，也变得轻一点、慢一点。

你相信：
柔软并非妥协，
而是一种被淬炼出的芬芳的勇气`
        },
        features: [
            {
                title: '气味特质',
                tags: ['偏好轻盈透明的气味', '追求自然舒适感', '不喜欢过于甜腻的气味']
            },
            {
                title: '推荐使用',
                tags: ['晨间出门', '运动后清爽', '约会', '派对']
            },
            {
                title: '不适合使用',
                tags: ['运动后清爽', '约会', '派对']
            }
        ],
        review: {
            author: '调香师Emma',
            date: '2025-10-30',
            title: '非常适合日常的清新配方',
            content: '"这是一款非常适合日常的清新配方，海盐的加入让柑橘调更加立体，不会过于甜腻。白茶中调增加了优雅感，适合你的气质"'
        }
    }
}

export default function ProductDetail() {
    const router = useRouter()
    const { id = '1' } = router.params
    const [product, setProduct] = useState<ProductData | null>(null)
    const [showPurchaseModal, setShowPurchaseModal] = useState(false)
    const { createOrder } = useCreateOrder()
    const { qrcodeId, scanQrcode, loadQrcodeFromCache } = useScanQrcode()
    const { statusBarHeight, navBarHeight, menuButtonTop, totalHeight } = useNavBarInfo()
    const [showHome, setShowHome] = useState(true)
    const [showBack, setShowBack] = useState(false)
    // 导航栏背景透明度
    const [navBarOpacity, setNavBarOpacity] = useState(0)

    // 监听滚动事件
    const handleScroll = (e) => {
        const scrollTop = e.detail.scrollTop
        const opacity = Math.min(scrollTop / 500, 1)
        setNavBarOpacity(opacity)
    }

    // 配置分享
    useShareAppMessage(() => {
        return {
            title: product?.name ? `${product.name} - ${product.subtitle}` : '香水详情',
            path: `/packageB/product/index?id=${id}`,
            imageUrl: product?.image || ''
        }
    })

    // 页面加载时从缓存加载二维码ID
    useEffect(() => {
        loadQrcodeFromCache()
    }, [])

    useEffect(() => {
        // 获取商品数据
        const productData = mockProducts[id]
        if (productData) {
            setProduct(productData)
        } else {
            Taro.showToast({
                title: '商品不存在',
                icon: 'none'
            })
            setTimeout(() => {
                Taro.navigateBack()
            }, 1500)
        }
    }, [id])

    // 现场试闻
    const handleTrial = () => {
        createOrder({
            recipeId: product?.id || '',
            perfumeName: product?.name || '',
            price: (product?.trialPrice || 0) * 100,
            qrCodeId: getCache('qrCodeId'),
            imageUrl: product?.image || '',
            dev: true
        }, {
            pagePath: '/packageB/product/index',
            elementId: 'click_trial',
            eventProperties: {
                productName: product?.name || '',
            }
        })
    }

    // 整瓶购买
    const handlePurchase = () => {
        if (!product) return
        setShowPurchaseModal(true)
    }

    // 确认购买
    const handleConfirmPurchase = (data: {
        quantity: number
        volumeId: string
        totalPrice: number
        note?: string
    }) => {
        console.log('购买信息：', data)

        // 关闭弹窗
        setShowPurchaseModal(false)

        // 跳转到订单确认页面
        Taro.navigateTo({
            url: `/packageA/order-confirm/index?productId=${product?.id}&type=full&volumeId=${data.volumeId}&quantity=${data.quantity}&note=${encodeURIComponent(data.note || '')}`
        })
    }

    if (!product) {
        return (
            <View className="flex items-center justify-center h-screen">
                <Text>加载中...</Text>
            </View>
        )
    }

    return (
        <ScrollView
            scrollY
            refresherEnabled={false}
            onScroll={handleScroll}
            className="h-screen bg-bg-primary flex flex-col">
            <>
                <View
                    className="fixed z-10 top-0 left-0 right-0"
                    style={{
                        background: `rgba(255, 255, 255, ${navBarOpacity})`
                    }}
                >
                    {/* 状态栏占位 - 使用真实的状态栏高度 */}
                    <View style={{ height: `${statusBarHeight}px` }}></View>

                    {/* 导航栏内容 - 使用计算出的导航栏高度 */}
                    <View
                        className="relative flex items-center px-4"
                        style={{ height: `${navBarHeight}px` }}
                    >
                        {/* 左侧返回按钮 */}
                        <View className="absolute left-4 z-10">
                            {
                                showHome && (
                                    <View className="flex items-center justify-center w-8 h-8 rounded-full active:bg-white/10 transition-colors" onClick={() => Taro.switchTab({ url: '/pages/index/index' })}>
                                        <Image src={navHome} className="w-5 h-5" />
                                    </View>
                                )
                            }
                            {
                                showBack && (
                                    <View className="flex items-center justify-center w-8 h-8 rounded-full active:bg-white/10 transition-colors" onClick={() => Taro.navigateBack()}>
                                        <Image src={chevronLeft} className="w-5 h-5" />
                                    </View>
                                )
                            }
                        </View>
                        <View
                            className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
                            style={{
                                maxWidth: `${menuButtonTop - 80}px` // 留出左侧按钮空间
                            }}
                        >
                            <Text
                                className={`text-base text-center truncate`}
                                style={{
                                    color: `rgb(${255 * (1 - navBarOpacity)}, ${255 * (1 - navBarOpacity)}, ${255 * (1 - navBarOpacity)})`
                                }}
                            >
                                测试结果
                            </Text>
                        </View>
                    </View>
                </View>
            </>
            <View className="relative border-0" style={{ height: '80vh' }}>
                {/* 商品图片 */}
                <View className="w-full h-full absolute top-0 left-0 border-0">
                    <Image
                        src={product.image}
                        className="w-full outline-none h-full border-0"
                        mode="aspectFill"
                    />
                </View>

                {/* 顶部副标题区域 - 带渐变遮罩 */}
                <View
                    className="absolute top-0 left-0 w-full outline-none"
                    style={{
                        background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0) 100%)'
                    }}
                >
                    <View
                        style={{
                            height: `${totalHeight}px`
                        }}
                    />
                    <View className="flex items-center justify-center">
                        <Text className="text-3xl text-white">{product.name}</Text>
                    </View>
                    <View className="text-center pt-4 pb-8">
                        <Text className="text-sm text-white">{product.subtitle}</Text>
                    </View>
                </View>


                {/* 底部香调信息 - 带渐变遮罩 */}
                <View
                    className="absolute left-0 w-full"
                    style={{
                        bottom: '60px',
                        background: 'linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.5) 40%, rgba(0, 0, 0, 0.5) 60%, rgba(0, 0, 0, 0) 100%)'
                    }}
                >
                    <View className="px-8 py-6">
                        <View className="grid grid-cols-3 text-center">
                            {/* Top */}
                            <View className="flex flex-col items-center border-r border-solid border-white/30">
                                <Text className="text-xs text-white/80 mb-3">Top</Text>
                                <View className="flex flex-col items-center gap-1 px-2">
                                    {product.notes.top.map((note, index) => (
                                        <Text key={index} className="text-sm text-white font-bold">
                                            {note}
                                        </Text>
                                    ))}
                                </View>
                            </View>

                            {/* Middle */}
                            <View className="flex flex-col items-center border-r border-solid border-white/30">
                                <Text className="text-xs text-white/80 mb-3">Middle</Text>
                                <View className="flex flex-col items-center gap-1 px-2">
                                    {product.notes.middle.map((note, index) => (
                                        <Text key={index} className="text-sm text-white font-bold">
                                            {note}
                                        </Text>
                                    ))}
                                </View>
                            </View>

                            {/* Base */}
                            <View className="flex flex-col items-center">
                                <Text className="text-xs text-white/80 mb-3">Base</Text>
                                <View className="flex flex-col items-center gap-1 px-2">
                                    {product.notes.base.map((note, index) => (
                                        <Text key={index} className="text-sm text-white font-bold">
                                            {note}
                                        </Text>
                                    ))}
                                </View>
                            </View>
                        </View>
                    </View>
                </View>

                {/* 底部渐变过渡层 - 从图片渐变到背景色 */}
                <View
                    className="absolute bottom-0 left-0 w-full pointer-events-none z-20"
                    style={{
                        height: '60px',
                        background: 'linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.8) 60%, rgba(255, 255, 255, 1) 100%)'
                    }}
                />
            </View>
            {/* 商品描述 */}
            <View className="px-4 py-4 mt-8">
                <Text className="text-sm text-black leading-relaxed text-center">
                    {product.detailDescription}
                </Text>
            </View>

            {/* 气味人格 */}
            <View className="px-4 text-center py-4">
                <Text className="text-xl font-bold leading-relaxed">
                    你的气味人格是：
                </Text>
                <View className="flex mt-4 shadow-sm border border-solid bg-white border-[#D5D5D5] rounded-lg p-4 flex-col items-center text-center">
                    <Text className="text-base font-bold text-black leading-relaxed">
                        {product.personality.title}
                    </Text>
                    <Text className="text-base text-[#B1B1B1] leading-relaxed">
                        {product.personality.enTitle}
                    </Text>
                    <Text className="text-sm text-[#535353] leading-relaxed">
                        {product.personality.description}
                    </Text>
                </View>
            </View>
            <Features features={product.features} />
            <Review review={product.review} />
            {/* 底部操作栏 */}
            <View className=" bg-white">
                <TabContain>
                    <View className="flex items-center gap-3 px-4 py-3">
                        {/* 分享按钮 */}
                        <TaroButton
                            className="flex items-center justify-center w-12 h-12 rounded-full bg-white border border-border-primary border-solid active:bg-bg-primary"
                            openType="share"
                        >
                            <Image src={share} className="w-5 h-5" mode="aspectFit" />
                        </TaroButton>

                        {/* 现场试闻按钮 */}
                        {qrcodeId ? (
                            <Button
                                className="flex-1 h-12 flex items-center justify-center"
                                onClick={handleTrial}
                                variant="outline"
                            >
                                <View className="flex flex-nowrap items-baseline gap-1 whitespace-nowrap">
                                    <Text className="text-base text-black font-bold whitespace-nowrap">现场试闻</Text>
                                    <Text className="text-xs text-gray-400 line-through whitespace-nowrap">
                                        ¥{product.originalPrice}
                                    </Text>
                                    <Text className="text-base font-bold text-[#9B0000] whitespace-nowrap">
                                        ¥{product.trialPrice}
                                    </Text>
                                </View>
                            </Button>
                        ) : (
                            <Button
                                className="flex-1 h-12 flex items-center justify-center"
                                onClick={() => {
                                    scanQrcode({
                                        pagePath: '/packageB/product/index',
                                        elementId: 'click_scan_qrcode',
                                        eventProperties: {
                                            productName: product?.name || '',
                                        }
                                    })
                                }}
                                variant="outline"
                            >
                                <Text className="text-base text-black font-bold whitespace-nowrap">扫码绑定设备</Text>
                            </Button>
                        )}


                        {/* 整瓶购买按钮 */}
                        <Button
                            onClick={handlePurchase}
                        >
                            <Text className="text-white font-medium">整瓶购买</Text>
                        </Button>
                    </View>
                </TabContain>
            </View>

            {/* 购买弹窗 */}
            {product && (
                <ProductDetailModal
                    visible={showPurchaseModal}
                    onClose={() => setShowPurchaseModal(false)}
                    product={{
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        imageUrl: product.image,
                        description: product.description
                    }}
                    onConfirm={handleConfirmPurchase}
                />
            )}
        </ScrollView>
    )
}


function Features({ features }: { features: { title: string, tags: string[] }[] }) {
    return (
        <View className="px-4 py-4">
            {features.map((feature, index) => (
                <View key={index} className="mb-4">
                    <Text className="text-base font-bold text-black leading-relaxed">{feature.title}</Text>
                    <View className="flex flex-row flex-wrap gap-2 mt-2">
                        {feature.tags.map((tag, index) => (
                            <View key={index} className="text-sm bg-white px-3 py-1 rounded-full border border-solid border-border-primary">
                                <Text className="text-sm text-black leading-relaxed">{tag}</Text>
                            </View>
                        ))}
                    </View>
                </View>
            ))}
        </View>
    )
}

// 香评
function Review({ review }: { review: { author: string, date: string, title: string, content: string } }) {
    return (
        <View className="px-4 py-4">
            <Text className="text-base font-bold text-black leading-relaxed">香评</Text>
            <View className="px-4 py-2 mt-4 shadow-sm border border-solid bg-white border-[#D5D5D5] rounded-lg p-4 text-left">
                <View className="flex flex-row items-center gap-2 mb-1 justify-between">
                    <Text className="text-base font-bold text-black leading-relaxed">{review.author}</Text>
                    <Text className="text-sm text-[#535353] leading-relaxed">{review.date}</Text>
                </View>
                <View className="text-left gap-2">
                    <Text className="text-sm block text-black font-bold leading-relaxed">{review.title}</Text>
                    <Text className="text-sm text-[#535353] leading-relaxed">{review.content}</Text>
                </View>
            </View>
        </View>
    )
}