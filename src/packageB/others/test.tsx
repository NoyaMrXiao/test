import { View, Text, Image, Swiper, SwiperItem } from '@tarojs/components'
import { Button, Card } from '@/components/ui'
import { useState } from 'react'

// 导入图标
import orderIcon from '@/assets/icons/order.svg'
import giftIcon from '@/assets/icons/gift.svg'
import cartIcon from '@/assets/icons/cart.svg'
import userIcon from '@/assets/icons/user.svg'
import homeIcon from '@/assets/icons/icon-home.svg'

export default function Test() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleLogin = () => {
    setIsLoggedIn(true)
  }

  return (
    <View className="relative min-h-screen bg-black overflow-hidden">
      {/* 状态栏 */}
      <View className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-5 pt-3 pb-2 bg-transparent">
        <Text className="text-base font-semibold text-white drop-shadow-lg">9:41</Text>
        <View className="flex items-center gap-1.5">
          <View className="w-5 h-3 bg-white rounded-sm relative">
            <View className="absolute left-0.5 bottom-0.5 w-0.5 h-1.5 bg-gray-800 rounded-sm"></View>
            <View className="absolute left-1.5 bottom-0.5 w-0.5 h-2 bg-gray-800 rounded-sm"></View>
          </View>
          <View className="w-5 h-3 bg-white rounded-sm relative">
            <View className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-2 border-2 border-gray-800 border-t-0 rounded-b-md"></View>
          </View>
          <View className="w-5 h-3 bg-white rounded-sm relative">
            <View className="absolute left-0.5 top-0.5 w-3.5 h-2 border border-gray-800 rounded-sm"></View>
            <View className="absolute right-0.5 top-1 w-0.5 h-1 bg-gray-800 rounded-r-sm"></View>
          </View>
        </View>
      </View>

      {/* 香氛配方轮播 */}
      <View className="absolute inset-0 z-10">
        <Swiper 
          className="w-full h-3/4"
          indicatorDots={true}
          indicatorColor="rgba(255, 255, 255, 0.3)"
          indicatorActiveColor="rgba(255, 255, 255, 0.8)"
          autoplay={true}
          interval={3000}
          circular={true}
        >
          <SwiperItem>
            <View className="relative w-full h-full">
              <Image 
                src="https://odefonts.oss-cn-shanghai.aliyuncs.com/static/3%E5%8F%B7%E6%9F%A0%E6%AA%AC%E6%9F%91%E6%A9%98.png?w=800&h=1200&fit=crop" 
                className="w-full h-full object-cover"
                mode="aspectFill"
              />
              <View className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"></View>
              <View className="absolute top-8 left-4 right-4">
                <Text className="block text-2xl font-bold text-white drop-shadow-lg mb-2">东方好 爱情果</Text>
                <Text className="block text-sm text-white/90 drop-shadow-md">荔枝香氛配方</Text>
              </View>
            </View>
          </SwiperItem>
          
          <SwiperItem>
            <View className="relative w-full h-full">
              <Image 
                src="https://odefonts.oss-cn-shanghai.aliyuncs.com/static/be%20delicious.png" 
                className="w-full h-full object-cover"
                mode="aspectFill"
              />
              <View className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"></View>
              <View className="absolute top-8 left-4 right-4">
                <Text className="block text-2xl font-bold text-white drop-shadow-lg mb-2">ROMAN HOLIDAY</Text>
                <Text className="block text-sm text-white/90 drop-shadow-md">牛油果香氛配方</Text>
              </View>
            </View>
          </SwiperItem>
          
          <SwiperItem>
            <View className="relative w-full h-full">
              <Image 
                src="https://odefonts.oss-cn-shanghai.aliyuncs.com/static/%E7%8E%AB%E7%91%B0%E7%BB%BF%E8%8C%B6.png" 
                className="w-full h-full object-cover"
                mode="aspectFill"
              />
              <View className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"></View>
              <View className="absolute top-8 left-4 right-4">
                <Text className="block text-2xl font-bold text-white drop-shadow-lg mb-2">夏日清新</Text>
                <Text className="block text-sm text-white/90 drop-shadow-md">柠檬香氛配方</Text>
              </View>
            </View>
          </SwiperItem>
        </Swiper>
        {/* 轮播图底部渐变蒙版 */}
        <View className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black via-black/80 to-transparent z-10"></View>
      </View>

      {/* 主要内容区域 */}
      <View className="relative z-20 pt-[70%] px-5 pb-24 min-h-screen flex flex-col gap-6">
        {/* 品牌标语 */}
        <View className="text-center mb-5">
          <Text className="block text-lg font-semibold text-white/90 drop-shadow-md leading-relaxed">
            看得见的新鲜，源自琅枝的精挑细选
          </Text>
        </View>
      </View>

      {/* 底部功能区域 */}
      <View className="fixed bottom-20 left-0 right-0 z-30 px-5">
        {/* 功能卡片区域 */}
        <View className="flex w-full gap-2 mb-5">
          <Card variant="glass" className="flex-1 backdrop-blur-xl bg-white/15 border border-white/20">
            <View className="flex flex-col items-center gap-2 text-center">
              <View className="w-8 h-8 flex items-center justify-center bg-white/20 rounded-lg">
                <Image src={orderIcon} className="w-4 h-4 filter brightness-0 invert" />
              </View>
              <View>
                <Text className="block text-sm font-semibold text-white mb-0.5">我送出的</Text>
                <Text className="block text-xs text-white/80">多笔订单进行中</Text>
              </View>
            </View>
          </Card>

          <Card variant="glass" className="flex-1 backdrop-blur-xl bg-white/15 border border-white/20">
            <View className="flex flex-col items-center gap-2 text-center">
              <View className="w-8 h-8 flex items-center justify-center bg-white/20 rounded-lg">
                <Image src={giftIcon} className="w-4 h-4 filter brightness-0 invert" />
              </View>
              <View>
                <Text className="block text-sm font-semibold text-white mb-0.5">优惠券</Text>
                <Text className="block text-xs text-white/80">更多优惠活动</Text>
              </View>
            </View>
          </Card>

          <Card variant="glass" className="flex-1 backdrop-blur-xl bg-white/15 border border-white/20">
            <View className="flex flex-col items-center gap-2 text-center">
              <View className="w-8 h-8 flex items-center justify-center bg-white/20 rounded-lg">
                <Image src={cartIcon} className="w-4 h-4 filter brightness-0 invert" />
              </View>
              <View>
                <Text className="block text-sm font-semibold text-white mb-0.5">我收到的</Text>
                <Text className="block text-xs text-white/80">多笔订单进行中</Text>
              </View>
            </View>
          </Card>
        </View>

        {/* 用户状态区域 */}
        <View className="text-center mb-5">
          <Text className="block text-base text-white mb-4 drop-shadow-md">
            {isLoggedIn ? '下午好，琅枝用户' : '下午好，未登录'}
          </Text>
          
          {!isLoggedIn && (
            <Button 
              variant="success" 
              size="lg" 
              fullWidth 
              onClick={handleLogin}
              className="bg-gradient-to-r from-green-400 to-green-600 border-none shadow-lg shadow-green-400/30"
            >
              授权登录
            </Button>
          )}
        </View>
      </View>

      {/* 底部导航栏 */}
      <View className="fixed bottom-0 left-0 right-0 bg-black/95 backdrop-blur-xl border-t border-white/10 flex py-2 z-30">
        <View className="flex-1 flex flex-col items-center gap-1 py-2 transition-all duration-300 text-green-500">
          <View className="w-6 h-6 flex items-center justify-center">
            <Image src={homeIcon} className="w-5 h-5 filter brightness-0 invert sepia saturate-5 hue-rotate-80" />
          </View>
          <Text className="text-xs font-medium">首页</Text>
        </View>
        <View className="flex-1 flex flex-col items-center gap-1 py-2 transition-all duration-300 text-gray-500">
          <View className="w-6 h-6 flex items-center justify-center text-xl">📂</View>
          <Text className="text-xs font-medium">分类</Text>
        </View>
        <View className="flex-1 flex flex-col items-center gap-1 py-2 transition-all duration-300 text-gray-500">
          <View className="w-6 h-6 flex items-center justify-center">
            <Image src={orderIcon} className="w-5 h-5 filter brightness-0 invert" />
          </View>
          <Text className="text-xs font-medium">订单</Text>
        </View>
        <View className="flex-1 flex flex-col items-center gap-1 py-2 transition-all duration-300 text-gray-500">
          <View className="w-6 h-6 flex items-center justify-center">
            <Image src={userIcon} className="w-5 h-5 filter brightness-0 invert" />
          </View>
          <Text className="text-xs font-medium">我的</Text>
        </View>
      </View>
    </View>
  )
}