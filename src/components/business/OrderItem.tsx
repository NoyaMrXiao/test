import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'

export interface OrderItemProps {
  order: any
  onOrderDetail?: (orderId: string) => void
}

export function OrderItem({ order, onOrderDetail }: OrderItemProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600'
      case 'shipped':
        return 'text-blue-600'
      case 'pending':
        return 'text-orange-600'
      case 'cancelled':
        return 'text-gray-500'
      default:
        return 'text-gray-600'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'experience':
        return 'text-purple-600'
      case 'purchase':
        return 'text-blue-600'
      default:
        return 'text-gray-600'
    }
  }

  const getStatusBgColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100'
      case 'shipped':
        return 'bg-blue-100'
      case 'pending':
        return 'bg-orange-100'
      case 'cancelled':
        return 'bg-gray-100'
      default:
        return 'bg-gray-100'
    }
  }

  return (
    <View className="mb-4">
      <View
        className="bg-bg-secondary rounded-2xl p-4 border border-gray-100 shadow-sm relative cursor-pointer hover:shadow-md active:scale-98 transition-all duration-200"
        onClick={() => {
          Taro.navigateTo({
            url: `/packageA/my-orders/order-detail?id=${order.id}&type=${order.type}`
          })
        }}
      >
        {/* 状态标签 - 右上角 */}
        <View className="absolute top-3 right-3 z-10">
          <View className={`px-3 py-1.5 rounded-full ${getStatusBgColor(order.status)} shadow-sm`}>
            <Text className={`text-xs font-semibold ${getStatusColor(order.status)}`}>
              {order.statusText}
            </Text>
          </View>
        </View>

        <View className="flex items-start gap-3">
          <View className="w-20 h-20 bg-white bg-center bg-no-repeat bg-cover rounded-2xl flex-shrink-0 shadow-sm">
            <Image
              src={order.imageUrl || 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/%E7%8E%AB%E7%91%B0%E7%BB%BF%E8%8C%B6.png'}
              className="w-full h-full object-cover rounded-2xl"
              mode="aspectFill"
              onError={() => {
                console.log('订单图片加载失败')
              }}
            />
          </View>
          <View className="flex-1 flex flex-col gap-1">
            <Text className={`text-sm font-normal ${getTypeColor(order.type)}`}>
              {order.typeText}
            </Text>
            <Text className="text-black text-base font-bold mb-1">
              {order.perfumeName}
            </Text>
            <View className="flex items-center gap-2">
              <Text className="text-gray-500 text-xs font-medium flex-shrink-0">
                订单号：
              </Text>
              <Text className="text-gray-700 text-xs font-mono truncate">
                {order.orderNumber}
              </Text>
            </View>
            <View className="flex items-center gap-2">
              <Text className="text-gray-500 text-xs font-medium flex-shrink-0">
                下单时间：
              </Text>
              <Text className="text-gray-700 text-xs font-mono truncate">
                {order.createTime}
              </Text>
            </View>
            <View className="flex items-center gap-2">
              <Text className="text-gray-500 text-xs font-medium flex-shrink-0">
                订单金额：
              </Text>
              <Text className="text-orange-600 text-base font-bold">
                ¥{order.price/100}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  )
} 