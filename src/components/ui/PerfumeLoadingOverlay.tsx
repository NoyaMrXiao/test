import { View, Text } from '@tarojs/components'

interface PerfumeLoadingOverlayProps {
  /** 是否显示加载页面 */
  visible: boolean
  /** 自定义标题 */
  title?: string
  /** 自定义描述 */
  description?: string
  /** 自定义样式 */
  className?: string
  /** 背景样式 */
  backgroundStyle?: React.CSSProperties
  /** 主内容样式 */
  contentStyle?: React.CSSProperties
}

export default function PerfumeLoadingOverlay({
  visible,
  title = '正在为你调配专属香氛',
  description = '基于你的偏好和个性，AI正在精心调配一款独特的香氛配方，这需要一点时间...',
  className = '',
  backgroundStyle = {},
  contentStyle = {}
}: PerfumeLoadingOverlayProps) {
  if (!visible) {
    return null
  }

  return (
    <View 
      className={`fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center ${className}`}
      style={backgroundStyle}
    >
      {/* 背景装饰 */}
      <View className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-amber-50" />
      
      {/* 主内容区域 */}
      <View 
        className="relative z-10 flex flex-col items-center justify-center px-8"
        style={contentStyle}
      >
        {/* 加载动画 */}
        <View className="relative mb-8">
          {/* 外圈旋转 */}
          <View className="w-24 h-24 border-4 border-purple-200 border-t-purple-500 rounded-full animate-spin" />
          {/* 内圈旋转 */}
          <View 
            className="absolute inset-2 w-20 h-20 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin" 
            style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} 
          />
          {/* 中心点 */}
          <View className="absolute inset-4 w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
            <Text className="text-white text-2xl">🌸</Text>
          </View>
        </View>

        {/* 标题 */}
        <Text className="text-2xl font-bold text-gray-800 mb-4 text-center">
          {title}
        </Text>

        {/* 描述 */}
        <Text className="text-gray-600 text-center leading-relaxed mb-8 max-w-sm">
          {description}
        </Text>

        {/* 进度提示 */}
        <View className="flex flex-col items-center space-y-3">
          <View className="flex items-center space-x-2">
            <View className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
            <Text className="text-sm text-gray-500">分析你的香氛偏好</Text>
          </View>
          <View className="flex items-center space-x-2">
            <View 
              className="w-2 h-2 bg-pink-400 rounded-full animate-pulse" 
              style={{ animationDelay: '0.5s' }} 
            />
            <Text className="text-sm text-gray-500">匹配最适合的香调</Text>
          </View>
          <View className="flex items-center space-x-2">
            <View 
              className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" 
              style={{ animationDelay: '1s' }} 
            />
            <Text className="text-sm text-gray-500">生成专属配方</Text>
          </View>
        </View>

        {/* 装饰元素 */}
        <View className="absolute top-10 left-10 w-8 h-8 bg-purple-200/30 rounded-full animate-float" />
        <View 
          className="absolute top-20 right-16 w-6 h-6 bg-pink-200/40 rounded-full animate-float" 
          style={{ animationDelay: '1s' }} 
        />
        <View 
          className="absolute bottom-20 left-16 w-4 h-4 bg-amber-200/50 rounded-full animate-float" 
          style={{ animationDelay: '2s' }} 
        />
        <View 
          className="absolute bottom-10 right-10 w-10 h-10 bg-purple-100/60 rounded-full animate-float" 
          style={{ animationDelay: '0.5s' }} 
        />
      </View>
    </View>
  )
} 