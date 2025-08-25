import { View, Text, Image } from '@tarojs/components'
import { useLoad, useRouter } from '@tarojs/taro'
import { useState } from 'react'
import { AppContainer } from '@/components/layout'
import { request } from '@/actions/api'
import { routes } from '@/data/route'
import Taro from '@tarojs/taro'
import { ExperienceOrderInfo, PurchaseOrderInfo, ExperienceOrderStatus, PurchaseOrderStatus } from '@/types'
import { Button } from '@/components'

export default function OrderDetail() {
  const router = useRouter()
  const orderId = router.params?.id || '1'
  const [order, setOrder] = useState<ExperienceOrderInfo | PurchaseOrderInfo | null>(null)

  useLoad(() => {
    const fetchOrderDetail = async () => {
      try {
        Taro.showLoading({
          title: '加载中...',
          mask: true
        })
        const res = await request({
          url: router.params?.type === 'experience' ? routes.launched.getExperienceOrderDetail.path.replace(':id', orderId) : routes.launched.getOrderDetail.path.replace(':id', orderId),
          isAuthRequired: true,
          options: {
            method: 'GET'
          }
        })
        console.log('res', res)
        if (res) {
          setOrder(res as ExperienceOrderInfo | PurchaseOrderInfo)
        }
      } catch (error) {
        console.error('获取订单详情失败', error)
      } finally {
        Taro.hideLoading()
      }
    }
    fetchOrderDetail()
  })

  // 判断是否为购买订单
  const isPurchaseOrder = (order: ExperienceOrderInfo | PurchaseOrderInfo | null): order is PurchaseOrderInfo => {
    return order !== null && 'quantity' in order
  }

  // 获取订单类型文本
  const getOrderTypeText = (order: ExperienceOrderInfo | PurchaseOrderInfo | null): string => {
    if (!order) return ''
    return isPurchaseOrder(order) ? '香水购买' : '喷香体验'
  }

  // 获取状态文本
  const getStatusText = (status: ExperienceOrderStatus | PurchaseOrderStatus | string): string => {
    const statusMap = {
      // 体验订单状态
      pending: '待支付',
      confirmed: '已确认',
      inProgress: '进行中',
      completed: '已完成',
      cancelled: '已取消',
      // 购买订单状态
      paid: '已支付',
      processing: '处理中',
      shipped: '已发货',
      delivered: '已送达',
      refunded: '已退款'
    }
    return statusMap[status as keyof typeof statusMap] || status
  }

  // 格式化时间
  const formatTime = (timeString: string): string => {
    try {
      const date = new Date(timeString)
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      const hours = String(date.getHours()).padStart(2, '0')
      const minutes = String(date.getMinutes()).padStart(2, '0')
      return `${year}-${month}-${day} ${hours}:${minutes}`
    } catch (error) {
      return timeString
    }
  }

  // 格式化价格
  const formatPrice = (price: number): string => {
    return price.toString().includes('.') ? price.toFixed(2) : price.toString()
  }

  // 获取收货地址文本
  const getAddressText = (order: ExperienceOrderInfo | PurchaseOrderInfo | null): string => {
    if (!order || !isPurchaseOrder(order)) return ''

    const parts = [
      order.receiverName,
      order.receiverPhone,
      order.province,
      order.city,
      order.district,
      order.detailAddress,
      order.postalCode,
      order.addressTag
    ].filter(Boolean)

    return parts.join(' ')
  }


  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
      case 'delivered':
        return 'text-green-600'
      case 'shipped':
        return 'text-blue-600'
      case 'pending':
      case 'confirmed':
      case 'paid':
        return 'text-orange-600'
      case 'cancelled':
      case 'refunded':
        return 'text-gray-500'
      case 'inProgress':
      case 'processing':
        return 'text-purple-600'
      default:
        return 'text-gray-600'
    }
  }

  const getStepStatus = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500'
      case 'current':
        return 'bg-blue-500'
      default:
        return 'bg-gray-300'
    }
  }

  return (
    <AppContainer
      showNavigation={true}
      navigationConfig={{
        title: '订单详情',
        showHomeAndBack: true,
        textColor: '#000000',
      }}
    >
      <View className="">
        {/* 订单信息 */}
        <View className="p-4">
          <View className="bg-bg-secondary rounded-xl p-4 border border-gray-200 shadow-sm">
            <View className="flex items-center justify-between mb-4">
              <Text className="text-black text-lg font-bold">订单信息</Text>
              <View className={`px-3 py-1 rounded-full text-xs font-medium ${isPurchaseOrder(order)
                ? 'bg-blue-100 text-blue-600'
                : 'bg-purple-100 text-purple-600'
                }`}>
                {getOrderTypeText(order)}
              </View>
            </View>

            {/* 香水信息 */}
            <View className="flex gap-4 mb-4 p-3 bg-gray-50 rounded-lg">
              <View className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={order?.imageUrl || ''}
                  className="w-full h-full object-cover"
                  mode="aspectFill"
                  onError={() => {
                    console.log('香水图片加载失败')
                  }}
                />
              </View>
              <View className="flex-1">
                <Text className="text-black text-base font-bold mb-1">{order?.perfumeName}</Text>
                <Text className="text-gray-600 text-sm">{order?.description}</Text>
              </View>
            </View>

            <View className="space-y-3">
              <View className="flex justify-between">
                <Text className="text-gray-500 text-sm">订单编号</Text>
                <Text className="text-black text-sm">{order?.orderNumber}</Text>
              </View>
              <View className="flex justify-between">
                <Text className="text-gray-500 text-sm">创建时间</Text>
                <Text className="text-black text-sm">{formatTime(order?.createTime || '')}</Text>
              </View>
              <View className="flex justify-between">
                <Text className="text-gray-500 text-sm">订单金额</Text>
                <Text className="text-blue-600 text-sm font-bold">¥{formatPrice((order?.price || 0) / 100)}</Text>
              </View>

              {/* 购买订单特有信息 */}
              {isPurchaseOrder(order) && (
                <View className="flex justify-between">
                  <Text className="text-gray-500 text-sm">购买信息</Text>
                  <Text className="text-black text-sm">
                    {order.quantity} 瓶{order.volume ? ` · ${order.volume}` : ''}
                  </Text>
                </View>
              )}

              <View className="flex justify-between items-center">
                <Text className="text-gray-500 text-sm">订单状态</Text>
                <Text className={`text-sm font-bold ${getStatusColor(order?.status || '')}`}>
                  {getStatusText(order?.status || '')}
                </Text>
              </View>

              {/* 购买订单特有信息 */}
              {isPurchaseOrder(order) && order.receiverName && order.receiverPhone && (
                <View className="flex justify-between">
                  <Text className="text-gray-500 text-sm">收货人</Text>
                  <Text className="text-black text-sm">{order.receiverName} · {order.receiverPhone}</Text>
                </View>
              )}

              {isPurchaseOrder(order) && order.province && (
                <View className="flex justify-between">
                  <Text className="text-gray-500 text-sm">收货地址</Text>
                  <Text className="text-black text-sm text-right max-w-48">
                    {[order.province, order.city, order.district, order.detailAddress].filter(Boolean).join(' ')}
                  </Text>
                </View>
              )}

              {isPurchaseOrder(order) && order.trackingNumber && (
                <View className="flex justify-between">
                  <Text className="text-gray-500 text-sm">物流单号</Text>
                  <Text className="text-black text-sm">{order.trackingNumber}</Text>
                </View>
              )}
            </View>
          </View>
        </View>

        {/* 物流信息 (仅购买订单显示) */}
        {isPurchaseOrder(order) && order?.status === 'shipped' && (
          <View className="p-4">
            <View className="bg-bg-secondary rounded-xl p-4 border border-gray-200 shadow-sm">
              <Text className="text-black text-lg font-bold mb-3">物流信息</Text>
              {order?.shippingSteps?.map((step, index) => (
                <View key={index} className="flex items-center gap-3 mb-3 last:mb-0">
                  <View className={`w-3 h-3 rounded-full ${getStepStatus(step.status)}`}></View>
                  <View className="flex-1">
                    <Text className="text-black text-sm font-medium">{step.step}</Text>
                    {step.time && (
                      <Text className="text-gray-500 text-xs">{step.time}</Text>
                    )}
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* 客服信息块 */}
        <View className="p-4">
          <View className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100 shadow-sm">
            <View className="flex items-center gap-3 mb-3">
              <View className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <Text className="text-white text-sm">💬</Text>
              </View>
              <Text className="text-black text-base font-bold">有问题？联系客服</Text>
            </View>
            <Text className="text-gray-600 text-sm mb-4 leading-relaxed">
              如果您对订单有任何疑问或需要帮助，我们的客服团队随时为您服务
            </Text>
            <View className="flex gap-3">
              <Button
                className="flex-1 h-10 bg-blue-600 text-white text-sm font-bold rounded-lg border-none hover:bg-blue-700 active:scale-95 transition-all duration-200"
                openType="contact"
              >
                在线客服
              </Button>
              <Button
                className="flex-1 h-10 bg-gray-200 text-gray-800 text-sm font-bold rounded-lg border-none hover:bg-gray-300 active:scale-95 transition-all duration-200"
                onClick={() => {
                  Taro.showToast({
                    title: '客服电话：400-123-4567',
                    icon: 'none',
                    duration: 3000
                  })
                }}
              >
                电话客服
              </Button>
            </View>
          </View>
        </View>

        {/* 底部占位空间 */}
        <View className="h-20"></View>
      </View>
    </AppContainer>
  )
} 