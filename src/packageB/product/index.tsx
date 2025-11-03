import { View, Text, ScrollView, Image, Button as TaroButton } from '@tarojs/components'
import { useState, useEffect } from 'react'
import Taro, { useRouter, useShareAppMessage, useDidShow } from '@tarojs/taro'
import { TabContain } from '@/components/layout/TabContain'
import { chevronLeft, navHome, share } from '@/assets'
import { Button } from '@/components'
import { ProductDetailModal, VolumeOption } from '@/components/business/ProductDetailModal'
import { useNavBarInfo, useScanQrcode } from '@/usehooks'
import { getQuestionnaireResultDetail, orderCreate, getAddressList, getSkuList, getWechatPayParams } from '@/actions/api_ll'
import { QuestionnaireResultDetail, AddressInfo, SkuInfo } from '@/types/index_ll'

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

export default function ProductDetail() {
    const router = useRouter()
    const { id = '1' } = router.params
    const [product, setProduct] = useState<ProductData | null>(null)
    const [showPurchaseModal, setShowPurchaseModal] = useState(false)
    const [loading, setLoading] = useState(true)
    const [addressList, setAddressList] = useState<AddressInfo[]>([])
    const [selectedAddress, setSelectedAddress] = useState<AddressInfo | null>(null)
    const [skuList, setSkuList] = useState<SkuInfo[]>([])
    const [volumeOptions, setVolumeOptions] = useState<VolumeOption[]>([])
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

    // 获取地址列表的函数
    const fetchAddressList = async (showLoading = false) => {
        try {
            const addresses = await getAddressList(showLoading)
            setAddressList(addresses || [])

            // 优先选择默认地址
            const defaultAddress = addresses?.find(addr => addr.isDefault === "1")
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
            console.error('获取地址列表失败:', error)
            // 不显示错误提示，因为 getAddressList 内部已经处理了
        }
    }

    // 将SKU列表转换为VolumeOption格式
    const transformSkuToVolumeOptions = (skus: SkuInfo[]): VolumeOption[] => {
        return skus.map(sku => ({
            id: sku.skuId.toString(),
            label: sku.skuName,
            volume: sku.skuName,
            price: sku.price,
            description: sku.giftBox ? `礼盒选项: ${sku.giftBox}` : undefined
        }))
    }

    // 获取SKU列表
    const fetchSkuList = async (showLoading = false) => {
        if (!id) {
            console.warn('产品ID不存在，无法获取SKU列表')
            return
        }

        try {
            const skus = await getSkuList(id, showLoading)
            setSkuList(skus || [])

            // 转换为VolumeOption格式
            if (skus && skus.length > 0) {
                const options = transformSkuToVolumeOptions(skus)
                setVolumeOptions(options)
            }
        } catch (error) {
            console.error('获取SKU列表失败:', error)
            // 使用默认选项
            setVolumeOptions([])
        }
    }

    // 页面首次加载时获取地址列表和SKU列表
    useEffect(() => {
        fetchAddressList(false) // 不显示加载提示，因为页面已经在加载产品数据
        if (id) {
            fetchSkuList(false) // 不显示加载提示，因为页面已经在加载产品数据
        }
    }, [id])

    // 页面显示时刷新地址列表（从地址选择页面返回时）
    useDidShow(() => {
        fetchAddressList(false)
    })

    // 监听地址相关事件
    useEffect(() => {
        // 监听地址选择事件
        const handleAddressSelected = (address: AddressInfo) => {
            console.log('产品详情页：收到地址选择事件，地址:', address)
            setSelectedAddress(address)
        }

        // 监听地址添加事件
        const handleAddressAdded = () => {
            console.log('产品详情页：监听到地址添加事件')
            fetchAddressList(false)
        }

        // 监听地址编辑事件
        const handleAddressEdited = (updatedAddress: AddressInfo) => {
            console.log('产品详情页：监听到地址编辑事件')
            fetchAddressList(false)
            // 如果当前选中的地址被编辑了，更新选中状态
            if (selectedAddress && selectedAddress.id === updatedAddress.id) {
                setSelectedAddress(updatedAddress)
            }
        }

        // 监听地址删除事件
        const handleAddressDeleted = (deletedAddressId: string) => {
            console.log('产品详情页：监听到地址删除事件，删除地址ID:', deletedAddressId)
            fetchAddressList(false)
            // 如果当前选中的地址被删除了，清空选择
            if (selectedAddress && selectedAddress.id?.toString() === deletedAddressId) {
                setSelectedAddress(null)
            }
        }

        // 添加事件监听
        Taro.eventCenter.on('addressSelected', handleAddressSelected)
        Taro.eventCenter.on('addressAdded', handleAddressAdded)
        Taro.eventCenter.on('addressEdited', handleAddressEdited)
        Taro.eventCenter.on('addressDeleted', handleAddressDeleted)

        return () => {
            // 清理事件监听
            Taro.eventCenter.off('addressSelected', handleAddressSelected)
            Taro.eventCenter.off('addressAdded', handleAddressAdded)
            Taro.eventCenter.off('addressEdited', handleAddressEdited)
            Taro.eventCenter.off('addressDeleted', handleAddressDeleted)
        }
    }, [selectedAddress])

    // 将 API 返回的数据转换为组件所需格式
    function transformApiData(apiData: QuestionnaireResultDetail): ProductData {
        return {
            id: apiData.id,
            name: apiData.name,
            subtitle: apiData.subtitle,
            // 价格信息：暂时使用默认值，后续可根据实际需求从其他接口获取
            price: 598,
            originalPrice: 5.99,
            trialPrice: 0.01,
            image: apiData.image,
            description: apiData.description.split('\n')[0] || apiData.description, // 使用第一行作为简短描述
            notes: apiData.notes,
            detailDescription: apiData.description,
            personality: apiData.personality,
            features: apiData.features,
            review: apiData.review
        }
    }

    useEffect(() => {
        async function fetchProductData() {
            if (!id) {
                Taro.showToast({
                    title: '产品ID无效',
                    icon: 'none'
                })
                setTimeout(() => {
                    Taro.navigateBack()
                }, 1500)
                return
            }

            try {
                setLoading(true)
                const result = await getQuestionnaireResultDetail(id, true)

                if (result) {
                    const productData = transformApiData(result)
                    setProduct(productData)
                } else {
                    throw new Error('未获取到产品数据')
                }
            } catch (error) {
                console.error('获取产品详情失败:', error)
                Taro.showToast({
                    title: '获取产品详情失败',
                    icon: 'none'
                })
                setTimeout(() => {
                    Taro.navigateBack()
                }, 1500)
            } finally {
                setLoading(false)
            }
        }

        fetchProductData()
    }, [id])
    // 处理支付
    const handlePayment = async (orderId: string, orderType: '0' | '1' | '2') => {
        if (!orderId) return

        try {
            // 获取微信支付参数
            const wxPayParams = await getWechatPayParams(orderId, true)

            if (!wxPayParams) {
                throw new Error('获取支付参数失败')
            }

            // 调起微信支付
            const res = await Taro.requestPayment({
                timeStamp: wxPayParams.timeStamp,
                nonceStr: wxPayParams.nonceStr,
                package: wxPayParams.package,
                paySign: wxPayParams.paySign,
                signType: wxPayParams.signType as 'RSA' | 'MD5'
            })

            if (res.errMsg === 'requestPayment:ok') {
                Taro.showToast({ title: '支付成功', icon: 'success' })
                setTimeout(() => {
                    Taro.navigateTo({
                        url: orderType === '1' ? `/packageB/order-detail/index?orderId=${orderId}` : `/packageA/onsite-trial/index?orderId=${orderId}`
                    })
                }, 1000)
            }
        } catch (error: any) {
            console.error('支付失败:', error)

            // 处理用户取消支付
            if (error.errMsg?.includes('cancel') || error.errMsg?.includes('requestPayment:fail cancel')) {
                Taro.showToast({ title: '已取消支付', icon: 'none' })
                setTimeout(() => {
                    if (orderType === '1') {
                        Taro.navigateTo({
                            url: `/packageB/order-detail/index?orderId=${orderId}`
                        })
                    }
                }, 100)
            } else {
                // 其他错误已在 getWechatPayParams 中处理，这里不再重复提示
                // Taro.showToast({ title: '支付失败', icon: 'none' })
            }
        }
    }
    // 现场试闻
    const handleTrial = async () => {
        try {
            const res = await orderCreate({
                productId: id,
                orderType: '0'
            })
            if (res) {
                handlePayment(res.id, '0')
            }
        } catch (error) {
            console.error('创建订单失败:', error)
            // 错误提示已在 orderCreate 函数内部处理
        }
    }

    // 整瓶购买
    const handlePurchase = () => {
        if (!product) return
        setShowPurchaseModal(true)
    }

    // 选择地址
    const handleSelectAddress = () => {
        if (addressList.length === 0) {
            // 如果没有地址，跳转到添加地址页面
            Taro.navigateTo({
                url: '/packageB/address/addAddress?from=productDetail'
            })
        } else {
            // 如果有地址，跳转到地址列表页面选择
            Taro.navigateTo({
                url: '/packageB/address/addressList?from=productDetail'
            })
        }
    }

    // 确认购买
    const handleConfirmPurchase = async (data: {
        quantity: number
        volumeId: string
        totalPrice: number
        note?: string
    }) => {
        // 检查是否有选中的地址
        if (!selectedAddress || !selectedAddress.id) {
            Taro.showToast({
                title: '请先选择收货地址',
                icon: 'none'
            })
            return
        }

        console.log('购买信息：', data)

        try {
            // 根据选择的容量ID找到对应的SKU
            const selectedSku = skuList.find(sku => sku.skuId.toString() === data.volumeId)
            // 待修改：productId 和 skuId 需要从后端获取
            const res = await orderCreate({
                addressId: selectedAddress.id.toString(),
                productId: '2',
                skuId: '3',
                quantity: data.quantity.toString(),
                remark: data.note,
                odeSkuConfigDtoList: selectedSku ? [{ id: selectedSku.skuId, skuType: selectedSku.skuName }] : [],
                orderType: '1'
            })

            if (res) {
                handlePayment(res.id, '1')
            }
        } catch (error) {
            console.error('创建订单失败:', error)
            // 错误提示已在 orderCreate 函数内部处理
        }
    }

    if (loading || !product) {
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
                            <>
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
                                {/* 整瓶购买按钮 */}
                                <Button
                                    onClick={handlePurchase}
                                >
                                    <Text className="text-white font-medium">整瓶购买</Text>
                                </Button>
                            </>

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
                    shippingAddress={selectedAddress ? {
                        id: selectedAddress.id?.toString() || '',
                        province: selectedAddress.province,
                        city: selectedAddress.city,
                        district: selectedAddress.district,
                        addressTag: selectedAddress.isDefault === "1" ? "默认" : undefined
                    } : undefined}
                    volumeOptions={volumeOptions.length > 0 ? volumeOptions : undefined}
                    onConfirm={handleConfirmPurchase}
                    onSelectAddress={handleSelectAddress}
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