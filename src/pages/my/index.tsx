import { View, Text, Image, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { trackEvent } from '@/actions/api'
import { empty, fullIcon, onboardIcon, checkRight } from '@/assets'
import { edit } from '@/assets'
import { useUserInfo } from '@/usehooks/useUser'
import { CustomTabBar } from '@/components/layout'

interface OrderItem {
  id: string
  title: string
  image: string
  date: string
}

export default function My() {
  const { user } = useUserInfo()
  
  // 默认头像
  const defaultAvatar = 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/avatar-default.png'
  
  // 获取用户信息，如果不存在则使用默认值
  const displayName = user?.name || '未设置昵称'
  const displaySignature = user?.signature || '未设置签名'
  const displayAvatar = user?.avatar || defaultAvatar

  // 模拟订单数据
  const orderList: OrderItem[] = []

  const handleEditProfile = () => {
    Taro.vibrateShort()
    trackEvent('点击编辑个人信息')
    Taro.navigateTo({
      url: '/pages/my/edit'
    })
  }

  const handleOrderTypeClick = (type: 'purchase' | 'experience', label: string) => {
    Taro.vibrateShort()
    trackEvent('点击订单类型', {
      eventProperties: { type: label }
    })
    Taro.navigateTo({
      url: `/packageA/my-orders/index?tab=${type}`
    })
  }


  return (
    <
    >
      <ScrollView
        scrollY
        className="h-screen"
      >
        {/* 顶部用户信息区域 */}
        <View className="relative flex flex-col justify-end z-10 h-56 bg-bg-primary px-6 pt-16 pb-8">
        {/* 用户头像和信息 */}
        <View className="flex pb-4 flex-row items-center">
          <Image
            src={displayAvatar}
            className="w-16 h-16 rounded-full border-2 border-solid border-white/30"
            mode="aspectFill"
          />
          <View className="ml-4 flex-1">
            <Text className="text-text-primary text-xl block mb-1">{displayName}</Text>
            <View className="flex flex-row items-center gap-2">
              <Text className="text-text-primary text-base">{displaySignature}</Text>
              <View onClick={handleEditProfile}>
                <Image src={edit} className="w-4 h-4" mode="scaleToFill" />
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* 订单卡片区域 */}
      <View className="-mt-6">
        <View className="relative px-4 z-50 bg-white rounded-t-lg py-4">
          {/* 订单状态快捷入口 */}
          <View className="flex flex-col items-start">
            <Text className='text-lg font-bold mb-3'>
              订单
            </Text>

            <View 
              className="flex flex-row items-center justify-between w-full py-2 active:opacity-80 transition-opacity"
              onClick={() => handleOrderTypeClick('purchase', '整瓶购买订单')}
            >
              <View className="flex items-center gap-2">
                <Image src={fullIcon} className="w-4 h-4" mode="scaleToFill" />
                <Text className="text-text-secondary text-sm">整瓶购买订单</Text>
              </View>
              <Image src={checkRight} className="w-4 h-4" mode="scaleToFill" />
            </View>
            <View 
              className="flex flex-row items-center justify-between w-full py-2 active:opacity-80 transition-opacity"
              onClick={() => handleOrderTypeClick('experience', '现场体验订单')}
            >
              <View className="flex items-center gap-2">
                <Image src={onboardIcon} className="w-4 h-4" mode="scaleToFill" />
                <Text className="text-text-secondary text-sm">现场体验订单</Text>
              </View>
              <Image src={checkRight} className="w-4 h-4" mode="scaleToFill" />
            </View>
          </View>
        </View>
      </View>

      {/* 订单列表 */}
      <View className="px-4 mt-4 pb-24">
        {orderList.length > 0 ? (
          <View className="grid grid-cols-2 gap-3">
            {orderList.map((order) => (
              <View
                key={order.id}
                className="bg-white rounded-md overflow-hidden active:scale-98 transition-transform"
                onClick={() => {
                  Taro.vibrateShort()
                  Taro.navigateTo({
                    url: `/packageA/my-orders/order-detail?id=${order.id}`
                  })
                }}
              >
                <Image
                  src={order.image}
                  className="w-full h-40"
                  mode="aspectFill"
                />
                <View className="p-3">
                  <Text className="text-black text-sm font-bold block mb-1">
                    {order.title}
                  </Text>
                  <Text className="text-gray-400 text-xs block">
                    {order.date}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View className="flex flex-col items-center justify-center py-16 px-6">
            <Image
              src={empty}
              className="w-32 h-32 mb-6 opacity-60"
              mode="aspectFit"
            />
            <Text className="text-text-secondary text-base mb-2 block">
              暂无订单记录
            </Text>
            <Text className="text-text-tertiary text-xs text-center block mb-6">
              快去选购你的专属香氛吧
            </Text>
            <View
              className="bg-primary px-8 py-3 rounded-full active:scale-95 transition-transform"
              onClick={() => {
                Taro.vibrateShort()
                trackEvent('空状态-去逛逛')
                Taro.switchTab({ url: '/pages/products/index' })
              }}
            >
              <Text className="text-white text-sm block">
                去逛逛
              </Text>
            </View>
          </View>
        )}
      </View>
      </ScrollView>
      <CustomTabBar />
    </>
  )
}