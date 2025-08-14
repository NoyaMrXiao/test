import { View } from '@tarojs/components'

interface LoginIllustrationProps {
  className?: string
}

export default function LoginIllustration({ className = '' }: LoginIllustrationProps) {
  return (
    <View className={`relative ${className}`}>
              {/* 背景圆形 */}
        <View className="w-64 h-64 bg-gradient-to-br from-accent-blue-20 to-accent-green-20 rounded-full flex items-center justify-center relative overflow-hidden shadow-lg">
          {/* 星星装饰 */}
          <View className="absolute top-4 left-4 w-3 h-3 bg-accent-blue-40 rounded-full animate-pulse"></View>
          <View className="absolute top-8 left-8 w-2 h-2 bg-accent-green-40 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></View>
          <View className="absolute top-6 right-6 w-2.5 h-2.5 bg-accent-blue-30 rounded-full animate-pulse" style={{animationDelay: '1s'}}></View>
        
                    {/* 香水瓶和喷雾效果 */}
            <View className="flex items-center justify-center relative">
              {/* 香水瓶 */}
              <View className="relative">
                {/* 瓶身 */}
                <View className="w-16 h-24 bg-gradient-to-b from-accent-blue-30 to-accent-green-30 rounded-t-3xl rounded-b-xl relative shadow-xl">
                  {/* 瓶盖 */}
                  <View className="w-10 h-5 bg-accent-blue rounded-t-3xl absolute -top-5 left-3 shadow-md">
                    <View className="w-6 h-2 bg-accent-blue-60 rounded-full absolute top-1 left-2"></View>
                  </View>
                  
                  {/* 瓶身装饰 */}
                  <View className="absolute top-3 left-2 right-2 h-16 bg-gradient-to-b from-accent-blue-20 to-accent-green-20 rounded-xl"></View>
                  
                  {/* 瓶身标签 */}
                  <View className="absolute top-8 left-3 right-3 h-3 bg-white/90 rounded-full shadow-sm"></View>
                  <View className="absolute top-12 left-3 right-3 h-1 bg-accent-blue/70 rounded-full"></View>
                  <View className="absolute top-16 left-3 right-3 h-2 bg-accent-green/60 rounded-full"></View>
                  
                  {/* 瓶底装饰 */}
                  <View className="absolute bottom-2 left-3 right-3 h-1 bg-accent-blue/50 rounded-full"></View>
                </View>
                
                {/* 喷雾器 */}
                <View className="absolute -top-7 left-1/2 transform -translate-x-1/2">
                  <View className="w-8 h-3 bg-accent-blue rounded-full shadow-md"></View>
                  <View className="w-3 h-5 bg-accent-green rounded-full absolute -top-5 left-1/2 transform -translate-x-1/2 shadow-sm"></View>
                  <View className="w-1 h-2 bg-accent-blue-60 rounded-full absolute -top-7 left-1/2 transform -translate-x-1/2"></View>
                </View>
                
                {/* 喷雾效果 */}
                <View className="absolute -top-10 left-1/2 transform -translate-x-1/2">
                  <View className="w-10 h-10 bg-gradient-to-b from-accent-blue-20 to-accent-green-20 rounded-full animate-pulse opacity-60"></View>
                  <View className="w-8 h-8 bg-gradient-to-b from-accent-blue-30 to-accent-green-30 rounded-full animate-pulse absolute top-1 left-1 opacity-40" style={{animationDelay: '0.5s'}}></View>
                  <View className="w-6 h-6 bg-gradient-to-b from-accent-blue-40 to-accent-green-40 rounded-full animate-pulse absolute top-2 left-2 opacity-30" style={{animationDelay: '1s'}}></View>
                </View>
              </View>
              
              {/* 香氛分子 */}
              <View className="absolute top-4 left-4 w-2 h-2 bg-accent-blue-40 rounded-full animate-float"></View>
              <View className="absolute top-8 right-6 w-1.5 h-1.5 bg-accent-green-40 rounded-full animate-float" style={{animationDelay: '1s'}}></View>
              <View className="absolute bottom-8 left-6 w-1 h-1 bg-accent-blue-30 rounded-full animate-float" style={{animationDelay: '2s'}}></View>
              <View className="absolute bottom-4 right-4 w-1.5 h-1.5 bg-accent-green-30 rounded-full animate-float" style={{animationDelay: '1.5s'}}></View>
              <View className="absolute top-12 left-8 w-1 h-1 bg-accent-blue-50 rounded-full animate-float" style={{animationDelay: '0.5s'}}></View>
              <View className="absolute top-16 right-8 w-1.5 h-1.5 bg-accent-green-50 rounded-full animate-float" style={{animationDelay: '2.5s'}}></View>
              <View className="absolute bottom-12 right-8 w-1 h-1 bg-accent-blue-40 rounded-full animate-float" style={{animationDelay: '1.8s'}}></View>
              <View className="absolute bottom-16 left-8 w-1.5 h-1.5 bg-accent-green-40 rounded-full animate-float" style={{animationDelay: '0.8s'}}></View>
            </View>
      </View>
    </View>
  )
} 