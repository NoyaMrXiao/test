import { View } from '@tarojs/components'

interface BirdIconProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export default function BirdIcon({ className = '', size = 'md' }: BirdIconProps) {
  const sizeClasses = {
    sm: 'w-6 h-5',
    md: 'w-8 h-6',
    lg: 'w-12 h-9'
  }

  return (
    <View className={`relative ${sizeClasses[size]} ${className}`}>
      {/* 香水瓶图标 */}
      <View className="w-full h-full relative">
        {/* 瓶身 */}
        <View className="w-full h-full bg-gradient-to-b from-accent-blue-30 to-accent-green-30 rounded-t-lg rounded-b-md relative shadow-sm">
          {/* 瓶盖 */}
          <View className="w-3/4 h-1/4 bg-accent-blue rounded-t-lg absolute -top-1/4 left-1/8"></View>
          
          {/* 瓶身装饰 */}
          <View className="absolute top-1/8 left-1/8 right-1/8 h-1/2 bg-gradient-to-b from-accent-blue-20 to-accent-green-20 rounded-md"></View>
          
          {/* 喷雾器 */}
          <View className="absolute -top-1/6 left-1/2 transform -translate-x-1/2">
            <View className="w-1/2 h-1/6 bg-accent-blue rounded-full"></View>
            <View className="w-1/6 h-1/3 bg-accent-green rounded-full absolute -top-1/3 left-1/2 transform -translate-x-1/2"></View>
          </View>
        </View>
        
        {/* 香氛分子 */}
        <View className="absolute -top-1/4 left-1/4 w-1/6 h-1/6 bg-accent-blue-40 rounded-full animate-pulse"></View>
        <View className="absolute -top-1/6 right-1/4 w-1/8 h-1/8 bg-accent-green-40 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></View>
      </View>
    </View>
  )
} 