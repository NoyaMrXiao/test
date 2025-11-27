import { View, Text, Image } from '@tarojs/components'
import { empty, empty1 } from '@/assets'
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
                    src={empty1}
                    className="w-1/2 object-contain"
                    mode="widthFix"
                />
            </View>
            <View className='text-center mb-16'>
                {/* 标题和描述 */}
                <Text className="text-text-primary block text-sm font-base mb-1">这里空空的～</Text>
                <Text className="text-text-primary block text-sm font-base">你的第一瓶香水在等你带回家</Text>
            </View>

            {/* 操作按钮 */}
            <View className='flex justify-center'>
                <Button
                    variant='outline'
                    size='md'
                    className='border-black mx-auto text-base px-8 text-black'
                >
                    去选购香水
                </Button>
            </View>
        </View>
    )
} 