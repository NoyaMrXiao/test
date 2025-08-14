import { View, Text, Image, ScrollView, Swiper, SwiperItem } from "@tarojs/components"
import { AppContainer } from "@/components/layout"
import { useEffect, useMemo, useState } from "react"
import Taro, { useRouter } from "@tarojs/taro"
import { Button } from "@/components"
import { usePageData } from "@/usehooks"
import { routes } from "@/data/route"
import { PriceConfigInfo, RequestMethod, RecipeDetail } from "@/types"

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

    // 过滤出瓶装规格的价格配置
    const bottleSizes = useMemo(() => {
        if (!productPrice) return []
        return productPrice.filter(size =>
            size.type === 'CUSTOM_BOTTLE_30ML' ||
            size.type === 'CUSTOM_BOTTLE_50ML' ||
            size.type === 'CUSTOM_BOTTLE_100ML'
        ).sort((a, b) => {
            // 按容量大小排序：30ml -> 50ml -> 100ml
            const sizeOrder = { 'CUSTOM_BOTTLE_30ML': 1, 'CUSTOM_BOTTLE_50ML': 2, 'CUSTOM_BOTTLE_100ML': 3 }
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

    // 获取规格显示名称
    const getSizeDisplayName = (type: string) => {
        const sizeMap = {
            'CUSTOM_BOTTLE_30ML': '30ml',
            'CUSTOM_BOTTLE_50ML': '50ml',
            'CUSTOM_BOTTLE_100ML': '100ml'
        }
        return sizeMap[type] || type
    }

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
        if (!selectedSizeInfo) return ['https://odefonts.oss-cn-shanghai.aliyuncs.com/static/perfume-bottle.jpg']

        // 优先使用API返回的规格图片列表
        return (selectedSizeInfo.imageUrls && selectedSizeInfo.imageUrls.length > 0)
            ? selectedSizeInfo.imageUrls
            : ['https://odefonts.oss-cn-shanghai.aliyuncs.com/static/perfume-bottle.jpg']
    }

    // 跳转到确认订单页面
    const goToConfirmOrder = () => {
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

        // 将订单信息传递到确认订单页面
        const orderInfo = {
            recipeId: perfumeData?.id,
            perfumeName: perfumeData?.name,
            price: price,
            imageUrl: getSelectedSizeImages()[0],
            description: `购买${perfumeData?.name} ${getSizeDisplayName(selectedSizeInfo.type)}规格`,
            quantity: quantity,
            volume: getSizeDisplayName(selectedSizeInfo.type),
            sizeId: selectedSizeInfo.id,
            sizeType: selectedSizeInfo.type
        }

        // 将订单信息存储到本地，供确认订单页面使用
        Taro.setStorageSync('currentOrderInfo', orderInfo)

        // 跳转到确认订单页面
        Taro.navigateTo({
            url: '/packageB/buyPerfume/confimeOrder'
        })
    }

    // 增加数量
    const increaseQuantity = () => {
        if (quantity < 10) {
            setQuantity(prev => prev + 1)
        } else {
            Taro.showToast({
                title: '最多可购买10件',
                icon: 'none',
            })
        }
    }

    // 减少数量
    const decreaseQuantity = () => {
        if (quantity > 1) {
            setQuantity(prev => prev - 1)
        }
    }

    return (
        <AppContainer
            navigationConfig={{
                title: '购买香水',
                showBack: true,
            }}
            showNavigation={true}
            showTabBar={false}
            backgroundColor="#fafafa"
        >
            <View className="px-3 py-3">

                {/* 商品图片 */}
                <View className="bg-white rounded-2xl shadow-sm overflow-hidden mb-3">
                    <View className="relative">
                        <Swiper
                            className="w-full h-72"
                            indicatorDots={true}
                            indicatorColor="rgba(255, 255, 255, 0.3)"
                            indicatorActiveColor="rgba(255, 255, 255, 0.8)"
                            autoplay={false}
                            circular={true}
                        >
                            {getSelectedSizeImages().map((imageUrl, index) => (
                                <SwiperItem key={index}>
                                    <View className="relative w-full h-72">
                                        <Image
                                            src={imageUrl}
                                            className="w-full h-72 object-cover"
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
                <View className="bg-white rounded-2xl shadow-sm p-4 mb-3">
                    <View className="mb-3">
                        <Text className="text-xl block font-bold text-gray-900 mb-1">{perfumeData?.name}</Text>
                        <Text className="text-gray-500 text-sm leading-tight">{perfumeData?.nameEn}</Text>
                    </View>

                    <View className="flex flex-row gap-2">
                        <View className="px-2.5 py-1.5 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200/50">
                            <Text className="text-blue-700 text-xs font-semibold">{perfumeData?.type}</Text>
                        </View>
                        <View className="px-2.5 py-1.5 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg border border-purple-200/50">
                            <Text className="text-purple-700 text-xs font-semibold">{perfumeData?.lastingTime}</Text>
                        </View>
                    </View>
                </View>

                {/* 规格选择 */}
                <View className="bg-white rounded-2xl shadow-sm p-4 mb-3">
                    <View className="flex items-center justify-between mb-3">
                        <Text className="text-base font-semibold text-gray-900">选择规格</Text>
                        <Text className="text-xs text-gray-500">推荐50ml</Text>
                    </View>
                    {priceError ? (
                        <View className="flex items-center justify-center py-6">
                            <Text className="text-gray-500 text-sm">价格信息加载失败</Text>
                        </View>
                    ) : !productPrice ? (
                        <View className="flex items-center justify-center py-6">
                            <View className="flex items-center gap-2">
                                <View className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></View>
                                <Text className="text-gray-500 text-sm">加载中...</Text>
                            </View>
                        </View>
                    ) : bottleSizes.length === 0 ? (
                        <View className="flex items-center justify-center py-6">
                            <Text className="text-gray-500 text-sm">暂无可用规格</Text>
                        </View>
                    ) : (
                        <View className="grid grid-cols-3 gap-3">
                            {bottleSizes?.map(size => {
                                const isSelected = selectedSize === size.id
                                const isRecommended = size.type === 'CUSTOM_BOTTLE_50ML'
                                return (
                                    <View
                                        key={size.id}
                                        className={`relative p-4 border-2 rounded-xl transition-all duration-300 ${isSelected
                                            ? 'border-red-500 bg-gradient-to-br from-red-50 to-red-100 shadow-lg scale-105'
                                            : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                                            }`}
                                        onClick={() => setSelectedSize(size.id)}
                                    >
                                        {isRecommended && !isSelected && (
                                            <View className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                                                <Text className="text-white text-xs font-bold">荐</Text>
                                            </View>
                                        )}
                                        {isSelected && (
                                            <View className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                                                <Text className="text-white text-xs">✓</Text>
                                            </View>
                                        )}
                                        <Text className={`font-bold text-center text-base mb-2 ${isSelected ? 'text-red-700' : 'text-gray-900'
                                            }`}>
                                            {getSizeDisplayName(size.type)}
                                        </Text>
                                        <Text className={`text-center text-sm font-semibold ${isSelected ? 'text-red-600' : 'text-gray-600'
                                            }`}>
                                            ¥{formatPrice(size.amount)}
                                        </Text>
                                    </View>
                                )
                            })}
                        </View>
                    )}
                </View>

                {/* 数量选择 */}
                <View className="bg-white flex items-center justify-between rounded-2xl shadow-sm p-3 mb-3">
                    <View className="flex items-center justify-between mb-3">
                        <Text className="text-base font-semibold text-gray-900">选择数量</Text>
                    </View>
                    <View className="flex items-center justify-center">
                        <View className="flex items-center bg-gray-50 rounded-full overflow-hidden border border-gray-200">
                            <View
                                className={`w-8 h-8 flex items-center justify-center transition-all duration-200 ${quantity > 1
                                    ? 'bg-white text-gray-700 hover:bg-red-50 hover:text-red-600 active:bg-red-100'
                                    : 'bg-gray-100 text-gray-400'
                                    }`}
                                onClick={quantity > 1 ? decreaseQuantity : undefined}
                            >
                                <Text className="text-sm font-medium">−</Text>
                            </View>
                            <View className="w-10 h-8 flex items-center justify-center bg-white border-l border-r border-gray-200">
                                <Text className="text-sm font-bold text-gray-900">{quantity}</Text>
                            </View>
                            <View
                                className={`w-8 h-8 flex items-center justify-center transition-all duration-200 ${quantity < 10
                                    ? 'bg-white text-gray-700 hover:bg-red-50 hover:text-red-600 active:bg-red-100'
                                    : 'bg-gray-100 text-gray-400'
                                    }`}
                                onClick={quantity < 10 ? increaseQuantity : undefined}
                            >
                                <Text className="text-sm font-medium">+</Text>
                            </View>
                        </View>
                    </View>
                </View>
            </View>

            {/* 底部购买按钮 */}
            <View className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-xl">
                <View className="flex items-center justify-between">
                    <View className="flex flex-col">
                        <View className="flex items-center gap-2">
                            <Text className="text-2xl font-bold text-red-600">¥{formatPrice(price)}</Text>
                            {selectedSizeInfo && (
                                <View className="px-2 py-1 bg-red-50 rounded-full">
                                    <Text className="text-red-600 text-xs font-medium">
                                        {getSizeDisplayName(selectedSizeInfo.type)} × {quantity}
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
                            size="lg"
                            className={`h-12 rounded-full font-semibold text-base shadow-lg ${!selectedSize
                                ? 'bg-gray-300 text-gray-500'
                                : 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white'
                                }`}
                            onClick={goToConfirmOrder}
                            disabled={!selectedSize}
                        >
                            <Text>确认订单</Text>
                        </Button>
                        {!selectedSize ? (
                            <Text className="text-xs text-gray-400 mt-1">请选择规格</Text>
                        ) : null}
                    </View>
                </View>
            </View>
        </AppContainer>
    )
}