import { View, Text, Image, ScrollView, Textarea } from '@tarojs/components'
import { useEffect, useState } from 'react'
import { CommonBottomSheet } from '@/components/ui/BottomSheet'
import { Button } from '@/components/ui/Button'
import Taro from '@tarojs/taro'
import { map, checkRight } from '@/assets'
import { CustomerServiceButton } from './CustomerServiceButton'
import { TabContain } from '../layout/TabContain'
import { SkuInfo, AddressInfo } from '@/types/index_ll'
import { getSkuList, orderCreate, getWechatPayParams } from '@/business/actions/api_ll'
import { CONTACT_INFO } from '@/data/config'

// 容量规格选项
export interface VolumeOption {
    id: string
    label: string
    volume: string
    price: number
    description?: string
    stock?: number
    image: string
}

export interface ProductDetailModalProps {
    productId: string
    /** 是否显示弹窗 */
    visible: boolean
    /** 关闭弹窗回调 */
    onClose: () => void
    /** 商品信息 */
    product: {
        id: string
        name: string
        brand?: string
        price: number
        imageUrl: string
        description?: string
    }
    /** 收货地址 */
    selectedAddress?: AddressInfo | null
    /** 选择地址回调 */
    onSelectAddress?: () => void
    /** 订单创建成功后的回调（可选） */
    onOrderCreated?: (orderId: string) => void
}


/**
 * 商品详情弹窗组件
 * 用于展示商品详情并支持规格选择和购买
 */
