import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { request } from '@/actions/api'
import { routes } from '@/data/route'
import { RequestMethod } from '@/types'
import { Button } from '@/components'
import { trackEvent } from '@/actions/api'
import { formatTime } from '@/utils/dateUtils'

export interface OrderItemProps {
  order: any
  onOrderDetail?: (orderId: string) => void
  onRefresh?: () => void
}

export function OrderItem({ order, onRefresh }: OrderItemProps) {
  
  // 状态码到文字的映射
  const getStatusText = (status: number | string): string => {
    // 如果已经是文字，直接返回
    if (typeof status === 'string') {
      return status
    }
    
    // 状态码映射
    const statusMap: Record<number, string> = {
      0: '待支付',
      1: '待支付',
      2: '已支付',
      3: '已发货',
      4: '已完成',
      5: '已取消',
      6: '已退款',
      7: '退款中'
    }
    
    return statusMap[status] || '未知状态'
  }


  // 处理继续支付
  const handleContinuePayment = () => {
    Taro.vibrateShort()
    trackEvent('订单卡片-继续支付', {
      eventProperties: {
        orderId: order.id,
        orderType: order.type
      }
    })

    const recipeId = order.recipeId || order.recipe?.id || '1'
    Taro.navigateTo({
      url: `/packageA/order-confirm/index?orderId=${order.id}&recipeId=${recipeId}`
    })
  }

  // 处理确认收货
  const handleConfirmDelivery = async () => {
    Taro.vibrateShort()
    trackEvent('订单卡片-确认收货', {
      eventProperties: {
        orderId: order.id,
        orderType: order.type
      }
    })

    try {
      Taro.showLoading({ title: '处理中...', mask: true })

      let apiPath = ''
      if (order.type === 'purchase' || order.type === '香水购买') {
        apiPath = routes.launched.ordersPurchaseShipping.path.replace(':id', order.id)
      } else {
        // 体验订单使用状态更新接口
        apiPath = routes.launched.ordersExperienceStatus.path.replace(':id', order.id)
      }

      await request({
        url: apiPath,
        isAuthRequired: true,
        options: {
          method: 'PUT' as RequestMethod,
          data: {
            status: 'delivered' // 或 'completed'
          }
        }
      })

      Taro.hideLoading()
      Taro.showToast({
        title: '确认收货成功',
        icon: 'success'
      })

      // 刷新订单列表
      if (onRefresh) {
        setTimeout(() => {
          onRefresh()
        }, 1000)
      }
    } catch (error) {
      console.error('确认收货失败:', error)
      Taro.hideLoading()
      Taro.showToast({
        title: '确认收货失败',
        icon: 'none'
      })
    }
  }

  // 处理再来一单
  const handleReorder = () => {
    Taro.vibrateShort()
    trackEvent('订单卡片-再来一单', {
      eventProperties: {
        orderId: order.id,
        orderType: order.type,
        perfumeName: order.perfumeName
      }
    })

    // 如果订单有 recipeId，跳转到产品详情页
    const recipeId = order.recipeId || order.recipe?.id
    if (recipeId) {
      Taro.navigateTo({
        url: `/packageB/product/index?id=${recipeId}`
      })
    } else {
      // 如果没有 recipeId，跳转到产品列表页
      Taro.switchTab({
        url: '/pages/products/index'
      })
    }
  }

  // 判断是否显示按钮
  const shouldShowButton = (status: string) => {
    return status === 'pending' || status === 'shipped' || status === 'completed'
  }

  return (
    <View className="py-4 border-b border-border-secondary border-solid">
      {/* 订单类型、状态和日期信息栏 */}
      <View className="flex flex-row items-start justify-between mb-2 px-4">
        <View className="flex flex-col gap-1">
          <Text className={`text-sm font-medium`}>
            {order.orderTypeLabel || order.typeText || (order.orderType === 0 ? '喷香体验' : order.orderType === 1 ? 'AI定制购买' : order.orderType === 2 ? '商城购买' : order.type === 'experience' ? '喷香体验' : order.type === 'purchase' ? '香水购买' : '订单')}
          </Text>
          <Text className="text-gray-500 text-xs">
            {formatTime(order.createTime)}
          </Text>
        </View>
        <Text className={`text-sm font-medium`}>
          {order.orderStatus || getStatusText(order.status) || order.statusText || order.status}
        </Text>
      </View>

      <View
        className="rounded-2xl px-4 relative cursor-pointer hover:shadow-md active:scale-98 transition-all duration-200"
        onClick={() => {
          // 根据 orderType 确定跳转类型
          let orderTypeParam = order.type
          if (order.orderType !== undefined) {
            if (order.orderType === 0) {
              orderTypeParam = 'experience'
            } else if (order.orderType === 1 || order.orderType === 2) {
              orderTypeParam = 'purchase'
            }
          }
          Taro.navigateTo({
            url: `/packageB/order-detail/index?id=${order.id}&type=${orderTypeParam || 'purchase'}`
          })
        }}
      >
        <View className="flex items-start gap-3">
          <View className="w-20 h-20 bg-white bg-center bg-no-repeat bg-cover  flex-shrink-0 shadow-sm">
            <Image
              src={order.productImage || order.imageUrl || 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/%E7%8E%AB%E7%91%B0%E7%BB%BF%E8%8C%B6.png'}
              className="w-full h-full object-cover"
              mode="aspectFill"
              onError={() => {
                console.log('订单图片加载失败')
              }}
            />
          </View>
          <View className="flex-1 flex flex-col gap-1">
            <Text className="text-black text-base font-bold block">
              {order.productName || order.perfumeName}
            </Text>
            {order.subtitle && (
              <Text className="text-gray-500 text-xs block">
                {order.subtitle}
              </Text>
            )}
            <View className="flex items-center gap-2">
              <Text className="text-gray-500 text-xs font-medium flex-shrink-0">
                订单金额：
              </Text>
              <Text className="text-base font-bold">
                ¥{order.price || (order.payAmount ? (order.payAmount / 100).toFixed(2) : '0.00')}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* 按钮区域 */}
      {(() => {
        // 获取状态值（支持数字和字符串）
        const statusValue = typeof order.status === 'number' 
          ? getStatusText(order.status) 
          : (order.orderStatus || order.status)
        
        const isPending = statusValue === '待支付' || statusValue === 'pending'
        const isShipped = statusValue === '已发货' || statusValue === 'shipped'
        const isCompleted = statusValue === '已完成' || statusValue === 'completed'
        
        if (isPending || isShipped || isCompleted) {
          return (
            <View
              className="flex flex-row justify-end gap-3 mt-3 px-4"
              onClick={(e) => {
                // 阻止事件冒泡到订单卡片
                if (e && e.stopPropagation) {
                  e.stopPropagation()
                }
              }}
            >
              {isPending && (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleContinuePayment}
                >
                  继续支付
                </Button>
              )}

              {isShipped && (
                <Button
                  variant="success"
                  size="sm"
                  onClick={handleConfirmDelivery}
                >
                  确认收货
                </Button>
              )}

              {isCompleted && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleReorder}
                >
                  再来一单
                </Button>
              )}
            </View>
          )
        }
        return null
      })()}
    </View>
  )
} 