import { View, Text, Image, Button as TaroButton } from '@tarojs/components'
import { useState, useEffect } from 'react'
import Taro, { useRouter, useShareAppMessage } from '@tarojs/taro'
import CustomNavigationBar from '@/components/layout/CustomNavigationBar'
import { TabContain } from '@/components/layout/TabContain'
import { share } from '@/assets'
import { Button } from '@/components'
import { ProductDetailModal } from '@/components/business/ProductDetailModal'
import { useCreateOrder, useScanQrcode } from '@/usehooks'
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
    tags: string[]
}

// 模拟商品数据
const mockProducts: Record<string, ProductData> = {
    '1': {
        id: '1',
        name: '「反转巴黎」',
        subtitle: '巴黎浅晨四点',
        price: 598,
        originalPrice: 5.99,
        trialPrice: 0.01,
        image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/web_test/public/assets/1.png',
        description: '浆果在腐烂前最甜的那一秒，玫瑰竟有了土壤气。欲望比优雅更迷人。',
        notes: {
            top: ['黑加仑', '树莓'],
            middle: ['保加利亚玫瑰', '橙花'],
            base: ['广藿香', '麝香']
        },
        tags: ['约会', '晚宴', '派对', '适合春夏']
    },
    '2': {
        id: '2',
        name: '404号房',
        subtitle: '烟草与威士忌',
        price: 599,
        originalPrice: 5.99,
        trialPrice: 0.01,
        image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/images/product1.png',
        description: '这是一款带着秘密气息的香水。开场是烟草与黑胡椒的辛烈，仿佛推开一扇未知的门；随之而来的威士忌与木质调带来微醺和深邃，像夜晚的低语。',
        notes: {
            top: ['威士忌', '黑胡椒'],
            middle: ['烟草', '辛辣'],
            base: ['皮革', '木质']
        },
        tags: ['成熟', '神秘', '夜晚', '适合秋冬']
    }
}

export default function ProductDetail() {
    const router = useRouter()
    const { id = '1' } = router.params
    const [product, setProduct] = useState<ProductData | null>(null)
    const [showPurchaseModal, setShowPurchaseModal] = useState(false)
    const { loading: orderLoading, createOrder } = useCreateOrder()
	const { qrcodeId, scanQrcode, loadQrcodeFromCache } = useScanQrcode()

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
        <View className="min-h-screen hide-scrollbar bg-bg-primary flex flex-col">
            {/* 自定义导航栏 */}
            <View className="relative flex-shrink-0">
                <CustomNavigationBar
                    title={product.name}
                    showBack
                    backgroundColor="bg-bg-primary"
                    titleClassName="text-3xl text-black text-center truncate font-bold"
                />
            </View>
            <View className="flex-1 overflow-y-auto  pb-8">
                {/* 商品副标题 */}
                <View className="text-center pt-4">
                    <Text className="text-sm text-text-secondary">{product.subtitle}</Text>
                </View>

                {/* 商品图片 */}
                <View className="w-full px-8 py-4">
                    <View className="w-full aspect-square relative">
                        <Image
                            src={product.image}
                            className="w-full h-full"
                            mode="aspectFit"
                        />
                    </View>
                </View>

                {/* 香调信息 */}
                <View className="px-8 py-4">
                    <View className="grid grid-cols-3 text-center">
                        {/* Top */}
                        <View className="flex flex-col items-center border-r border-gray-300">
                            <Text className="text-xs text-text-secondary mb-3">Top</Text>
                            <View className="flex flex-col items-center gap-1 px-2">
                                {product.notes.top.map((note, index) => (
                                    <Text key={index} className="text-sm text-black font-bold">
                                        {note}
                                    </Text>
                                ))}
                            </View>
                        </View>

                        {/* Middle */}
                        <View className="flex flex-col items-center border-r border-gray-300">
                            <Text className="text-xs text-text-secondary mb-3">Middle</Text>
                            <View className="flex flex-col items-center gap-1 px-2">
                                {product.notes.middle.map((note, index) => (
                                    <Text key={index} className="text-sm text-black font-medium">
                                        {note}
                                    </Text>
                                ))}
                            </View>
                        </View>

                        {/* Base */}
                        <View className="flex flex-col items-center">
                            <Text className="text-xs text-text-secondary mb-3">base</Text>
                            <View className="flex flex-col items-center gap-1 px-2">
                                {product.notes.base.map((note, index) => (
                                    <Text key={index} className="text-sm text-black font-medium">
                                        {note}
                                    </Text>
                                ))}
                            </View>
                        </View>
                    </View>
                </View>

                {/* 商品描述 */}
                <View className="px-8 py-4">
                    <Text className="text-sm text-black leading-relaxed text-center">
                        {product.description}
                    </Text>
                </View>

                {/* 标签 */}
                <View className="px-8 py-3 flex justify-start mb-6">
                    <View className="flex flex-row  flex-wrap gap-2">
                        {product.tags.map((tag, index) => (
                            <Button
                                key={index}
                                size='sm'
                                variant="outline"
                                className="flex-shrink-0"
                            >
                                {tag}
                            </Button>
                        ))}
                    </View>
                </View>
            </View>

            {/* 底部操作栏 */}
            <View className="fixed bottom-0 left-0 right-0 bg-white">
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
        </View>
    )
}