export function ProductDetailModal({
    visible,
    onClose,
    product,
    selectedAddress,
    productId,
    onSelectAddress,
    onOrderCreated
}: ProductDetailModalProps) {

    const [quantity, setQuantity] = useState(1)
    const [selectedVolumeId, setSelectedVolumeId] = useState('')
    const [isNoticeExpanded, setIsNoticeExpanded] = useState(false) // 用户须知展开状态，默认折叠
    const [orderNote, setOrderNote] = useState('') // 订单备注
    const [volumeOptions, setVolumeOptions] = useState<VolumeOption[]>([])
    const [isLoadingSku, setIsLoadingSku] = useState(false)

    // 当 modal 打开且 productId 存在时获取 SKU 列表
    useEffect(() => {
        if (visible && productId) {
            fetchSkuList(false)
        }
    }, [visible, productId])

    // 将SKU列表转换为VolumeOption格式
    const transformSkuToVolumeOptions = (skus: SkuInfo[]): VolumeOption[] => {
        return skus.map(sku => ({
            id: sku.skuId.toString(),
            label: sku.skuName,
            volume: sku.skuName,
            price: sku.price,
            description: sku.description,
            image: sku.image
        }))
    }


    // 获取SKU列表
    const fetchSkuList = async (showLoading = false) => {
        if (!productId) {
            console.warn('产品ID不存在，无法获取SKU列表')
            return
        }

        try {
            setIsLoadingSku(true)
            const skus = await getSkuList(productId, showLoading)

            // 转换为VolumeOption格式
            if (skus && skus.length > 0) {
                const options = transformSkuToVolumeOptions(skus)
                setVolumeOptions(options)
                // 如果没有选中的规格，默认选择第一个
                if (!selectedVolumeId && options.length > 0) {
                    setSelectedVolumeId(options[0].id)
                }
            } else {
                setVolumeOptions([])
            }
        } catch (error) {
            console.error('获取SKU列表失败:', error)
            // 获取失败时使用空数组
            setVolumeOptions([])
        } finally {
            setIsLoadingSku(false)
        }
    }

    // 当 modal 关闭时重置状态
    useEffect(() => {
        if (!visible) {
            setQuantity(1)
            setSelectedVolumeId('')
            setOrderNote('')
            setIsNoticeExpanded(false)
        }
    }, [visible])

    // 获取选中的容量选项
    const selectedVolume = volumeOptions.find(v => v.id === selectedVolumeId)

    // 计算总价
    const totalPrice = (selectedVolume?.price || product.price) * quantity


    // 数量增加
    const handleIncrement = () => {
        setQuantity(prev => prev + 1)
    }

    // 数量减少
    const handleDecrement = () => {
        if (quantity > 1) {
            setQuantity(prev => prev - 1)
        }
    }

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
            }
        }
    }

    // 确认购买
    const handleConfirm = async () => {
        if (!selectedVolumeId) {
            Taro.showToast({
                title: '请选择容量规格',
                icon: 'none'
            })
            return
        }

        // 检查是否有选中的地址
        if (!selectedAddress || !selectedAddress.id) {
            Taro.showToast({
                title: '请先选择收货地址',
                icon: 'none'
            })
            return
        }

        try {
            // volumeId 就是 SKU ID，productId 使用当前产品的 ID
            const res = await orderCreate({
                addressId: selectedAddress.id.toString(),
                productId: productId,
                skuId: selectedVolumeId,
                quantity: quantity.toString(),
                remark: orderNote || '',
                orderType: '1'
            })

            if (res) {
                // 调用订单创建成功回调
                if (onOrderCreated) {
                    onOrderCreated(res.id)
                }
                // 处理支付
                await handlePayment(res.id, '1')
            }
        } catch (error) {
            console.error('创建订单失败:', error)
            // 错误提示已在 orderCreate 函数内部处理
        }
    }

    // 选择地址
    const handleSelectAddress = () => {
        if (onSelectAddress) {
            // 使用外部提供的回调
            onSelectAddress()
        } else {
            // 如果没有提供回调，根据是否有地址决定跳转页面
            if (selectedAddress) {
                // 有地址，跳转到地址列表页面
                Taro.navigateTo({
                    url: '/packageB/address/addressList'
                })
            } else {
                // 没有地址，跳转到添加地址页面
                Taro.navigateTo({
                    url: '/packageB/address/addAddress?from=productDetail'
                })
            }
        }
    }

    return (
        <CommonBottomSheet
            visible={visible}
            onClose={onClose}
            height="75vh"
            className='bg-[#F7F7F5]'
        >
            <View className="flex flex-col h-full">
                {/* 收货地址 */}
                {selectedAddress ? (
                    <View
                        className="flex items-center justify-between px-4 py-3 mb-3 border-b border-border-secondary border-solid"
                        onClick={handleSelectAddress}
                    >
						<View className="flex items-center gap-2">
							<Image src={map} className="w-4 h-4" mode="aspectFill" />
							<View className="flex-1 min-w-0">
								<Text className="text-text-secondary truncate-1-lines text-xl font-medium">
									{selectedAddress.detailAddress}（{selectedAddress.district}{selectedAddress.province}{selectedAddress.city}）
								</Text>
							</View>
                        </View>
                        <Text className="text-text-secondary text-3xl">›</Text>
                    </View>
                ) : (
                    <View
                        className="flex items-center justify-between  py-3 mb-3 border-b border-border-secondary border-solid"
                        onClick={handleSelectAddress}
                    >
                        <View className="flex items-center gap-2">
                            <Image src={map} className="w-4 h-4" mode="aspectFill" />
                            <Text className="text-black text-xl">下单前请填写收货地址</Text>
                        </View>
                        <Image src={checkRight} className="w-4 h-4" mode="aspectFill" />
                    </View>
                )}

                <ScrollView
                    scrollY
                    className="flex-1"
                    style={{ height: '55vh', minHeight: '400px' }}
                    enableBackToTop
                    showScrollbar={false}
                    scrollWithAnimation
                >
                    {/* 商品信息 */}
                    <View className="flex  gap-4 mb-6">
                        <View className="w-36 h-36 overflow-hidden flex-shrink-0">
                            <Image
                                src={selectedVolume?.image || ''}
                                className="w-full h-full"
                                mode="aspectFill"
                            />
                        </View>

                        <View className="flex-1 flex flex-col justify-between">
                            <View>
                                <Text className="text-black block text-2xl font-bold mb-1">
                                    ¥ {selectedVolume?.price || product.price}
                                </Text>
                                <Text className="text-gray-900 text-sm font-medium">
                                    {product.name}
                                </Text>
                            </View>
                            {/* 数量选择 */}
                            <View className="flex items-center gap-2">
                                <View
                                    className="w-4 h-4  flex items-center justify-center"
                                    onClick={handleDecrement}
                                >
                                    <Text className="text-black text-2xl"> - </Text>
                                </View>
                                <Text className="text-gray-900 text-base font-medium min-w-8 text-center">
                                    {quantity}
                                </Text>
                                <View
                                    className="w-4 h-4 flex items-center justify-center"
                                    onClick={handleIncrement}
                                >
                                    <Text className="text-black text-2xl">+</Text>
                                </View>
                            </View>
                        </View>

                    </View>
                    {/* 容量规格 */}
                    <View className=" mb-6">
                        <View className="text-black text-base  pb-2 border-b border-border-secondary border-solid font-bold mb-4">
                            容量规格
                        </View>
                        {isLoadingSku ? (
                            <View className="flex items-center justify-center py-8">
                                <Text className="text-text-secondary text-sm">加载中...</Text>
                            </View>
                        ) : volumeOptions.length > 0 ? (
                            <View className="grid grid-cols-2 gap-3">
                                {volumeOptions.map(option => (
                                    <View
                                        key={option.id}
                                        className={`border rounded-2xl p-3 ${selectedVolumeId === option.id
                                            ? 'border-black bg-gray-50'
                                            : 'border-border-primary'
                                            }`}
                                        onClick={() => setSelectedVolumeId(option.id)}
                                    >
                                        <View className="flex items-center justify-between mb-1">
                                            <Text className={`text-base font-medium}`}>
                                                {option.label}
                                            </Text>
                                            <Text className={`text-sm ${selectedVolumeId === option.id
                                                ? 'text-black font-medium'
                                                : 'text-text-secondary'
                                                }`}>
                                                ¥{option.price}
                                            </Text>
                                        </View>
                                        {option.description && (
                                            <Text className="text-xs text-text-secondary">
                                                {option.description}
                                            </Text>
                                        )}
                                    </View>
                                ))}
                            </View>
                        ) : (
                            <View className="flex items-center justify-center py-8">
                                <Text className="text-text-secondary text-sm">暂无可用规格</Text>
                            </View>
                        )}
                    </View>

                    {/* 订单备注 */}
                    <View className=" mb-6">
                        <View className="text-black text-base pb-2 border-b border-border-secondary border-solid font-bold mb-3">
                            订单备注
                        </View>
                        <View className="border border-border-primary rounded-2xl p-3 bg-gray-50">
                            <Textarea
                                className="w-full text-sm text-gray-900 font-sans"
                                style={{ height: '32px' }}
                                placeholder="选填，请输入您的备注信息（如特殊要求等）"
                                placeholderClass="text-gray-400 font-sans"
                                value={orderNote}
                                onInput={(e) => setOrderNote(e.detail.value)}
                                maxlength={200}
                                autoHeight={true}
                            />
                            <View className="text-right mt-2">
                                <Text className="text-xs text-gray-400">
                                    {orderNote.length}/200
                                </Text>
                            </View>
                        </View>
                    </View>

                    {/* 用户须知 */}
                    <View className=" mb-6">
                        <View
                            className="text-black text-base pb-2 border-b border-border-secondary border-solid font-bold mb-3 flex items-center justify-between"
                            onClick={() => setIsNoticeExpanded(!isNoticeExpanded)}
                        >
                            <Text>用户须知</Text>
                            <Text className="text-lg transition-transform" style={{
                                transform: isNoticeExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
                                display: 'inline-block',
                                transition: 'transform 0.2s ease'
                            }}>
                                ›
                            </Text>
                        </View>
                        {isNoticeExpanded && (
                            <View className="bg-gray-100 rounded-lg p-4">
                                <Text className="text-text-secondary text-xs leading-relaxed">
                                    本商品为基于用户气味档案的个人定制香水产品，每瓶香水均根据您在平台上的对话记录、偏好数据及AI算法生成的专属配方进行调配，具有唯一性。下单后将在1-2个工作日内开始调配，调配及质检周期为5-8个工作日，发货后物流配送时效通常为2-3个工作日。
                                    {'\n\n'}
                                    由于定制香水为个性化商品，一经调配完成即无法二次销售，因此除产品质量问题外，不支持七天无理由退货。如收到的商品存在瓶身破损、漏液、香水变质、异味或与订单规格不符等质量问题，请在签收后48小时内联系客服申请售后，我们将在确认问题后为您重新调配或全额退款。因个人主观感受（如不喜欢味道、和想象中不一样等）不属于质量问题，不支持退换货。
                                    {'\n\n'}
                                    收到香水后，建议在阴凉干燥处静置24小时后再使用，香水应存放于避光、阴凉、干燥的环境中，避免阳光直射和高温，建议存放温度为15-25℃，开封后请在6-12个月内使用完毕。首次使用建议先在手腕内侧少量试喷，观察是否有过敏反应，如有不适请立即停用。香水为化妆品类产品，请勿口服，避免接触眼睛及伤口，孕妇、哺乳期妇女、过敏体质者使用前请咨询医生，请放置于儿童接触不到的地方。
                                    {'\n\n'}
                                    您的气味档案及定制配方属于个人隐私信息，我们承诺严格保密，不会向第三方泄露，配方数据仅用于为您调配香水及优化服务体验。
                                    {'\n\n'}
                                    如对商品有任何问题，可通过在线客服（工作日9:00-18:00）、客服邮箱{CONTACT_INFO.EMAIL}或客服电话{CONTACT_INFO.PHONE}联系我们，我们承诺在收到您的咨询后24小时内回复。
                                    {'\n\n'}
                                    下单即视为您已阅读并同意本购买须知的全部内容。本须知最终解释权归"ode偶的"品牌所有。
                                </Text>
                            </View>
                        )}
                    </View>
                    <View className="h-10"></View>
                </ScrollView>

                {/* 底部确认按钮 */}
                <View
                    className="fixed pt-4 px-4 bottom-0 w-screen flex-shrink-0 left-0 right-0"
                    style={{
                        background: 'linear-gradient(to bottom, rgba(233, 233, 232, 0) 0%, rgba(233, 233, 232, 0.5) 8%, rgba(233, 233, 232, 1) 16%)'
                    }}
                >
                    <TabContain >
                        <View className="flex w-full items-center justify-between gap-4">
                            <View className="flex items-center gap-4">
                                {/* 客服图标 */}
                                <CustomerServiceButton
                                    variant="icon-only"
                                    size="lg"
                                />
                            </View>
                            <Button
                                className="w-full bg-black text-white font-medium rounded-full border-none"
                                onClick={handleConfirm}
                                size="lg"
                            >
                                ¥{totalPrice} 确认购买
                            </Button>
                        </View>
                    </TabContain>
                </View>
            </View>
        </CommonBottomSheet>
    )
}


