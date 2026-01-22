import { View, Text, Image, ScrollView } from "@tarojs/components"
import { AppContainer } from "@/components/layout"
import { useEffect, useState } from "react"
import Taro, { useRouter } from "@tarojs/taro"
import { Button } from "@/components"
import { UserAddressInfo, WechatPayParams, RequestMethod } from "@/types"
import { usePageData } from "@/hooks"
import { routes } from "@/data/route"
import { request, trackEvent } from "@/business/actions/api"
import { AddressSelectModal } from "@/components/ui/AddressSelectModal"
import { arrowRight } from "@/assets"
import { TabContain } from "@/components/layout"
import { getCache } from "@/business/actions/qrcode"
import { Input } from "@/components/ui/Input"

// 订单信息接口
interface OrderInfo {
    recipeId: string
    type: string
    perfumeName: string
    price: number
    imageUrl: string
    description: string
    quantity: number
    volume: string
    sizeId: string
    sizeType: string
    blessing?: string
}

export default function ConfimeOrder() {
    const router = useRouter()
    const [selectedAddress, setSelectedAddress] = useState<UserAddressInfo | null>(null);
    const [remark, setRemark] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [orderInfo, setOrderInfo] = useState<OrderInfo | null>(null);
    const [quantity, setQuantity] = useState<number>(1);
    const [showAddressModal, setShowAddressModal] = useState(false);

    // 获取用户地址列表
    const { data: addressList, refresh: refreshAddressList } = usePageData<UserAddressInfo[]>({
        url: routes.launched.getAddressList.path,
        method: routes.launched.getAddressList.method as RequestMethod,
        pageName: 'UserAddresses'
    })

    // 页面加载时从URL参数获取订单信息
    useEffect(() => {
        trackEvent('进入到确认订单页')
        const orderInfoParam = router.params?.orderInfo;
        if (orderInfoParam) {
            try {
                const decodedOrderInfo = JSON.parse(decodeURIComponent(orderInfoParam));
                console.log('confimeOrder: decodedOrderInfo', decodedOrderInfo)
                setOrderInfo(decodedOrderInfo);
                if (decodedOrderInfo.quantity && decodedOrderInfo.quantity > 0) {
                    setQuantity(decodedOrderInfo.quantity);
                }
                // 如果有祝福语，设置为备注
                if (decodedOrderInfo.blessing) {
                    setRemark(decodedOrderInfo.blessing);
                }
            } catch (error) {
                console.error('解析订单信息失败:', error);
                Taro.showToast({
                    title: '订单信息解析失败',
                    icon: 'none'
                });
                Taro.navigateBack();
            }
        } else {
            // 如果没有订单信息参数，返回上一页
            Taro.showToast({
                title: '订单信息丢失',
                icon: 'none'
            });
            Taro.navigateBack();
        }
    }, [router.params]);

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

    // 监听地址相关事件，自动刷新地址列表
    useEffect(() => {
        const handleAddressAdded = (newAddress: UserAddressInfo) => {
            console.log('确认订单页面：监听到地址添加事件，新地址:', newAddress)

            // 刷新地址列表
            refreshAddressList().then(() => {
                // 刷新完成后，自动选择新添加的地址
                if (newAddress && newAddress.id) {
                    console.log('自动选择新添加的地址:', newAddress.id)
                    setSelectedAddress(newAddress)
                }
            })
        }

        const handleAddressEdited = (updatedAddress: UserAddressInfo) => {
            console.log('确认订单页面：监听到地址编辑事件，更新地址:', updatedAddress)

            // 刷新地址列表
            refreshAddressList().then(() => {
                // 如果当前选中的地址被编辑了，更新选中状态
                if (selectedAddress && selectedAddress.id === updatedAddress.id) {
                    console.log('更新当前选中的地址信息')
                    setSelectedAddress(updatedAddress)
                }
            })
        }

        const handleAddressDeleted = (deletedAddressId: string) => {
            console.log('确认订单页面：监听到地址删除事件，删除地址ID:', deletedAddressId)

            // 刷新地址列表
            refreshAddressList().then(() => {
                // 如果当前选中的地址被删除了，清空选择
                if (selectedAddress && selectedAddress.id === deletedAddressId) {
                    console.log('当前选中的地址已被删除，清空选择')
                    setSelectedAddress(null)
                }
            })
        }

        // 监听地址相关事件
        Taro.eventCenter.on('addressAdded', handleAddressAdded)
        Taro.eventCenter.on('addressEdited', handleAddressEdited)
        Taro.eventCenter.on('addressDeleted', handleAddressDeleted)

        // 清理事件监听器
        return () => {
            Taro.eventCenter.off('addressAdded', handleAddressAdded)
            Taro.eventCenter.off('addressEdited', handleAddressEdited)
            Taro.eventCenter.off('addressDeleted', handleAddressDeleted)
        }
    }, [refreshAddressList, selectedAddress])

    // 选择地址
    const selectAddress = () => {
        setShowAddressModal(true)
    }


    // 添加地址
    const addAddress = () => {
        trackEvent('点击添加地址')
        Taro.navigateTo({
            url: '/packageB/address/addAddress?from=confirmOrder'
        })
    }

    // 处理地址选择
    const handleAddressSelect = (address: UserAddressInfo) => {
        console.log('confimeOrder: handleAddressSelect 被调用', { addressId: address.id, addressName: address.receiverName })
        setSelectedAddress(address)
        console.log('confimeOrder: 设置 selectedAddress 完成')
        setShowAddressModal(false)
        console.log('confimeOrder: 设置 showAddressModal 为 false')
    }

    // 处理微信支付
    const handlePayment = async (payData: WechatPayParams, orderNumber: string, orderId: string) => {
        try {
            trackEvent('调起微信支付', {
                pagePath: '/packageB/buyPerfume/confimeOrder',
                eventProperties: {
                    orderNumber: orderNumber,
                }
            })
            const res = await Taro.requestPayment({
                timeStamp: payData.timeStamp.toString(),
                nonceStr: payData.nonceStr,
                package: payData.package,
                paySign: payData.paySign,
                signType: payData.signType as 'RSA' | 'MD5'
            });

            console.log('支付结果:', res)
            if (res.errMsg === 'requestPayment:ok') {
                Taro.showToast({
                    title: '支付成功',
                    icon: 'success'
                })
                // 跳转到支付成功页面
                Taro.navigateTo({
                    url: `/packageB/buyPerfume/paySuccess?status=1&orderNumber=${orderNumber}&id=${orderId}`
                })
            } else {
                // 支付失败，跳转到支付失败页面
                const errorMsg = '支付被取消或失败';
                Taro.navigateTo({
                    url: `/packageB/buyPerfume/payFailed?status=0&orderNumber=${orderNumber}&errorMsg=${encodeURIComponent(errorMsg)}`
                })
            }
        } catch (error) {
            console.error('支付异常:', error);
            // 支付异常，跳转到支付失败页面
            const errorMsg = '支付异常，请重试';
            Taro.navigateTo({
                url: `/packageB/buyPerfume/payFailed?status=0&orderNumber=${orderNumber}&errorMsg=${encodeURIComponent(errorMsg)}`
            })
        }
    }

    // 创建订单并支付
    const createOrderAndPay = async () => {
        if (!orderInfo) {
            Taro.showToast({
                title: '订单信息异常',
                icon: 'none'
            });
            return;
        }

        if (!selectedAddress) {
            Taro.showToast({
                title: '请选择收货地址',
                icon: 'none',
            })
            return
        }

        setIsProcessing(true);

        try {
            // 获取qrCodeId
            const qrCodeId = getCache('qrCodeId')
            console.log('创建订单时的qrCodeId:', qrCodeId)

            // 创建订单数据
            const orderPayload = {
                recipeId: orderInfo.recipeId,
                type: 'PURCHASE_PERFUME', // 固定为购买香水类型
                perfumeName: orderInfo.perfumeName,
                price: orderInfo.price * 100,
                imageUrl: orderInfo.imageUrl,
                description: orderInfo.description,
                quantity: quantity,
                volume: orderInfo.volume,
                giftWrap: false,
                addressId: selectedAddress.id,
                receiverName: selectedAddress.receiverName,
                receiverPhone: selectedAddress.receiverPhone,
                province: selectedAddress.province,
                city: selectedAddress.city,
                district: selectedAddress.district,
                detailAddress: selectedAddress.detailAddress,
                postalCode: selectedAddress.postalCode,
                remark: remark,
                blessing: orderInfo.blessing,
                qrCodeId: qrCodeId // 添加qrCodeId参数
            }

            console.log('创建订单数据:', orderPayload)

            // 记录创建订单日志
            trackEvent('创建购买订单', {
                pagePath: '/packageB/buyPerfume/confimeOrder',
                eventProperties: {
                    recipeId: orderInfo.recipeId,
                    perfumeName: orderInfo.perfumeName,
                    quantity: quantity,
                    totalPrice: orderInfo.price * quantity,
                    qrCodeId: qrCodeId || 'unknown',
                    hasAddress: !!selectedAddress
                }
            })

            // 调用创建订单API
            const res = await request<any>({
                url: routes.launched.ordersPurchase.path,
                options: {
                    method: routes.launched.ordersPurchase.method as RequestMethod,
                    data: orderPayload
                }
            })

            if (!res) {
                throw new Error('创建订单失败')
            }

            console.log('创建订单成功:', res)

            // 准备微信支付参数
            const bodyData = {
                "orderId": res.orderNumber,
                "body": res.perfumeName,
                "totalFee": res.price,
                "openid": res.user?.openID,
                "attach": {
                    "userId": res.userId,
                    "orderType": "PURCHASE_PERFUME"
                },
                "product_id": res.recipeId
            }

            // 获取微信支付参数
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

            console.log('微信支付参数:', wxPayParams)

            // 调用支付
            await handlePayment(wxPayParams, res.orderNumber, res.id);

        } catch (error) {
            console.error('订单创建失败:', error)
            Taro.showToast({
                title: '创建订单失败',
                icon: 'none',
            })
        } finally {
            setIsProcessing(false);
        }
    }

    // 格式化价格显示
    const formatPrice = (price: number) => {
        return price.toString().includes('.') ? price.toFixed(2) : price.toString()
    }

    const getUnitPrice = () => {
        if (!orderInfo) return 0
        return orderInfo.quantity ? orderInfo.price / orderInfo.quantity : orderInfo.price
    }

    const getTotalPrice = () => {
        return getUnitPrice() * quantity
    }

    // 处理编辑地址
    const handleEditAddress = (address: UserAddressInfo) => {
        trackEvent('点击编辑地址')
        Taro.navigateTo({
            url: `/packageB/address/editAddress?id=${address.id}`
        })
    }

    // 处理获取微信地址
    const handleGetWechatAddress = () => {
        Taro.showToast({
            title: '获取微信地址功能开发中',
            icon: 'none'
        })
    }

    if (!orderInfo) {
        return (
            <AppContainer
                navigationConfig={{
                    title: '确认订单',
                    showHome: false,
                    showHomeAndBack: true,
                }}
                showNavigation={true}
                showTabBar={false}
                backgroundColor="#fafafa"
            >
                <View className="flex items-center justify-center h-96">
                    <Text className="text-gray-500">加载中...</Text>
                </View>
            </AppContainer>
        );
    }

    return (
        <AppContainer
            navigationConfig={{
                title: '确认订单',
                showBack: true
            }}
            showNavigation={true}
            showTabBar={false}
        >
            <ScrollView scrollY className="h-full pb-20">
                <View className="px-3 py-3 space-y-3">
                    {/* 收货地址选择 */}
                    <View className="bg-bg-secondary p-4 mb-3 rounded-lg">
                        <View
                            className="bg-bg-secondary active:bg-gray-50"
                            onClick={selectedAddress ? selectAddress : addAddress}
                        >
                            {selectedAddress ? (
                                <View className="flex items-center justify-between">
                                    <View className="flex-1">
                                        <View className="flex items-center gap-2 mb-1">
                                            <Text className="text-gray-900 text-base">{selectedAddress.receiverName}</Text>
                                            <Text className="text-gray-700 text-sm">{selectedAddress.receiverPhone}</Text>
                                            {selectedAddress.isDefault && (
                                                <View className="px-2 py-0.5 bg-gray-100 border border-gray-200 rounded-md">
                                                    <Text className="text-xs text-gray-600">默认</Text>
                                                </View>
                                            )}
                                        </View>
                                        <Text className="text-gray-600 text-sm leading-relaxed">
                                            {selectedAddress.province} {selectedAddress.city} {selectedAddress.district} {selectedAddress.detailAddress}
                                        </Text>
                                    </View>
                                    <Image src={arrowRight} className="w-4 h-4" />
                                </View>
                            ) : (
                                <View className="flex items-center justify-between">
                                    <View>
                                        <Text className="block text-gray-400 text-sm">暂未获取到收货地址</Text>
                                        <Text className="block text-xs text-gray-900 mt-1">请新建收货地址</Text>
                                    </View>
                                    <Text className="text-gray-400 text-xl">›</Text>
                                </View>
                            )}
                        </View>
                    </View>

                    {/* 商品信息 */}
                    <View className="bg-bg-secondary p-4 mb-3 rounded-lg">
                        <View className="flex items-center gap-3">
                            <Image
                                src={orderInfo.imageUrl}
                                className="w-20 h-20 object-cover rounded-lg"
                                mode="aspectFill"
                            />
                            <View className="flex-1">
                                <Text className="text-lg text-gray-900 mb-1">{orderInfo.perfumeName}</Text>
                                {/* <Text className="text-gray-500 text-sm mb-2">{orderInfo.description}</Text> */}
                                <View className="flex items-center justify-between mt-1">
                                    <Text className="text-gray-500 text-xs">规格：{orderInfo.volume} × {quantity}</Text>
                                    <Text className="text-gray-900 text-sm font-bold">¥{formatPrice(getUnitPrice())}</Text>
                                </View>
                            </View>
                        </View>
                    </View>

                    {/* 订单金额 */}
                    <View className="bg-bg-secondary p-4 mb-3 rounded-lg">
                        <View className="flex text-sm items-center justify-between mb-3">
                            <Text className="text-gray-700">商品总价 共{quantity}件商品</Text>
                            <Text className="text-gray-900 font-bold">¥{formatPrice(getTotalPrice())}</Text>
                        </View>
                        <View className="border-t border-gray-200 pt-2 mt-2">
                            <View className="flex items-center justify-end">
                                <Text className="text-base font-bold">合计： ¥{formatPrice(getTotalPrice())}</Text>
                            </View>
                        </View>
                    </View>

                    {/* 订单备注输入 */}
                    <View className="bg-bg-secondary p-3 mb-2 mx-3 rounded-lg">
                        <View className="flex items-center justify-between mb-2">
                            <Text className="text-sm font-semibold text-gray-900">@订单备注</Text>
                            <Text className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-md">请填写订单备注</Text>
                        </View>
                        <Input
                            variant="underline"
                            className=""
                            placeholder="请输入订单备注（可选）"
                            value={remark}
                            onInput={(e) => setRemark(e.detail.value)}
                            maxlength={50}
                        />
                    </View>
                </View>
            </ScrollView>

            {/* 底部提交订单 */}
            <View className="fixed z-50 bottom-0 left-0 right-0 pt-3 px-3 bg-bg-secondary border-t border-gray-200 shadow-xl rounded-t-2xl">
                <TabContain>
                    <View className="flex items-center justify-between">
                        <View className="flex flex-col">
                            <Text className="text-xs text-gray-500">应付：</Text>
                            <Text className="text-2xl font-bold text-red-600">¥{formatPrice(getTotalPrice())}</Text>
                        </View>
                        <View className="flex flex-col items-end">
                            <Button
                                variant="primary"
                                size="lg"
                                onClick={createOrderAndPay}
                                disabled={isProcessing || !selectedAddress}
                                className=""
                            >
                                {isProcessing ? (
                                    <View className="flex items-center gap-2">
                                        <View className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></View>
                                        <Text>处理中...</Text>
                                    </View>
                                ) : (
                                    <Text>提交订单</Text>
                                )}
                            </Button>
                            {!selectedAddress ? (
                                <Text className="text-xs text-gray-400 mt-1">请选择收货地址</Text>
                            ) : null}
                        </View>
                    </View>
                </TabContain>
            </View>

            {/* 地址选择弹窗 */}
            <AddressSelectModal
                visible={showAddressModal}
                addresses={addressList || []}
                selectedAddressId={selectedAddress?.id}
                onSelect={handleAddressSelect}
                onClose={() => {
                    console.log('confimeOrder: 地址弹窗 onClose 被调用')
                    setShowAddressModal(false)
                }}
                onAddAddress={addAddress}
                onEditAddress={handleEditAddress}
                onGetWechatAddress={handleGetWechatAddress}
            />
        </AppContainer>
    )
}   