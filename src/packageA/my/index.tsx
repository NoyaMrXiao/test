import { View, Text, Image } from '@tarojs/components'
import { Button } from '../../components/ui/Button'
import { navigateTo, useLoad, useDidShow, } from '@tarojs/taro'
import { AppContainer } from '../../components/layout'
import { UserProfileCard, OrderSummaryCard } from '../../components'
import { checkRight } from '../../assets'
import { usePageData } from '@/usehooks'
import { routes } from '@/data/route'
import { RequestMethod } from '@/types'
import { settingItems } from '@/data/myPageData'
import { OrderStatsInfo } from '@/types'
import { useUserInfo } from '@/usehooks/useUser'
import Taro from '@tarojs/taro'
import { QIYE_WX } from '@/data/config'
import { handleOpenCustomerService } from '@/actions/util'

export default function My() {
  const { data: orderStats } = usePageData<OrderStatsInfo>({
    url: routes.launched.ordersStats.path,
    method: routes.launched.ordersStats.method as RequestMethod,
    pageName: 'my'
  })

  console.log('orderStats', orderStats)

  // 使用本地存储的用户数据
  const { user, refreshUser } = useUserInfo()

  // 页面显示时刷新用户信息（从其他页面返回时）
  useDidShow(() => {
    refreshUser()
    console.log('页面显示，刷新用户信息', user)
  })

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
      {/* 内容区域 */}
      <View className="space-y-6 pt-6 pr-4 pb-6 pl-4">

        {/* 用户个人信息卡片 */}
        <UserProfileCard
          userInfo={
            {
              name: user?.name || '',
              signature: user?.signature || '',
              avatarUrl: user?.avatar || '',
              level: user?.level || 1
            }
          }
        />

        {/* 订单统计卡片 */}
        <OrderSummaryCard
          orderStats={orderStats}
          onViewAll={handleOrderNavigation}
          onOrderClick={handleOrderStatusNavigation}
        />

        {/* 服务与设置 */}
        <View className="bg-bg-secondary rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <View className="px-4 py-3 border-b border-gray-100">
            <Text className="text-gray-600 text-sm font-medium">服务与设置</Text>
          </View>
          {settingItems.map((item, index) => (
            <View
              key={item.id}
              className={`relative ${index < settingItems.length - 1 ? 'border-b border-gray-100' : ''}`}
            >
              {item.openType === 'contact' ? (
                // 联系客服使用自定义 Button 组件
                <View
                  onClick={handleOpenCustomerService}
                  className="w-full h-auto p-0 m-0 rounded-none shadow-none hover:bg-gray-50"
                  style={{
                    border: 'none',
                    outline: 'none',
                    background: 'transparent',
                    boxShadow: 'none'
                  }}
                >
                  <View className="flex items-center justify-between w-full px-4 py-4">
                    <View className="flex items-center gap-3">
                      <View className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center shadow-sm">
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
                </View>
              ) : (
                // 其他项目使用 View 组件
                <View
                  className="flex items-center justify-between w-full px-4 py-4 active:bg-gray-50 transition-colors duration-200 cursor-pointer"
                  onClick={() => {
                    if (item.path) {
                      Taro.navigateTo({ url: item.path })
                    }
                  }}
                >
                  <View className="flex items-center gap-3">
                    <View className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center shadow-sm">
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
              )}
            </View>
          ))}
        </View>

        {/* 底部占位空间 */}
        <View className="h-4"></View>
      </View>
    </AppContainer>
  )
} 