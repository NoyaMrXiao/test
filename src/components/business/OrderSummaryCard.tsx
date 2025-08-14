import { View, Text, Image } from '@tarojs/components'
import { navigateTo } from '@tarojs/taro'
import { cart, checkRight } from '@/assets'
import { OrderStatsInfo } from '@/types'

export interface OrderSummaryCardProps {
  orderStats: OrderStatsInfo
  onViewAll?: () => void
  onOrderClick?: (status : string) => void
  className?: string
}

export function OrderSummaryCard({ 
  orderStats, 
  onViewAll, 
  onOrderClick,
  className = '' 
}: OrderSummaryCardProps)   {
  
  const handleViewAllClick = () => {
    if (onViewAll) {
      onViewAll()
    } else {
      navigateTo({ url: '/packageA/my-orders/index' })
    }
  }

  const handleOrderItemClick = (status: string) => {
    if (onOrderClick) {
      onOrderClick(status)
    } else {
      navigateTo({ url: '/packageA/my-orders/index' })
    }
  }

  const orderItems = [
    {
      status: 'pending',
      count: orderStats.totalExperienceOrders,
      label: '待使用',
      color: 'text-orange-500'
    },
    {
      status: 'experience',
      count: orderStats.totalExperienceOrders,
      label: '喷香体验',
      color: 'text-blue-500'
    },
    {
      status: 'purchase',
      count: orderStats.totalPurchaseOrders,
      label: '香水购买',
      color: 'text-purple-500'
    },
    {
      status: 'completed',
      count: orderStats.totalExperienceOrders,
      label: '已完成',
      color: 'text-green-500'
    }
  ]

  return (
    <View className={`bg-bg-secondary rounded-xl border border-gray-200 overflow-hidden ${className}`}>
      {/* 标题栏 */}
      <View className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <View className="flex items-center gap-2">
          <Image src={cart} className="w-6 h-6" mode="scaleToFill" />
          <Text className="text-base font-medium text-black">我的订单</Text>
        </View>
        <View
          className="flex items-center gap-1 active:bg-gray-100 px-2 py-1 rounded-md"
          onClick={handleViewAllClick}
        >
          <Text className="text-sm text-gray-600">查看全部</Text>
          <Image src={checkRight} className="w-4 h-4" mode="scaleToFill" />
        </View>
      </View>

      {/* 订单统计 */}
      <View className="grid grid-cols-4 divide-x divide-gray-100">
        {orderItems.map((item) => (
          <View
            key={item.status}
            className="text-center py-4 active:bg-gray-50"
            onClick={() => handleOrderItemClick(item.status)}
          >
            <Text className={`text-lg  block font-medium ${item.color} mb-1`}>
              {item.count}
            </Text>
            <Text className="text-xs text-gray-600">{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  )
} 