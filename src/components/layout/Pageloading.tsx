import { View, Text } from "@tarojs/components"
import { Loading } from "@/components/ui/Loading"

interface PageLoadingProps {
  type?: 'loading' | 'error' | 'empty' | 'success'
  title?: string
  subtitle?: string
  onRetry?: () => void
  showIcon?: boolean
  className?: string
}

export default function PageLoading({
  type = 'loading',
  title,
  subtitle,
  onRetry,
  showIcon = true,
  className = ''
}: PageLoadingProps) {
  const getDefaultTitle = () => {
    switch (type) {
      case 'loading':
        return title || '加载中...'
      case 'error':
        return title || '加载失败'
      case 'empty':
        return title || '暂无数据'
      case 'success':
        return title || '加载完成'
      default:
        return title || '加载中...'
    }
  }

  const getDefaultSubtitle = () => {
    switch (type) {
      case 'loading':
        return subtitle || '请稍候'
      case 'error':
        return subtitle || '网络异常，请检查网络连接'
      case 'empty':
        return subtitle || '当前没有相关数据'
      case 'success':
        return subtitle || ''
      default:
        return subtitle || '请稍候'
    }
  }

  const renderIcon = () => {
    if (!showIcon) return null

    switch (type) {
      case 'loading':
        return (
          <View className="mb-4">
            <Loading size="lg" type="neon-ring" variant="neon" />
          </View>
        )
      case 'error':
        return (
          <View className="w-16 h-16 mb-4 bg-red-100 rounded-full flex items-center justify-center">
            <Text className="text-2xl text-red-500">⚠️</Text>
          </View>
        )
      case 'empty':
        return (
          <View className="w-16 h-16 mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <Text className="text-2xl text-gray-400">📭</Text>
          </View>
        )
      case 'success':
        return (
          <View className="w-16 h-16 mb-4 bg-green-100 rounded-full flex items-center justify-center">
            <Text className="text-2xl text-green-500">✅</Text>
          </View>
        )
      default:
        return null
    }
  }

  return (
    <View className={`flex-1 flex flex-col items-center justify-center p-8 ${className}`}>
      {renderIcon()}
      
      <Text className="text-lg font-medium text-gray-900 mb-2 text-center">
        {getDefaultTitle()}
      </Text>
      
      {getDefaultSubtitle() && (
        <Text className="text-sm text-gray-500 mb-6 text-center max-w-xs">
          {getDefaultSubtitle()}
        </Text>
      )}
      
      {type === 'error' && onRetry && (
        <View 
          className="px-6 py-3 bg-accent-blue rounded-lg active:opacity-80"
          onClick={onRetry}
        >
          <Text className="text-white font-medium">重新加载</Text>
        </View>
      )}
    </View>
  )
}

// 便捷的加载状态组件
export function LoadingState({ title, subtitle }: { title?: string; subtitle?: string }) {
  return <PageLoading type="loading" title={title} subtitle={subtitle} />
}

// 便捷的错误状态组件
export function ErrorState({ 
  title, 
  subtitle, 
  onRetry 
}: { 
  title?: string
  subtitle?: string
  onRetry?: () => void 
}) {
  return <PageLoading type="error" title={title} subtitle={subtitle} onRetry={onRetry} />
}

// 便捷的空数据状态组件
export function EmptyState({ 
  title, 
  subtitle 
}: { 
  title?: string
  subtitle?: string 
}) {
  return <PageLoading type="empty" title={title} subtitle={subtitle} />
}

// 便捷的成功状态组件
export function SuccessState({ 
  title, 
  subtitle 
}: { 
  title?: string
  subtitle?: string 
}) {
  return <PageLoading type="success" title={title} subtitle={subtitle} />
}