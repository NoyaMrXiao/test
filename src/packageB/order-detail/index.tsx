import { useState, useEffect } from 'react'
import { AppContainer, TabContain } from '@/components/layout'
import Taro, { useRouter } from '@tarojs/taro'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import { Button, OrderStatusTabs, OrderInfoDetail, CustomerServiceButton, ProductDetailModal } from '@/components'
import { PurchaseOrderInfo, PurchaseOrderStatus } from '@/types'
// 以下导入在使用真实 API 时需要
// import { RequestMethod, WechatPayParams } from '@/types'
// import { request } from '@/actions/api'
// import { routes } from '@/data/route'

// 扩展订单类型以包含备注字段
interface ExtendedPurchaseOrderInfo extends PurchaseOrderInfo {
  remark?: string
  paymentStatus?: string
  paymentTime?: string
  totalAmount?: number
  actualAmount?: number
}

// 模拟订单数据
const MOCK_ORDER_DATA: ExtendedPurchaseOrderInfo = {
  id: '12345667789',
  orderNumber: 'wsa17795692h9231230691',
  userId: 'user_123',
  recipeId: 'recipe_456',
  perfumeName: 'CHANEL香奈儿 粉邂逅',
  status: 'pending',
  price: 54700, // 547元 (单位：分)
  imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop',
  description: '包邮香水花朵睛淡香水',
  trackingNumber: '',
  quantity: 1,
  volume: '10ml',
  giftWrap: false,
  receiverName: '朱子萍',
  receiverPhone: '12345667789',
  province: '上海市',
  city: '上海市',
  district: '黄浦区',
  detailAddress: '南京东路100号港汇恒隆广场L1玛黑技术与亨唯保湿',
  postalCode: '200000',
  addressTag: '家',
  createTime: '2025-10-23T14:30:00.000Z',
  updatedAt: '2025-10-23T14:30:00.000Z',
  remark: '备注建议提前协商',
  paymentStatus: '待支付',
  paymentTime: '',
  totalAmount: 547.00,
  actualAmount: 547.00,
  user: {
    id: 'user_123',
    name: '朱子萍',
    email: 'user@example.com'
  }
}

