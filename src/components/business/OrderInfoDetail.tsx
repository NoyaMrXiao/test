import { View, Text } from '@tarojs/components'
import { PurchaseOrderStatus } from '@/types'

export interface OrderInfoItem {
  label: string
  value: string
  valueClassName?: string
}

export interface OrderInfoDetailProps {
  /** 订单号 */
  orderNumber: string
  /** 下单时间 */
  createTime: string
  /** 支付状态 */
  paymentStatus?: string
  /** 支付时间 */
  paymentTime?: string
  /** 商品总额（元） */
  totalAmount?: number
  /** 实付款（元） */
  actualAmount?: number
  /** 自定义信息项 */
  customItems?: OrderInfoItem[]
  /** 自定义样式类名 */
  className?: string
}

/**
 * 订单详情信息组件
 * 用于显示订单的详细信息
 */
export function OrderInfoDetail({
  orderNumber,
  createTime,
  paymentStatus,
  paymentTime,
  totalAmount,
  actualAmount,
  customItems = [],
  className = ''
}: OrderInfoDetailProps) {

  // 格式化价格
  const formatPrice = (price?: number): string => {
    if (price === undefined) return '0.00'
    return price.toFixed(2)
  }

  // 构建信息项列表
  const infoItems: OrderInfoItem[] = [
    { label: '订单号', value: orderNumber },
    { label: '下单时间', value: createTime },
    ...(paymentStatus ? [{ label: '支付状态', value: paymentStatus }] : []),
    ...(paymentTime ? [{ label: '支付时间', value: paymentTime }] : []),
    ...(totalAmount !== undefined ? [{
      label: '商品总额',
      value: `¥${formatPrice(totalAmount)}`,
      valueClassName: 'text-gray-900'
    }] : []),
    ...(actualAmount !== undefined ? [{
      label: '实付款',
      value: `¥${formatPrice(actualAmount)}`,
      valueClassName: 'text-red-600 font-semibold'
    }] : []),
    ...customItems
  ]

  return (
    <View className={` px-4 py-4 ${className}`}>
      <View className="text-base text-gray-900 font-bold border-b border-border-secondary pb-2 mb-2">
        订单信息
      </View>
      <View className="space-y-3">
        {infoItems.map((item, index) => (
          <View key={index} className="flex justify-between items-center">
            <Text className="text-xs text-text-secondary">{item.label}</Text>
            <Text className={`text-xs ${item.valueClassName || 'text-gray-900'}`}>
              {item.value}
            </Text>
          </View>
        ))}
      </View>
    </View>
  )
}

