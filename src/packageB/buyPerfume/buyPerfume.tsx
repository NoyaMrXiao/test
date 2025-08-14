import { View, Text, Image, ScrollView, Textarea, Swiper, SwiperItem } from "@tarojs/components"
import { AppContainer } from "@/components/layout"
import { useEffect, useMemo, useState } from "react"
import Taro, { useRouter } from "@tarojs/taro"
import { Button } from "@/components"
import { UserAddressInfo } from "@/types"
import AddressSelector from "@/components/buyPerfume/AddressSelector"
import { usePageData } from "@/usehooks"
import { routes } from "@/data/route"
import { PriceConfigInfo, RequestMethod, RecipeDetail, WechatPayParams } from "@/types"
import { request } from "@/actions/api"
import FixedNav from "@/components/ui/FixedNav"
import { IOrderResponse } from "@/packageA/formula-detail"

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

    // 获取用户地址列表
    const { data: addressList, error: addressError, refresh: addressRefresh } = usePageData<UserAddressInfo[]>({
        url: routes.launched.getAddressList.path,
        method: routes.launched.getAddressList.method as RequestMethod,
        pageName: 'UserAddresses'
    })

    const [selectedSize, setSelectedSize] = useState<string>('')
    const [quantity, setQuantity] = useState<number>(1)
    const [isOrder, setIsOrder] = useState(false)
    const [selectedAddress, setSelectedAddress] = useState<UserAddressInfo | null>(null)
    const [remark, setRemark] = useState<string>('') // 添加备注状态

    // 处理地址列表，设置默认地址
    useEffect(() => {
        if (addressList && addressList.length > 0) {
            // 优先选择默认地址
            const defaultAddress = addressList.find(addr => addr.isDefault)
            if (defaultAddress) {
                setSelectedAddress(defaultAddress)
            } else {
                // 如果没有默认地址，选择第一个地址
                setSelectedAddress(addressList[0])
            }
        }
    }, [addressList])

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


    useEffect(() => {
        // 监听地址选择事件
        const handleAddressSelected = (address: UserAddressInfo) => {
            setSelectedAddress(address)
        }

        // 监听地址添加事件
        const handleAddressAdded = () => {
            // 重新获取地址列表，选择新添加的地址
            addressRefresh()
        }

        // 监听地址编辑事件
        const handleAddressEdited = () => {
            // 重新获取地址列表，保持当前选中的地址
            addressRefresh()
        }

        // 添加事件监听
        Taro.eventCenter.on('addressSelected', handleAddressSelected)
        Taro.eventCenter.on('addressAdded', handleAddressAdded)
        Taro.eventCenter.on('addressEdited', handleAddressEdited)

        return () => {
            // 清理事件监听
            Taro.eventCenter.off('addressSelected', handleAddressSelected)
            Taro.eventCenter.off('addressAdded', handleAddressAdded)
            Taro.eventCenter.off('addressEdited', handleAddressEdited)
        }
    }, [addressList])


    const handlePayment = async (payData: WechatPayParams) => {
        const res = await Taro.requestPayment({
            timeStamp: payData.timeStamp.toString(),
            nonceStr: payData.nonceStr,
            package: payData.package,
            paySign: payData.paySign,
            signType: payData.signType as 'RSA' | 'MD5'
        });

        console.log('res', res)
        if (res.errMsg === 'requestPayment:ok') {
            Taro.showToast({
                title: '支付成功',
                icon: 'success'
            })
            Taro.navigateTo({
                url: '/packageB/buyPerfume/paySuccess?status=1'
            })
        } else {
            console.log('支付失败')
        }
    }
    // 支付并跳转
    const payAndNavigate = async (orderData: { cardId?: string; quantity: number; size: string }) => {
        setIsOrder(true) // 显示 loading 防止重复点击

        try {
            if (!perfumeData) {
                throw new Error('香水数据未加载')
            }

            if (!selectedSizeInfo) {
                throw new Error('请选择规格')
            }

            if (!selectedAddress) {
                throw new Error('请选择收货地址')
            }

            // 创建订单数据
            const orderPayload = {
                recipeId: perfumeData.id,
                perfumeName: perfumeData.name,
                price: price,
                imageUrl: getSelectedSizeImages()[0],
                description: `购买${perfumeData.name} ${getSizeDisplayName(selectedSizeInfo.type)}规格`,
                quantity: quantity,
                volume: getSizeDisplayName(selectedSizeInfo.type),
                giftWrap: false,
                addressId: selectedAddress.id,
                receiverName: selectedAddress.receiverName,
                receiverPhone: selectedAddress.receiverPhone,
                province: selectedAddress.province,
                city: selectedAddress.city,
                district: selectedAddress.district,
                detailAddress: selectedAddress.detailAddress,
                postalCode: selectedAddress.postalCode,
            }

            console.log('创建订单数据:', orderPayload)

            // TODO: 调用创建订单API
            const res = await request<IOrderResponse>({
                url: routes.launched.ordersPurchase.path,
                options: {
                    method: routes.launched.ordersPurchase.method as RequestMethod,
                    data: orderPayload
                }
            })
            if (!res) {
                throw new Error('创建订单失败')
            }

            const bodyData = {
                "orderId": res.orderNumber,
                "body": res.perfumeName,
                "totalFee": res.price! * 100,
                "openid": "oiZQE7UjAYhJBP4A_zBVbGkJ6Ie4",
                "attach": {
                    "userId": res.userId,
                    "orderType": "PURCHASE_PERFUME"
                },
                "product_id": res.recipeId
            }

            const wxPayParams = await request<WechatPayParams>({
                url: routes.launched.wepay.path,
                options: {
                    method: routes.launched.wepay.method as RequestMethod,
                    data: bodyData
                }
            })

            if (!wxPayParams) {
                throw new Error('获取微信支付参数失败')
            }
            console.log('创建订单结果:', res)

            handlePayment(wxPayParams)
        } catch (error) {
            console.error('订单创建失败:', error)
            Taro.showToast({
                title: '创建订单失败',
                icon: 'none',
            })
        } finally {
            setIsOrder(false) // 恢复按钮状态
        }
    }

    // 处理购买
    const handleBuy = () => {
        if (!selectedAddress) {
            Taro.showToast({
                title: '请选择收货地址',
                icon: 'none',
            })
            return
        }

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

        const order = {
            cardId: perfumeData?.id,
            quantity: quantity,
            size: selectedSizeInfo.id
        }

        payAndNavigate(order)
    }

    // 选择地址
    const selectAddress = () => {
        Taro.navigateTo({
            url: '/packageB/address/addressList?mode=select'
        })
    }

    // 管理地址
    const manageAddress = () => {
        Taro.navigateTo({
            url: '/packageB/address/addressList'
        })
    }

    // 添加地址
    const addAddress = () => {
        Taro.navigateTo({
            url: '/packageB/address/addAddress'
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
            showNavigation={false}
            showTabBar={false}
            backgroundColor="#fafafa"
        >
            <FixedNav />
            <ScrollView scrollY className="h-full pb-20">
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
                            {/* 规格标识 */}
                            {selectedSizeInfo && (
                                <View className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-sm">
                                    <Text className="text-gray-900 text-sm font-semibold">
                                        {getSizeDisplayName(selectedSizeInfo.type)}
                                    </Text>
                                </View>
                            )}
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

                    {/* 收货地址选择 */}
                    <View className="bg-white rounded-2xl shadow-sm p-3 mb-3">
                        <AddressSelector
                            selectedAddress={selectedAddress}
                            onSelect={selectAddress}
                            onManage={manageAddress}
                            onAdd={addAddress}
                        />
                    </View>

                    {/* 备注输入 */}
                    <View className="bg-white rounded-2xl shadow-sm p-4 mb-3">
                        <View className="flex items-center justify-between mb-3">
                            <Text className="text-base font-semibold text-gray-900">订单备注</Text>
                            <Text className="text-xs text-gray-500">选填</Text>
                        </View>
                        <View className="relative">
                            <Textarea
                                className="w-full p-4 border-2 border-gray-200 rounded-xl resize-none focus:border-red-500 focus:outline-none transition-all duration-200 text-gray-900 text-sm leading-relaxed"
                                placeholder="请输入备注信息，如：包装要求、配送时间等"
                                value={remark}
                                onInput={(e) => setRemark(e.detail.value)}
                                maxlength={200}
                                autoHeight
                            />
                            <View className="flex justify-between items-center mt-3">
                                <View className="flex items-center gap-2">
                                    <View className="w-2 h-2 bg-gray-300 rounded-full"></View>
                                    <Text className="text-xs text-gray-500">备注信息将显示在订单中</Text>
                                </View>
                                <View className="flex items-center gap-1">
                                    <Text className={`text-xs ${remark.length > 180 ? 'text-red-500' : 'text-gray-400'}`}>
                                        {remark.length}
                                    </Text>
                                    <Text className="text-xs text-gray-400">/200</Text>
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>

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
                            className={`w-32 h-12 rounded-full font-semibold text-base shadow-lg ${isOrder || !selectedSize || !selectedAddress
                                ? 'bg-gray-300 text-gray-500'
                                : 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white'
                                }`}
                            onClick={handleBuy}
                            disabled={isOrder || !selectedSize || !selectedAddress}
                        >
                            {isOrder ? (
                                <View className="flex items-center gap-2">
                                    <View className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></View>
                                    <Text>处理中...</Text>
                                </View>
                            ) : (
                                <Text>立即购买</Text>
                            )}
                        </Button>
                        {!selectedSize || !selectedAddress ? (
                            <Text className="text-xs text-gray-400 mt-1">请完善信息</Text>
                        ) : null}
                    </View>
                </View>
            </View>
        </AppContainer>
    )
}