export default function OrderDetail() {
  const router = useRouter()
  const orderId = router.params?.id || ''
  const [order, setOrder] = useState<ExtendedPurchaseOrderInfo | null>(null)
  const [loading, setLoading] = useState(true)

  // 获取订单详情
  useEffect(() => {
    const fetchOrderDetail = async () => {
      // 使用模拟数据
      try {
        setLoading(true)

        // 模拟加载延迟
        await new Promise(resolve => setTimeout(resolve, 500))

        // 使用模拟数据
        setOrder(MOCK_ORDER_DATA)

      } catch (error) {
        console.error('获取订单详情失败', error)
        Taro.showToast({ title: '加载失败', icon: 'none' })
      } finally {
        setLoading(false)
      }
    }

    fetchOrderDetail()

    // 真实 API 调用（已注释）
    /*
    const fetchOrderDetail = async () => {
      if (!orderId) {
        Taro.showToast({ title: '订单ID不存在', icon: 'none' })
        Taro.navigateBack()
        return
      }

      try {
        setLoading(true)
        Taro.showLoading({ title: '加载中...', mask: true })
        
        const res = await request<ExtendedPurchaseOrderInfo>({
          url: routes.launched.getOrderDetail.path.replace(':id', orderId),
          isAuthRequired: true,
          options: { method: 'GET' }
        })
        
        if (res) {
          setOrder(res)
        }
      } catch (error) {
        console.error('获取订单详情失败', error)
        Taro.showToast({ title: '加载失败', icon: 'none' })
      } finally {
        setLoading(false)
        Taro.hideLoading()
      }
    }
    
    fetchOrderDetail()
    */
  }, [orderId])

  // 根据订单状态获取配送信息
  const getDeliveryInfo = (status: PurchaseOrderStatus): { text: string; color: string } => {
    switch (status) {
      case 'pending':
        return { text: '剩余15:00订单自动关闭', color: 'text-orange-500' }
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

  // 格式化时间
  const formatTime = (timeString?: string): string => {
    if (!timeString) return ''
    try {
      const date = new Date(timeString)
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      const hours = String(date.getHours()).padStart(2, '0')
      const minutes = String(date.getMinutes()).padStart(2, '0')
      return `${year}.${month}.${day} ${hours}:${minutes}`
    } catch {
      return timeString
    }
  }
  // 处理支付
  const handlePayment = async () => {
    if (!order) return

    // 模拟支付流程
    try {
      Taro.showLoading({ title: '处理中...', mask: true })

      // 模拟支付延迟
      await new Promise(resolve => setTimeout(resolve, 1000))

      // 模拟支付成功
      Taro.hideLoading()
      Taro.showToast({ title: '支付成功', icon: 'success' })

      // 获取当前时间
      const now = new Date().toISOString()

      // 更新订单状态为已支付
      setOrder({
        ...order,
        status: 'paid',
        paymentStatus: '已支付',
        paymentTime: now
      })

    } catch (error) {
      console.error('支付失败:', error)
      Taro.hideLoading()
      Taro.showToast({ title: '支付失败', icon: 'none' })
    }

    // 真实支付流程（已注释）
    /*
    try {
      Taro.showLoading({ title: '处理中...', mask: true })
      
      // 准备支付参数
      const bodyData = {
        orderId: order.orderNumber,
        body: order.perfumeName,
        totalFee: order.price,
        openid: order.user?.email,
        attach: {
          userId: order.userId,
          orderType: "PURCHASE_PERFUME"
        },
        product_id: order.recipeId
      }
      
      // 获取支付参数
      const wxPayParams = await request<WechatPayParams>({
        url: routes.launched.wepay.path,
        options: {
          method: routes.launched.wepay.method as RequestMethod,
          data: bodyData
        }
      })
      
      if (!wxPayParams) {
        throw new Error('获取支付参数失败')
      }
      
      // 调起微信支付
      const res = await Taro.requestPayment({
        timeStamp: wxPayParams.timeStamp.toString(),
        nonceStr: wxPayParams.nonceStr,
        package: wxPayParams.package,
        paySign: wxPayParams.paySign,
        signType: wxPayParams.signType as 'RSA' | 'MD5'
      })
      
      if (res.errMsg === 'requestPayment:ok') {
        Taro.showToast({ title: '支付成功', icon: 'success' })
        setTimeout(() => {
          Taro.navigateBack()
        }, 1500)
      }
    } catch (error: any) {
      console.error('支付失败:', error)
      if (error.errMsg?.includes('cancel')) {
        Taro.showToast({ title: '已取消支付', icon: 'none' })
      } else {
        Taro.showToast({ title: '支付失败', icon: 'none' })
      }
    } finally {
      Taro.hideLoading()
    }
    */
  }

  if (loading || !order) {
    return (
      <AppContainer
        showNavigation={true}
        navigationConfig={{
          title: '订单详情',
          showBack: true,
          backgroundColor: '#ffffff',
          textColor: '#000000'
        }}
        backgroundColor="#f5f5f5"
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
        backgroundColor: '#ffffff',
        textColor: '#000000'
      }}
      // backgroundColor="#F7F7F5"
      className="bg-[#F7F7F5]"
    >
      <ProductDetailModal
        visible={true}
        onClose={() => {}}
        product={{
          id: order.id,
          name: order.perfumeName,
          brand: order.perfumeName,
          price: order.price,
          imageUrl: order.imageUrl || '',
          description: order.description
        }}
        onConfirm={() => {}}
        onSelectAddress={() => {
          Taro.navigateTo({
            url: '/packageB/address/addAddress?from=orderDetail'
          })
        }}
      />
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
        <View className="bg-white border border-[#D5D5D5] border-solid  mt-2 px-4 py-4 rounded-2xl">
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
                  <Text className="text-gray-400 text-xs">暂无图片</Text>
                </View>
              )}
            </View>

            <View className="flex-1 flex flex-col justify-around">
              <Text className="text-xl text-gray-900 mb-2">
                {order.perfumeName || 'CHANEL香奈儿粉邂逅'}
              </Text>
              <Text className="text-xs text-gray-500 mb-1">
                {order.description || '花香调香水'}
              </Text>
              <View className="space-y-0.5">
                <Text className="text-xs block text-gray-500">
                  x{order.quantity || 1}
                </Text>
                <Text className="text-xs block text-gray-500">
                  {order.volume || '10ml'} 装置瓶
                </Text>
                <Text className="text-xs block text-gray-500">
                  EDP 香水本
                </Text>
                <Text className="text-xs text-gray-500">
                  输液版
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* 订单备注 */}
        <View className="mt-2 px-4 py-4">
          <View className="text-base text-gray-900 font-bold border-b border-gray-200 pb-2 mb-2">
            订单备注
          </View>
          <View className="text-sm text-gray-600">
            {order.remark || '备注建议提前协商'}
          </View>
        </View>

        {/* 订单详情 */}
        <View className="mt-2">
          <OrderInfoDetail
            orderNumber={order.orderNumber}
            createTime={formatTime(order.createTime)}
            paymentStatus={order.paymentStatus}
            paymentTime={order.paymentTime ? formatTime(order.paymentTime) : undefined}
            totalAmount={order.totalAmount}
            actualAmount={order.actualAmount}
          />
        </View>
        <View className="h-8"></View>
      </View>

      {/* 底部支付栏 */}
      <View className="fixed px-4 bottom-0 w-screen flex-shrink-0 left-0 right-0">
        <TabContain>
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
              onClick={handlePayment}
              size="lg"
            >
              继续支付
            </Button>
          </View>
        </TabContain>
      </View>
    </AppContainer>
  )
}
