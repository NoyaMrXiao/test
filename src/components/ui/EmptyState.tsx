import { View, Text, Image } from '@tarojs/components'
import { navigateTo } from '@tarojs/taro'

export interface EmptyStateProps {
  icon?: string
  title: string
  description: string
  actionText?: string
  actionUrl?: string
  onAction?: () => void
  className?: string
}

export function EmptyState({
  icon = '📦',
  title,
  description,
  actionText,
  actionUrl,
  onAction,
  className = ''
}: EmptyStateProps) {
  const handleAction = () => {
    if (onAction) {
      onAction()
    } else if (actionUrl) {
      navigateTo({ url: actionUrl })
    }
  }

  return (
    <View className={`text-center  px-10 py-16 ${className}`}>
      <Image src={icon} className="w-full" mode="widthFix" />
      <Text className="text-black block text-lg font-bold mb-2">{title}</Text>
      <Text className="text-gray-500  text-sm mb-6">{description}</Text>
      {actionText && (
        <View
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-bold rounded-lg cursor-pointer hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 text-center active:scale-95 shadow-md"
          onClick={handleAction}
        >
          <Text className="text-white text-sm font-bold">{actionText}</Text>
        </View>
      )}
    </View>
  )
} 