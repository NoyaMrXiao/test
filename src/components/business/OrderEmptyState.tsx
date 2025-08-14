import { View, Text, Image } from '@tarojs/components'
import { empty } from '@/assets'

export interface OrderEmptyStateProps {
    activeTab: string
    setActiveTab: (tab: string) => void
    className?: string
}

export function OrderEmptyState({ activeTab, setActiveTab, className = '' }: OrderEmptyStateProps) {
    const getEmptyStateConfig = () => {
        switch (activeTab) {
            case 'experience':
                return {
                    icon: '🌸',
                    title: '暂无喷香体验',
                    description: '还没有喷香体验记录，快来体验专属香氛吧',
                    actionText: '开始喷香体验',
                    actionUrl: '/pages/ai-chat/index'
                }
            case 'purchase':
                return {
                    icon: '🛍️',
                    title: '暂无购买记录',
                    description: '还没有香水购买记录，发现你的专属香氛',
                    actionText: '去选购香水',
                    actionUrl: '/pages/ai-chat/index'
                }
            case 'completed':
                return {
                    icon: '✅',
                    title: '暂无已完成订单',
                    description: '还没有已完成的订单记录',
                    actionText: '查看全部订单',
                    actionUrl: '/packageA/my-orders/index'
                }
            case 'cancelled':
                return {
                    icon: '❌',
                    title: '暂无已取消订单',
                    description: '还没有已取消的订单记录',
                    actionText: '查看全部订单',
                    actionUrl: '/packageA/my-orders/index'
                }
            default:
                return {
                    icon: '📦',
                    title: '暂无订单',
                    description: '你还没有任何订单记录，开始你的香氛之旅吧',
                    actionText: '去定制香水',
                    actionUrl: '/pages/ai-chat/index'
                }
        }
    }

    const config = getEmptyStateConfig()

    return (
        <View className={`text-center py-12 ${className}`}>
            {/* IP形象区域 */}
            <View className="relative mb-6">
                <Image
                    src={empty}
                    className="w-1/2 object-contain"
                    mode="widthFix"
                />
            </View>

            {/* 标题和描述 */}
            <Text className="text-black block text-lg font-bold mb-2">{config.title}</Text>

            {/* 操作按钮 */}
            <View
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-bold rounded-lg cursor-pointer hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 text-center active:scale-95 shadow-md mx-4"
            // 查看所有订单
                onClick={() => {setActiveTab('all')}}
            >
                <Text className="text-white text-sm font-bold">{config.actionText}</Text>
            </View>

            {/* 底部装饰 */}
            <View className="mt-6 flex justify-center gap-2">
                <View className="w-2 h-2 bg-blue-400 rounded-full opacity-60"></View>
                <View className="w-2 h-2 bg-purple-400 rounded-full opacity-60"></View>
                <View className="w-2 h-2 bg-indigo-400 rounded-full opacity-60"></View>
            </View>
        </View>
    )
} 