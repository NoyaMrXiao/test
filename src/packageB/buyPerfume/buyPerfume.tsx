import { View, Text, Image, ScrollView, Swiper, SwiperItem, Input } from "@tarojs/components"
import { AppContainer } from "@/components/layout"
import { useEffect, useMemo, useState } from "react"
import Taro, { useRouter } from "@tarojs/taro"
import { Button } from "@/components"
import { usePageData } from "@/usehooks"
import { routes } from "@/data/route"
import { PriceConfigInfo, RequestMethod, RecipeDetail } from "@/types"
import { trackEvent } from "@/actions/api"
import { TabContain } from "@/components/layout"

export default function BuyPerfume() {

    const router = useRouter()
    const recipeId = router.params?.recipeId

    // 获取价格配置
    const { data: productPrice, error: priceError } = usePageData<PriceConfigInfo[]>({
        url: routes.launched.getPerfumeSize.path,
        method: routes.launched.getPerfumeSize.method as RequestMethod,
        pageName: 'ProductPrice'
    })

    // 获取香水详情
    const { data: perfumeData, error: perfumeError } = usePageData<RecipeDetail>({
        url: routes.launched.recipesDetail.path.replace(':id', recipeId || ''),
        method: routes.launched.recipesDetail.method as RequestMethod,
        pageName: 'PerfumeDetail'
    })

    const [selectedSize, setSelectedSize] = useState<string>('')
    const [quantity, setQuantity] = useState<number>(1)
    const [blessing, setBlessing] = useState<string>('')
    const [showFormulaModal, setShowFormulaModal] = useState(false)

    // 过滤出瓶装规格的价格配置
    const bottleSizes = useMemo(() => {
        if (!productPrice) return []
        return productPrice.filter(size =>
            size.type === 'CUSTOM_BOTTLE_30ML' ||
            size.type === 'CUSTOM_BOTTLE_50ML'
        ).sort((a, b) => {
            // 按容量大小排序：30ml -> 50ml
            const sizeOrder = { 'CUSTOM_BOTTLE_30ML': 1, 'CUSTOM_BOTTLE_50ML': 2 }
            return sizeOrder[a.type] - sizeOrder[b.type]
        })
    }, [productPrice])

    // 获取当前选中的规格信息
    const selectedSizeInfo = useMemo(() => {
        return bottleSizes.find(size => size.id === selectedSize)
    }, [selectedSize, bottleSizes])

    // 计算价格 - 基于API价格数据
    const price = useMemo(() => {
        if (selectedSizeInfo) {
            return selectedSizeInfo.amount * quantity
        }
        return 0
    }, [selectedSizeInfo, quantity])



    // 格式化价格显示
    const formatPrice = (price: number) => {
        return price.toString().includes('.') ? price.toFixed(2) : price.toString()
    }

    // 当价格数据加载完成后，设置默认规格
    useEffect(() => {
        if (bottleSizes.length > 0 && !selectedSize) {
            // 默认选择50ml规格，如果没有则选择第一个
            const defaultSize = bottleSizes.find(size => size.type === 'CUSTOM_BOTTLE_50ML') || bottleSizes[0]
            setSelectedSize(defaultSize.id)
        }
    }, [bottleSizes, selectedSize])

    // 获取当前选中规格的图片列表
    const getSelectedSizeImages = () => {
        if (!selectedSizeInfo) return ['https://odefonts.oss-cn-shanghai.aliyuncs.com/static/%E5%9B%BE%E7%89%87%20%281%29/S7.png']

        // 优先使用API返回的规格图片列表
        return (selectedSizeInfo.imageUrls && selectedSizeInfo.imageUrls.length > 0)
            ? selectedSizeInfo.imageUrls
            : ['https://odefonts.oss-cn-shanghai.aliyuncs.com/static/%E5%9B%BE%E7%89%87%20%281%29/S7.png']
    }

    // 处理规格选择
    const handleSizeSelect = (sizeId: string) => {
        setSelectedSize(sizeId)
    }

    // 处理数量变化
    const increaseQuantity = () => {
        if (quantity < 50) {
            setQuantity(prev => prev + 1)
        }
    }

    const decreaseQuantity = () => {
        if (quantity > 1) {
            setQuantity(prev => prev - 1)
        }
    }

    // 处理立即购买点击
    const handleBuyNow = () => {
        if (!selectedSize) {
            Taro.showToast({
                title: '请选择规格',
                icon: 'none',
            })
            return
        }

        if (!selectedSizeInfo) {
            Taro.showToast({
                title: '规格信息异常',
                icon: 'none',
            })
            return
        }

        trackEvent('点击立即购买', {
            pagePath: '/packageB/buyPerfume/buyPerfume',
            eventProperties: {
                recipeId: perfumeData?.id,
                perfumeName: perfumeData?.name,
            }
        })
        // 生成订单信息
        const orderInfo = {
            recipeId: perfumeData?.id,
            perfumeName: perfumeData?.name,
            price: selectedSizeInfo.amount * quantity / 100,
            imageUrl: getSelectedSizeImages()[0],
            description: `购买${perfumeData?.name} ${selectedSizeInfo.name}规格`,
            quantity: quantity,
            volume: selectedSizeInfo.name,
            sizeId: selectedSize,
            sizeType: selectedSize,
            blessing: blessing
        }

        // 将订单信息编码为URL参数
        const orderParams = encodeURIComponent(JSON.stringify(orderInfo))

        // 跳转到支付页面，通过URL参数传递订单信息
        Taro.navigateTo({
            url: `/packageB/buyPerfume/confimeOrder?orderInfo=${orderParams}`
        })
    }

    // 打开香调信息弹窗
    const openFormulaModal = () => {
        setShowFormulaModal(true)
    }

    // 关闭香调信息弹窗
    const closeFormulaModal = () => {
        setShowFormulaModal(false)
    }

    return (
        <AppContainer
            navigationConfig={{
                title: '购买香水',
                showBack: true,
            }}
            showNavigation={true}
            showTabBar={false}
        // backgroundColor="#fafafa"
        >
            <ScrollView className="py-2 pb-28">

                {/* 商品图片 */}
                <View className="bg-bg-secondary mb-2">
                    <View className="relative">
                        <Swiper
                            className="w-full"
                            style={{ height: '100vw' }}
                            indicatorDots={true}
                            indicatorColor="rgba(255, 255, 255, 0.3)"
                            indicatorActiveColor="rgba(255, 255, 255, 0.8)"
                            autoplay={false}
                            circular={true}
                        >
                            {getSelectedSizeImages().map((imageUrl, index) => (
                                <SwiperItem key={index}>
                                    <View className="relative w-full h-full">
                                        <Image
                                            src={imageUrl}
                                            className="w-full h-full"
                                            mode="aspectFill"
                                            lazyLoad={true}
                                        />
                                        <View className="absolute top-3 right-3 bg-black/20 backdrop-blur-sm rounded-full px-2 py-1">
                                            <Text className="text-white text-xs font-medium">
                                                {index + 1}/{getSelectedSizeImages().length}
                                            </Text>
                                        </View>
                                    </View>
                                </SwiperItem>
                            ))}
                        </Swiper>
                    </View>
                </View>

                {/* 商品信息 */}
                <View className="bg-bg-secondary p-3 mb-2 mx-3 rounded-lg">
                    <View className="mb-2">
                        <Text className="text-lg block font-bold text-gray-900 mb-1">{perfumeData?.name}</Text>
                        <Text className="text-gray-500 text-xs leading-tight">{perfumeData?.nameEn}</Text>
                    </View>

                    {/* 香调信息查看按钮 */}
                    <View className="flex items-center justify-between">
                        <View className="flex items-center gap-2">
                            <Text className="text-sm text-gray-600">香调类型</Text>
                            <Text className="text-sm font-medium text-gray-800">{perfumeData?.formula?.type || '未知香调'}</Text>
                        </View>
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={openFormulaModal}
                            className="px-3 py-1.5 bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200 rounded-md"
                        >
                            查看详情
                        </Button>
                    </View>
                </View>

                {/* 规格选择 */}
                <View className="bg-bg-secondary p-3 mb-2 mx-3 rounded-lg">
                    {priceError ? (
                        <View className="flex items-center justify-center py-4">
                            <Text className="text-gray-500 text-sm">价格信息加载失败</Text>
                        </View>
                    ) : !productPrice ? (
                        <View className="flex items-center justify-center py-4">
                            <View className="flex items-center gap-2">
                                <View className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></View>
                                <Text className="text-gray-500 text-sm">加载中...</Text>
                            </View>
                        </View>
                    ) : bottleSizes.length === 0 ? (
                        <View className="flex items-center justify-center py-4">
                            <Text className="text-gray-500 text-sm">暂无可用规格</Text>
                        </View>
                    ) : (
                        <View>
                            <Text className="text-sm font-semibold text-gray-900 mb-2">选择规格</Text>
                            <View className="flex flex-wrap gap-2">
                                {bottleSizes.map(size => {
                                    const isSelected = selectedSize === size.id
                                    return (
                                        <View
                                            key={size.id}
                                            className={`px-3 py-1.5 transition-all duration-200 rounded-md ${isSelected
                                                ? 'bg-gray-100 border border-gray-300'
                                                : 'bg-gray-50 border border-gray-200 active:bg-gray-100'
                                                }`}
                                            onClick={() => handleSizeSelect(size.id)}
                                        >
                                            <View className="flex items-center gap-2">
                                                <Text className={`font-semibold text-xs ${isSelected ? 'text-gray-800' : 'text-gray-900'}`}>
                                                    {size.name}
                                                </Text>
                                                <Text className={`text-xs ${isSelected ? 'text-gray-700' : 'text-gray-500'}`}>
                                                    ¥{formatPrice(size.amount / 100)}
                                                </Text>
                                                {size.type === 'CUSTOM_BOTTLE_50ML' && (
                                                    <View className="px-1.5 py-0.5 bg-gray-100 border border-gray-200 rounded-md">
                                                        <Text className="text-gray-600 text-xs font-semibold">推荐</Text>
                                                    </View>
                                                )}
                                            </View>
                                        </View>
                                    )
                                })}
                            </View>
                        </View>
                    )}
                </View>

                {/* 数量选择 */}
                <View className="bg-bg-secondary p-3 mb-2 mx-3 rounded-lg">
                    <View className="flex items-center justify-between">
                        <Text className="text-sm font-semibold text-gray-900">数量</Text>
                        <View className="flex items-center justify-center">
                            <View className="flex items-center bg-gray-50 overflow-hidden border border-gray-200 rounded-md">
                                <View
                                    className={`w-7 h-7 flex items-center justify-center transition-colors ${quantity > 1
                                        ? 'bg-white text-gray-700 active:bg-gray-100'
                                        : 'bg-gray-100 text-gray-400'
                                        }`}
                                    onClick={decreaseQuantity}
                                >
                                    <Text className="text-base font-bold">−</Text>
                                </View>
                                <View className="w-10 h-7 flex items-center justify-center bg-white border-l border-r border-gray-200">
                                    <Text className="text-base font-bold text-gray-900">{quantity}</Text>
                                </View>
                                <View
                                    className={`w-7 h-7 flex items-center justify-center transition-colors ${quantity < 50
                                        ? 'bg-white text-gray-700 active:bg-gray-100'
                                        : 'bg-gray-100 text-gray-400'
                                        }`}
                                    onClick={increaseQuantity}
                                >
                                    <Text className="text-base font-bold">+</Text>
                                </View>
                            </View>
                        </View>
                    </View>
                </View>

                {/* 祝福语输入 */}
                <View className="bg-bg-secondary p-3 mb-2 mx-3 rounded-lg">
                    <View className="flex items-center justify-between mb-2">
                        <Text className="text-sm font-semibold text-gray-900">@祝福语</Text>
                        <Text className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-md">请填写留言</Text>
                    </View>
                    <Input
                        className="w-full text-sm px-3 py-2 border border-gray-200 bg-white focus:border-gray-400 transition-colors rounded-md"
                        placeholder="请输入祝福语（可选）"
                        value={blessing}
                        onInput={(e) => setBlessing(e.detail.value)}
                        maxlength={50}
                    />
                </View>

            </ScrollView>

            {/* 底部购买按钮 */}
            <View className="fixed z-50 bottom-0 left-0 right-0 pt-3 px-3 bg-bg-secondary border-t border-gray-200 rounded-t-2xl">
                <TabContain>
                    <View className="flex items-center justify-between">
                        <View className="flex flex-col">
                            <View className="flex items-center gap-2">
                                <Text className="text-xl font-bold text-gray-900">¥{formatPrice(price / 100)}</Text>
                                {selectedSizeInfo && (
                                    <View className="px-2 py-1 bg-gray-100 border border-gray-200 rounded-md">
                                        <Text className="text-gray-700 text-xs font-semibold">
                                            {selectedSizeInfo.name} × {quantity}
                                        </Text>
                                    </View>
                                )}
                            </View>
                            <Text className="text-xs text-gray-500 mt-1">
                                {selectedSizeInfo ? '含运费' : '请选择规格'}
                            </Text>
                        </View>
                        <View className="flex flex-col items-end">
                            <Button
                                variant="primary"
                                size="md"
                                onClick={handleBuyNow}
                                disabled={!selectedSize}
                                className="bg-gray-800 hover:bg-gray-700 active:bg-gray-900 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 rounded-full"
                            >
                                <Text>立即购买</Text>
                            </Button>
                            {!selectedSize ? (
                                <Text className="text-xs text-gray-400 mt-1">请选择规格</Text>
                            ) : null}
                        </View>
                    </View>
                </TabContain>
            </View>

            {/* 香调信息弹窗 */}
            {showFormulaModal && (
                <View className="fixed inset-0 z-50 flex items-end">
                    {/* 背景遮罩 */}
                    <View
                        className="absolute inset-0 bg-black/50"
                        onClick={closeFormulaModal}
                    />

                    {/* 弹窗内容 */}
                    <View className="relative w-full bg-white rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto">
                        {/* 弹窗头部 */}
                        <View className="flex items-center justify-between mb-6">
                            <Text className="text-xl font-bold text-gray-900">香调配方详情</Text>
                            <View
                                className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full cursor-pointer"
                                onClick={closeFormulaModal}
                            >
                                <Text className="text-gray-500 text-lg">×</Text>
                            </View>
                        </View>

                        {/* 配方基本信息 */}
                        <View className="mb-6">
                            <Text className="text-lg block font-semibold text-gray-900 mb-2">{perfumeData?.name}</Text>
                            <Text className="text-sm block text-gray-600 mb-3">{perfumeData?.nameEn}</Text>
                            <Text className="text-sm text-gray-700 leading-relaxed">{perfumeData?.personalityDescription || '暂无描述'}</Text>
                        </View>

                        {/* 香调层次 */}
                        <View className="space-y-4">
                            {/* 前调 */}
                            <View className="bg-gray-50 p-4 rounded-xl">
                                <View className="flex items-center gap-2 mb-2">
                                    <View className="w-3 h-3 bg-gray-400 rounded-full"></View>
                                    <Text className="text-sm font-semibold text-gray-800">前调</Text>
                                </View>
                                <Text className="text-sm font-medium text-gray-700 mb-1">
                                    {perfumeData?.formula?.topNotes || '暂无信息'}
                                </Text>
                                <Text className="text-xs text-gray-600 leading-relaxed">
                                    {perfumeData?.formula?.topNotesDescription || '前调是香水的第一印象，通常持续15-30分钟'}
                                </Text>
                            </View>

                            {/* 中调 */}
                            <View className="bg-gray-50 p-4 rounded-xl">
                                <View className="flex items-center gap-2 mb-2">
                                    <View className="w-3 h-3 bg-gray-400 rounded-full"></View>
                                    <Text className="text-sm font-semibold text-gray-800">中调</Text>
                                </View>
                                <Text className="text-sm font-medium text-gray-700 mb-1">
                                    {perfumeData?.formula?.middleNotes || '暂无信息'}
                                </Text>
                                <Text className="text-xs text-gray-600 leading-relaxed">
                                    {perfumeData?.formula?.middleNotesDescription || '中调是香水的核心，通常持续2-4小时'}
                                </Text>
                            </View>

                            {/* 后调 */}
                            <View className="bg-gray-50 p-4 rounded-xl">
                                <View className="flex items-center gap-2 mb-2">
                                    <View className="w-3 h-3 bg-gray-400 rounded-full"></View>
                                    <Text className="text-sm font-semibold text-gray-800">后调</Text>
                                </View>
                                <Text className="text-sm font-medium text-gray-700 mb-1">
                                    {perfumeData?.formula?.baseNotes || '暂无信息'}
                                </Text>
                                <Text className="text-xs text-gray-600 leading-relaxed">
                                    {perfumeData?.formula?.baseNotesDescription || '后调是香水的余韵，通常持续4-8小时'}
                                </Text>
                            </View>
                        </View>

                        {/* 香调特征 */}
                        {perfumeData?.formula?.type && (
                            <View className="mt-6 p-4 bg-gray-50 rounded-xl">
                                <Text className="text-sm font-semibold text-gray-800 mb-2">香调特征</Text>
                                <Text className="text-sm text-gray-700 leading-relaxed">
                                    {perfumeData.formula.type}
                                </Text>
                            </View>
                        )}

                        {/* 持久度信息 */}
                        {perfumeData?.lastingTime && (
                            <View className="mt-4 p-4 bg-gray-50 rounded-xl">
                                <Text className="text-sm font-semibold text-gray-800 mb-2">持久度</Text>
                                <Text className="text-sm text-gray-700 leading-relaxed">
                                    {perfumeData.lastingTime}
                                </Text>
                            </View>
                        )}
                    </View>
                </View>
            )}
        </AppContainer>
    )
}