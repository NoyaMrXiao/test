import { View, Text, Button, Image } from '@tarojs/components'
import { navigateTo } from '@tarojs/taro'
import { AppContainer } from '../../components/layout'
import { UserProfileCard, OrderSummaryCard } from '../../components'
import { checkRight } from '../../assets'
import { usePageData } from '@/usehooks'
import { routes } from '@/data/route'
import { RequestMethod } from '@/types'
import { defaultUserInfo, settingItems } from '@/data/myPageData'
import { OrderStatsInfo } from '@/types'

export default function My() {
  const { data: orderStats} = usePageData<OrderStatsInfo>({
    url: routes.launched.ordersStats.path,
    method: routes.launched.ordersStats.method as RequestMethod,
    pageName: 'my'
  })

  console.log('orderStats', orderStats)



  // 跳转到订单页面
  const handleOrderNavigation = () => {
    navigateTo({ url: '/packageA/my-orders/index' })
  }

  // 根据订单状态跳转
  const handleOrderStatusNavigation = (status: string) => {
    navigateTo({
      url: `/packageA/my-orders/index?status=${status}`
    })
  }


  if (!orderStats) {
    return null
  }

  return (
    <AppContainer
      showNavigation={true}
      navigationConfig={{
        title: '我的',
        showBack: true,
        textColor: '#000000'
      }}
    >
      <View className="flex flex-col h-screen">
        {/* 内容区域 */}
        <View className="space-y-6 pt-6 pr-4 pb-6 pl-4">

          {/* 用户个人信息卡片 */}
          <UserProfileCard
            userInfo={defaultUserInfo}
          />

          {/* 订单统计卡片 */}
          <OrderSummaryCard 
            orderStats={orderStats}
            onViewAll={handleOrderNavigation}
            onOrderClick={handleOrderStatusNavigation}
          />

          {/* 服务与设置 */}
          <View className="bg-bg-secondary rounded-xl border border-gray-200 overflow-hidden shadow-sm">
            {settingItems.map((item, index) => (
              item.openType === 'contact' ? (
                // 联系客服使用 Button 组件
                <Button
                  openType="contact"
                  key={item.id}
                  className={`flex items-center justify-between w-full px-0 py-0 bg-transparent border-none text-left ${index < settingItems.length - 1 ? 'border-b border-gray-100' : ''
                    }`}
                  hoverClass="none"
                  style={{
                    backgroundColor: 'transparent',
                    border: 'none',
                    borderRadius: '0',
                    fontSize: 'inherit',
                    lineHeight: 'inherit',
                    padding: '0'
                  }}
                >
                  <View className="flex items-center justify-between w-full px-4 py-4 active:bg-gray-50 transition-colors">
                    <View className="flex items-center gap-3">
                      <View className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                        <Image src={item.icon} className="w-5 h-5" />
                      </View>
                      <View className="flex-1">
                        <Text className="text-gray-900 text-base font-medium">{item.title}</Text>
                        {item.description && (
                          <Text className="text-gray-500 text-sm mt-1">{item.description}</Text>
                        )}
                      </View>
                    </View>
                    <View className="w-6 h-6 flex items-center justify-center">
                      <Image src={checkRight} className="w-4 h-4 opacity-60" />
                    </View>
                  </View>
                </Button>
              ) : (
                // 其他项目使用 View 组件
                <View
                  key={item.id}
                  className={`flex items-center justify-between px-4 py-4 active:bg-gray-50 transition-colors cursor-pointer ${index < settingItems.length - 1 ? 'border-b border-gray-100' : ''
                    }`}
                  onClick={() => { }}
                >
                  <View className="flex items-center gap-3">
                    <View className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                      <Image src={item.icon} className="w-5 h-5" />
                    </View>
                    <View className="flex-1">
                      <Text className="text-gray-900 text-base font-medium">{item.title}</Text>
                      {item.description && (
                        <Text className="text-gray-500 text-sm mt-1">{item.description}</Text>
                      )}
                    </View>
                  </View>
                  <View className="w-6 h-6 flex items-center justify-center">
                    <Image src={checkRight} className="w-4 h-4 opacity-60" />
                  </View>
                </View>
              )
            ))}
          </View>

          {/* 底部占位空间 */}
          <View className="h-4"></View>
        </View>
      </View>
    </AppContainer>
  )
} 