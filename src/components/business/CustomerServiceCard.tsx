import { View, Text } from '@tarojs/components'
import { Button } from '@/components/ui/Button'
import { handleCallCustomerService, handleOpenCustomerService } from '@/business/actions/util'

export interface CustomerServiceCardProps {
  /** 卡片标题 */
  title?: string
  /** 卡片描述 */
  description?: string
  /** 是否显示在线客服按钮 */
  showOnlineService?: boolean
  /** 是否显示电话客服按钮 */
  showPhoneService?: boolean
  /** 自定义样式类名 */
  className?: string
  /** 在线客服点击回调 */
  onOnlineServiceClick?: () => void
  /** 电话客服点击回调 */
  onPhoneServiceClick?: () => void
}

/**
 * 客服信息卡片组件
 * 用于展示客服联系方式和提供联系入口
 */
export function CustomerServiceCard({
  title = '有问题？联系客服',
  description = '如果您对订单有任何疑问或需要帮助，我们的客服团队随时为您服务',
  showOnlineService = true,
  showPhoneService = true,
  className = '',
  onOnlineServiceClick,
  onPhoneServiceClick
}: CustomerServiceCardProps) {
  
  const handleOnlineService = () => {
    if (onOnlineServiceClick) {
      onOnlineServiceClick()
    } else {
      handleOpenCustomerService()
    }
  }

  const handlePhoneService = () => {
    if (onPhoneServiceClick) {
      onPhoneServiceClick()
    } else {
      handleCallCustomerService()
    }
  }

  return (
    <View className={`bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100 shadow-sm ${className}`}>
      <View className="flex items-center gap-3 mb-3">
        <View className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
          <Text className="text-white text-sm">💬</Text>
        </View>
        <Text className="text-black text-base font-bold">{title}</Text>
      </View>
      
      <Text className="text-gray-600 text-sm mb-4 leading-relaxed">
        {description}
      </Text>
      
      <View className="flex gap-3">
        {showOnlineService && (
          <Button
            className="flex-1 h-10 bg-blue-600 text-white text-sm font-bold rounded-lg border-none hover:bg-blue-700 active:scale-95 transition-all duration-200"
            openType="contact"
            onClick={handleOnlineService}
          >
            在线客服
          </Button>
        )}
        
        {showPhoneService && (
          <Button
            className="flex-1 h-10 bg-gray-200 text-gray-800 text-sm font-bold rounded-lg border-none hover:bg-gray-300 active:scale-95 transition-all duration-200"
            onClick={handlePhoneService}
          >
            电话客服
          </Button>
        )}
      </View>
    </View>
  )
}

