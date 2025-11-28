import { View, Text, Image } from '@tarojs/components'
import { empty1 } from '@/assets'
import { Button } from '../ui/Button'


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
                    title: '暂无已使用订单',
                    description: '还没有已使用的订单记录',
                    actionText: '查看全部订单',
                    actionUrl: '/packageA/my-orders/index'
                }
            case 'paid':
                return {
                    icon: '💳',
                    title: '暂无已支付订单',
                    description: '当前没有已支付的订单，快去下单吧',
                    actionText: '查看订单',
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

    const { icon, title, description, actionText } = getEmptyStateConfig()

    return (
        <View className={`text-center py-12 ${className}`}>
            {/* IP形象区域 */}
            <View className="relative mb-6">
                <Image
                    src={empty1}
                    className="w-1/2 object-contain"
                    mode="widthFix"
                />
            </View>
            <View className='text-center mb-16'>
                {/* 标题和描述 */}
                <Text className="text-3xl mb-3">{icon}</Text>
                <Text className="text-text-primary block text-base font-semibold mb-1">{title}</Text>
                <Text className="text-text-primary block text-sm font-base">{description}</Text>
            </View>

            {/* 操作按钮 */}
            <View className='flex justify-center'>
                <Button
                    variant='outline'
                    size='md'
                    className='border-black mx-auto text-base px-8 text-black'
                    onClick={() => setActiveTab('all')}
                >
                    {actionText}
                </Button>
            </View>
        </View>
    )
} 