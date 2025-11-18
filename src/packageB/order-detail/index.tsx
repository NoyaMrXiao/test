import { useState, useEffect } from 'react'
import { AppContainer, TabContain } from '@/components/layout'
import Taro, { useRouter } from '@tarojs/taro'
import { View, Text, Image } from '@tarojs/components'
import { Button, OrderStatusTabs, OrderInfoDetail, CustomerServiceButton } from '@/components'
import { PurchaseOrderInfo, PurchaseOrderStatus } from '@/types'
import { getOrderDetail, getWechatPayParams } from '@/actions/api_ll'
import { OrderDetail } from '@/types/index_ll'
import { formatTime } from '@/utils/dateUtils'


// 扩展订单类型以包含备注字段
interface ExtendedPurchaseOrderInfo extends PurchaseOrderInfo {
  remark?: string
  paymentStatus?: string
  paymentTime?: string
  totalAmount?: number
  actualAmount?: number
}

export default function PageOrderDetail() {
  const router = useRouter()
  const orderId = router.params?.orderId || router.params?.id || ''
  const [order, setOrder] = useState<ExtendedPurchaseOrderInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [countdownText, setCountdownText] = useState('剩余15:00订单自动关闭')

  // 将订单状态数字映射为 PurchaseOrderStatus
  const mapOrderStatus = (status: number): PurchaseOrderStatus => {
    // 根据业务需求映射状态
    // 1: 待支付, 2: 已支付, 3: 已确认, 4: 处理中, 5: 已发货, 6: 已送达, 7: 已完成, 8: 已取消, 9: 已退款
    const statusMap: Record<number, PurchaseOrderStatus> = {
      1: 'pending',
      2: 'paid',
      3: 'confirmed',
      4: 'processing',
      5: 'shipped',
      6: 'delivered',
      7: 'completed',
      8: 'cancelled',
      9: 'refunded'
    }
    return statusMap[status] || 'pending'
  }

  // 将 API 返回的 OrderDetail 转换为 ExtendedPurchaseOrderInfo
  const transformOrderDetail = (detail: OrderDetail): ExtendedPurchaseOrderInfo => {
    const firstItem = detail.orderItems?.[0]
    
    return {
      id: detail.id.toString(),
      orderNumber: detail.orderSn,
      userId: '', // API 未返回 userId
      recipeId: firstItem?.productId?.toString(),
      perfumeName: firstItem?.productName || '',
      status: mapOrderStatus(detail.status),
      price: detail.payAmount, // API 返回的是分，单位是分
      imageUrl: firstItem?.productImage,
      description: firstItem?.subtitle || '',
      trackingNumber: '', // API 未返回
      quantity: firstItem?.quantity || 1,
      volume: firstItem?.skuCode || '', // 使用 SKU 代码作为容量标识
      giftWrap: false, // API 未返回
      receiverName: detail.recipient,
      receiverPhone: detail.phone,
      province: detail.province,
      city: detail.city,
      district: detail.district,
      detailAddress: '', // API 未返回详细地址
      postalCode: '', // API 未返回
      addressTag: '', // API 未返回
      createTime: detail.createTime,
      updatedAt: detail.createTime, // 使用创建时间
      remark: '', // API 未返回备注
      paymentStatus: detail.status === 1 ? '待支付' : detail.status === 2 ? '已支付' : '已完成',
      paymentTime: detail.status >= 2 ? detail.createTime : '',
      totalAmount: detail.totalAmount / 100, // 转换为元
      actualAmount: detail.payAmount / 100, // 转换为元
      user: {
        id: '',
        name: detail.recipient,
        email: ''
      }
    }
  }

  // 获取订单详情
  useEffect(() => {
    const fetchOrderDetail = async () => {
      if (!orderId) {
        Taro.showToast({ title: '订单ID不存在', icon: 'none' })
        setTimeout(() => {
          Taro.navigateBack()
        }, 1500)
        return
      }

      try {
        setLoading(true)
        const result = await getOrderDetail(orderId, true)
        
        if (result) {
          const transformedOrder = transformOrderDetail(result)
          setOrder(transformedOrder)
        } else {
          throw new Error('未获取到订单数据')
        }
      } catch (error) {
        console.error('获取订单详情失败', error)
        // 错误提示已在 getOrderDetail 函数内部处理
        setTimeout(() => {
          Taro.navigateBack()
        }, 1500)
      } finally {
        setLoading(false)
      }
    }

    fetchOrderDetail()
  }, [orderId])

  function getPendingCountdownSeconds(createTime?: string) {
    if (!createTime) return 0
    const expireDuration = 15 * 60 * 1000
    const createdAt = new Date(createTime).getTime()
    if (Number.isNaN(createdAt)) return 0
    const now = Date.now()
    const diff = createdAt + expireDuration - now
    return diff > 0 ? Math.floor(diff / 1000) : 0
  }

  function formatCountdown(seconds: number) {
    const mm = String(Math.floor(seconds / 60)).padStart(2, '0')
    const ss = String(seconds % 60).padStart(2, '0')
    return `剩余${mm}:${ss}订单自动关闭`
  }

  useEffect(() => {
    if (!order || order.status !== 'pending') {
      setCountdownText('')
      return
    }

    const createTime = order.createTime

    function updateCountdown() {
      const remainingSeconds = getPendingCountdownSeconds(createTime)
      if (remainingSeconds <= 0) {
        setCountdownText('订单已超时，系统将自动关闭')
        return false
      }
      setCountdownText(formatCountdown(remainingSeconds))
      return true
    }

    const shouldContinue = updateCountdown()
    if (!shouldContinue) return

    const timer = setInterval(() => {
      const shouldKeep = updateCountdown()
      if (!shouldKeep) {
        clearInterval(timer)
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [order])

  // 根据订单状态获取配送信息
  const getDeliveryInfo = (status: PurchaseOrderStatus): { text: string; color: string } => {
    switch (status) {
      case 'pending':
        return { text: countdownText, color: 'text-orange-500' }
      case 'paid':
        return { text: '已支付，香水正在加紧生产中', color: 'text-blue-500' }
      case 'confirmed':
        return { text: '香水已生产完成，准备打包发货', color: 'text-blue-500' }
      case 'completed':
        return { text: '订单已送达，请确认收货', color: 'text-gray-500' }
      case 'cancelled':
        return { text: '订单已取消', color: 'text-gray-500' }
      default:
        return { text: '', color: 'text-gray-500' }
    }
  }

  // 处理支付
  const handlePayment = async () => {
    if (!order || !orderId) return

    // 只有待支付状态才能支付
    if (order.status !== 'pending') {
      Taro.showToast({ title: '订单状态不允许支付', icon: 'none' })
      return
    }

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
        
        // 刷新订单详情
        try {
          const result = await getOrderDetail(orderId, false)
          if (result) {
            const transformedOrder = transformOrderDetail(result)
            setOrder(transformedOrder)
          }
        } catch (error) {
          console.error('刷新订单详情失败:', error)
        }

        // 延迟后返回上一页或刷新页面
        setTimeout(() => {
          // 可以选择返回上一页或留在当前页（订单状态已更新）
          // Taro.navigateBack()
        }, 1500)
      }
    } catch (error: any) {
      console.error('支付失败:', error)
      
      // 处理用户取消支付
      if (error.errMsg?.includes('cancel') || error.errMsg?.includes('requestPayment:fail cancel')) {
        Taro.showToast({ title: '已取消支付', icon: 'none' })
      } else {
        // 其他错误已在 getWechatPayParams 中处理，这里不再重复提示
        // Taro.showToast({ title: '支付失败', icon: 'none' })
      }
    }
  }

  if (loading || !order) {
    return (
      <AppContainer
        showNavigation={true}
        navigationConfig={{
          title: '订单详情',
          showBack: true,
          backgroundColor: 'bg-bg-primary',
          textColor: '#000000'
        }}
        backgroundColor="bg-bg-primary"
      >
        <View className="flex items-center justify-center">
          <Text className="text-gray-500">加载中...</Text>
        </View>
      </AppContainer>
    )
  }

  return (
    <AppContainer
      showNavigation={true}
      navigationConfig={{
        title: '订单详情',
        showBack: true,
        backgroundColor: 'bg-bg-primary',
        textColor: '#000000'
      }}
      className="bg-bg-primary"
    >
      <View
        className="h-full px-4  pb-32"
        >
        <View className="">
          {/* 订单状态标签 */}
          <OrderStatusTabs currentStatus={order.status} />

          {/* 配送信息 */}
          {getDeliveryInfo(order.status).text && (
            <View className="px-4 py-3 flex items-center justify-center">
              <Text className={`text-sm font-medium ${getDeliveryInfo(order.status).color}`}>
                {getDeliveryInfo(order.status).text}
              </Text>
            </View>
          )}
        </View>

        {/* 收货地址 */}
        <View className="bg-white border border-border-primary border-solid  mt-2 px-4 py-4 rounded-2xl">
          <View className="flex items-start">
            <View className="flex-1">
              <View className="flex items-center gap-2 mb-2">
                <Text className="text-base text-gray-900 font-bold">
                  {order.receiverName || '朱子萍'}
                </Text>
                <Text className="text-base text-gray-900 font-bold">
                  {order.receiverPhone || '12345667789'}
                </Text>
              </View>
              <Text className="text-xs text-gray-600 leading-relaxed">
                {order.province || ''} {order.city || ''} {order.district || ''} {order.detailAddress || ''}
              </Text>
            </View>
          </View>
        </View>

        {/* 商品信息 */}
        <View className=" mt-2 px-4 py-4">
          <View className="flex gap-3">
            <View className="w-40 h-40 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
              {order.imageUrl ? (
                <Image
                  src={order.imageUrl}
                  className="w-full h-full"
                  mode="aspectFill"
                />
              ) : (
                <View className="w-full h-full flex items-center justify-center">
                  <Text className="text-text-secondary text-xs">暂无图片</Text>
                </View>
              )}
            </View>

            <View className="flex-1 flex flex-col justify-around">
              <Text className="text-xl text-gray-900 mb-2">
                {order.perfumeName || 'CHANEL香奈儿粉邂逅'}
              </Text>
              <Text className="text-xs text-text-secondary mb-1">
                {order.description || '花香调香水'}
              </Text>
              <View className="space-y-0.5">
                <Text className="text-xs block text-text-secondary">
                  x{order.quantity || 1}
                </Text>
                <Text className="text-xs block text-text-secondary">
                  {order.volume || '10ml'} 装置瓶
                </Text>
                <Text className="text-xs block text-text-secondary">
                  EDP 香水本
                </Text>
                <Text className="text-xs text-text-secondary">
                  输液版
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* 订单备注 */}
        <View className="mt-2 px-4 py-4">
          <View className="text-base text-gray-900 font-bold border-b border-border-secondary pb-2 mb-2">
            订单备注
          </View>
          <View className="text-sm text-text-secondary">
            {order.remark || '备注建议提前协商'}
          </View>
        </View>

        {/* 订单详情 */}
        <View className="mt-2">
          <OrderInfoDetail
            orderNumber={order.orderNumber}
            createTime={formatTime(order.createTime, 'dot')}
            paymentStatus={order.paymentStatus}
            paymentTime={order.paymentTime ? formatTime(order.paymentTime, 'dot') : undefined}
            totalAmount={order.totalAmount}
            actualAmount={order.actualAmount}
          />
        </View>
        <View className="h-8"></View>
      </View>

      {/* 底部支付栏 */}
      <View className="fixed bg-white opacity-90 backdrop-blur-sm px-4 pt-2 bottom-0 w-screen flex-shrink-0 left-0 right-0">
        <TabContain>
          <View className="flex w-full items-center justify-between gap-4">
            <View className="flex items-center gap-4">
              {/* 客服图标 */}
              <CustomerServiceButton
                variant="icon-only"
                size="lg"
              />
            </View>
            {/* 只有待支付状态才显示支付按钮 */}
            {order.status === 'pending' ? (
              <Button
                className="w-full bg-black text-white font-medium rounded-full border-none"
                onClick={handlePayment}
                size="lg"
              >
                继续支付
              </Button>
            ) : (
              <Button
                className="w-full bg-gray-400 text-white font-medium rounded-full border-none"
                disabled
                size="lg"
              >
                {order.status === 'paid' ? '已支付' : 
                 order.status === 'completed' ? '已完成' :
                 order.status === 'cancelled' ? '已取消' : '订单已完成'}
              </Button>
            )}
          </View>
        </TabContain>
      </View>
    </AppContainer>
  )
}
