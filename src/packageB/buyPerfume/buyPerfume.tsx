import { View, Text, Image, ScrollView, Swiper, SwiperItem } from "@tarojs/components"
import { AppContainer } from "@/components/layout"
import { useEffect, useMemo, useState } from "react"
import Taro, { useRouter } from "@tarojs/taro"
import { Button, DropdownModal } from "@/components"
import { usePageData } from "@/usehooks"
import { routes } from "@/data/route"
import { PriceConfigInfo, RequestMethod, RecipeDetail } from "@/types"
import { DropdownModalOption } from "@/components/ui/DropdownModal"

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
    const [showSizeModal, setShowSizeModal] = useState<boolean>(false)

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

    // 构建下拉框选项
    const dropdownOptions: DropdownModalOption[] = useMemo(() => {
        return bottleSizes.map(size => ({
            id: size.id,
            label: size.name,
            price: size.amount,
            recommended: size.type === 'CUSTOM_BOTTLE_50ML'
        }))
    }, [bottleSizes])

    // 处理规格选择
    const handleSizeSelect = (option: DropdownModalOption) => {
        setSelectedSize(option.id)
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

        // 打开选择弹窗
        setShowSizeModal(true)
    }

    // 处理弹窗中的选择
    const handleModalNextStep = (option: DropdownModalOption, modalQuantity?: number, modalBlessing?: string) => {
        console.log('option', option)
        // 更新选中的规格
        setSelectedSize(option.id)
        
        // 更新数量（如果弹窗中有数量选择）
        if (modalQuantity) {
            setQuantity(modalQuantity)
        }
        
        // 关闭弹窗
        setShowSizeModal(false)
        
        // 生成订单信息
        const orderInfo = {
            recipeId: perfumeData?.id,
            perfumeName: perfumeData?.name,
            price: option.price || 0,
            imageUrl: getSelectedSizeImages()[0],
            description: `购买${perfumeData?.name} ${option.label}规格`,
            quantity: modalQuantity || quantity,
            volume: option.label,
            sizeId: option.id,
            sizeType: option.id,
            blessing: modalBlessing || ''
        }

        // 将订单信息存储到本地
        Taro.setStorageSync('currentOrderInfo', orderInfo)

        // 跳转到支付页面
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
            // backgroundColor="#fafafa"
        >
            <View className="py-3">

                {/* 商品图片 */}
                <View className="bg-white mb-3">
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
                <View className="bg-white rounded-2xl shadow-md p-4 mb-3 mx-3">
                    <View className="mb-3">
                        <Text className="text-xl block font-bold text-gray-900 mb-1">{perfumeData?.name}</Text>
                        <Text className="text-gray-500 text-sm leading-tight">{perfumeData?.nameEn}</Text>
                    </View>

                    <View className="flex flex-row gap-2">
                        <View className="px-3 py-1.5 bg-blue-50 rounded-lg border border-blue-200">
                            <Text className="text-blue-700 text-xs font-semibold">{perfumeData?.type}</Text>
                        </View>
                        <View className="px-3 py-1.5 bg-purple-50 rounded-lg border border-purple-200">
                            <Text className="text-purple-700 text-xs font-semibold">{perfumeData?.lastingTime}</Text>
                        </View>
                    </View>
                </View>

                {/* 规格选择 */}
                <View className="bg-white rounded-2xl shadow-md p-4 mb-3 mx-3">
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
                        <View className="relative">
                            <View 
                                className="flex items-center justify-between p-4 border border-gray-200 rounded-xl bg-white active:bg-gray-50"
                                onClick={() => setShowSizeModal(true)}
                            >
                                <View className="flex items-center gap-3">
                                    {selectedSizeInfo ? (
                                        <>
                                            <Text className="text-base font-semibold text-gray-900">
                                                {getSizeDisplayName(selectedSizeInfo.type)}
                                            </Text>
                                            <Text className="text-sm text-gray-500">
                                                ¥{formatPrice(selectedSizeInfo.amount)}
                                            </Text>
                                            {selectedSizeInfo.type === 'CUSTOM_BOTTLE_50ML' && (
                                                <View className="px-2 py-1 bg-blue-50 rounded-full border border-blue-200">
                                                    <Text className="text-blue-600 text-xs font-semibold">推荐</Text>
                                                </View>
                                            )}
                                        </>
                                    ) : (
                                        <Text className="text-gray-500 text-base">请选择规格</Text>
                                    )}
                                </View>
                                <View className="w-5 h-5 border-r-2 border-b-2 border-gray-400 transform -rotate-45"></View>
                            </View>
                        </View>
                    )}
                </View>
            </View>

            {/* 底部购买按钮 */}
            <View className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-lg">
                <View className="flex items-center justify-between">
                    <View className="flex flex-col">
                        <View className="flex items-center gap-2">
                            <Text className="text-2xl font-bold text-red-600">¥{formatPrice(price)}</Text>
                            {selectedSizeInfo && (
                                <View className="px-2 py-1 bg-red-50 rounded-full border border-red-200">
                                    <Text className="text-red-600 text-xs font-semibold">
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
                            className={`h-12 px-6 rounded-xl font-semibold text-base ${!selectedSize
                                ? 'bg-gray-300 text-gray-500'
                                : 'bg-red-500 hover:bg-red-600 text-white'
                                }`}
                            onClick={handleBuyNow}
                            disabled={!selectedSize}
                        >
                            <Text>立即购买</Text>
                        </Button>
                        {!selectedSize ? (
                            <Text className="text-xs text-gray-400 mt-1">请选择规格</Text>
                        ) : null}
                    </View>
                </View>
            </View>

            {/* 规格选择弹窗 */}
            <DropdownModal
                visible={showSizeModal}
                subtitle="请选择规格"
                options={dropdownOptions}
                selectedId={selectedSize}
                onSelect={handleModalNextStep}
                onClose={() => setShowSizeModal(false)}
                showQuantity={true}
                showBlessing={true}
                formatPrice={formatPrice}
                productImage={getSelectedSizeImages()[0]}
            />
        </AppContainer>
    )
}