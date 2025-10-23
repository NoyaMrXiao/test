import { View, Text } from '@tarojs/components'
import { PurchaseOrderStatus } from '@/types'

export interface OrderStatusTab {
  key: string
  label: string
}

export interface OrderStatusTabsProps {
  /** 当前订单状态 */
  currentStatus: PurchaseOrderStatus | string
  /** 状态标签配置 */
  tabs?: OrderStatusTab[]
  /** 自定义样式类名 */
  className?: string
}

// 默认订单状态标签配置
const DEFAULT_STATUS_TABS: OrderStatusTab[] = [
  { key: 'pending', label: '待付款' },
  { key: 'paid', label: '待发货' },
  { key: 'shipped', label: '待收货' },
  { key: 'completed', label: '已完成' }
]

/**
 * 订单状态标签组件
 * 用于显示订单的不同状态阶段
 */
export function OrderStatusTabs({
  currentStatus,
  tabs = DEFAULT_STATUS_TABS,
  className = ''
}: OrderStatusTabsProps) {
  
  // 获取当前状态索引
  const getCurrentStatusIndex = (status: PurchaseOrderStatus | string): number => {
    const statusMap: { [key: string]: number } = {
      'pending': 0,
      'paid': 1,
      'confirmed': 1,
      'processing': 1,
      'shipped': 2,
      'delivered': 3,
      'completed': 3,
      'cancelled': -1,
      'refunded': -1
    }
    return statusMap[status] ?? 0
  }

  const currentStatusIndex = getCurrentStatusIndex(currentStatus)

  return (
    <View className={`flex mt-7 items-center justify-around h-12 bg-white border rounded-full border-gray-100 ${className}`}>
      {tabs.map((tab, index) => {
        const isActive = index === currentStatusIndex
        const isPassed = index < currentStatusIndex
        
        return (
          <View key={tab.key} className="flex flex-col items-center flex-1">
            <View 
              className={`h-12 px-6 flex items-center justify-center rounded-full transition-all whitespace-nowrap ${
                isActive
                  ? 'shadow-sm' 
                  : ''
              }`}
              style={isActive ? { backgroundColor: '#737373' } : {}}
            >
              <Text 
                className={`text-base ${
                  isActive
                    ? 'text-white font-semibold' 
                    : isPassed
                    ? 'text-gray-500 font-medium'
                    : 'text-black/75 text-xs font-normal'
                }`}
                style={{ whiteSpace: 'nowrap' }}
              >
                {tab.label}
              </Text>
            </View>
          </View>
        )
      })}
    </View>
  )
}

