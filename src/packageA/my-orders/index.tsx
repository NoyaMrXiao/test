import { View, Text, ScrollView } from '@tarojs/components'
import { useState, useMemo, useCallback } from 'react'
import { AppContainer } from '@/components/layout'
import { OrderItem, OrderEmptyState } from '@/components'
import { routes } from '@/data/route'
import { usePaginatedData } from '@/usehooks/usePageData'
import { RequestMethod } from '@/types'

// 根据新的订单类型重新定义 tabOptions
const tabOptions = [
  { key: 'all', label: '全部' },
  { key: 'experience', label: '喷香体验' },
  { key: 'purchase', label: '香水购买' },
  { key: 'completed', label: '已完成' },
  { key: 'cancelled', label: '已取消' }
] as const

type TabKey = typeof tabOptions[number]['key']

export default function MyOrders() {
  const [activeTab, setActiveTab] = useState<TabKey>('all')

  // 使用分页数据加载
  const { 
    data: orders, 
    pagination, 
    error, 
    refresh, 
    loadMore 
  } = usePaginatedData<any>({
    url: routes.launched.ordersAll.path,
    method: routes.launched.ordersAll.method as RequestMethod,
    pageSize: 20,
    initialPage: 1,
    pageName: 'my-orders',
    isAuthRequired: true,
    postData: {
      // 可以根据tab类型添加筛选参数
    }
  })

  console.log('我的订单页面加载', { orders, pagination, error })

  // 根据选中的 tab 筛选订单（客户端筛选，适用于小数据量）
  const filteredOrders = useMemo(() => {
    if (!orders) return []
    
    switch (activeTab) {
      case 'all':
        return orders
      case 'experience':
        return orders.filter(order => order.type === 'experience')
      case 'purchase':
        return orders.filter(order => order.type === 'purchase')
      case 'completed':
        return orders.filter(order => 
          order.status === 'completed' || 
          order.status === 'delivered'
        )
      case 'cancelled':
        return orders.filter(order => 
          order.status === 'cancelled' || 
          order.status === 'refunded'
        )
      default:
        return orders
    }
  }, [orders, activeTab])

  const handleTabChange = useCallback((tab: TabKey) => {
    setActiveTab(tab)
    // 切换tab时重置分页并刷新数据
    refresh()
  }, [refresh])

  // 处理滚动到底部加载更多
  const handleScrollToLower = useCallback(() => {
    if (pagination.hasMore && !pagination.isLoading) {
      console.log('滚动到底部，加载更多订单')
      loadMore()
    }
  }, [pagination.hasMore, pagination.isLoading, loadMore])

  // 处理下拉刷新
  const handleRefresh = useCallback(() => {
    console.log('下拉刷新订单列表')
    refresh()
  }, [refresh])

  return (
    <AppContainer
      showNavigation={true} 
      navigationConfig={{
        title: '我的订单',
        showBack: true,
        textColor: '#000000',
      }}
    >
      {/* Tab切换栏 */}
      <View className="bg-bg-secondary border-b border-gray-200">
        <View className="flex px-4">
          {tabOptions.map((tab) => (
            <View
              key={tab.key}
              className={`relative flex-1 text-center py-4 cursor-pointer transition-all duration-200 ${
                activeTab === tab.key ? '' : 'hover:bg-gray-50'
              }`}
              onClick={() => handleTabChange(tab.key as TabKey)}
            >
              <Text className={`text-sm font-medium transition-colors duration-200 ${
                activeTab === tab.key ? 'text-blue-600' : 'text-gray-600'
              }`}>
                {tab.label}
              </Text>
              
              {/* 激活指示器 */}
              {activeTab === tab.key && (
                <View className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-blue-600 rounded-full" />
              )}
            </View>
          ))}
        </View>
      </View>

      {/* 订单列表 - 滚动组件 */}
      <ScrollView
        className=""
        style={{ height: '80vh' }}
        scrollY
        enhanced
        bounces={false}
        showScrollbar={false}
        enableBackToTop
        onScrollToLower={handleScrollToLower}
        refresherEnabled={true}
        refresherTriggered={pagination.isRefreshing}
        onRefresherRefresh={handleRefresh}
      >
        <View className="p-4">
          {filteredOrders && filteredOrders.length > 0 ? (
            <>
              {filteredOrders.map((order) => (
                <OrderItem 
                  key={order.id} 
                  order={order} 
                />
              ))}
              
              {/* 加载更多状态 */}
              {pagination.isLoading && (
                <View className="flex justify-center items-center py-4">
                  <Text className="text-gray-500 text-sm">加载中...</Text>
                </View>
              )}
              
              {/* 没有更多数据提示 */}
              {!pagination.hasMore && filteredOrders.length > 0 && (
                <View className="flex justify-center items-center py-4">
                  <Text className="text-gray-400 text-sm">没有更多订单了</Text>
                </View>
              )}
            </>
          ) : (
            <OrderEmptyState 
              activeTab={activeTab}
              setActiveTab={(tab: string) => setActiveTab(tab as TabKey)}
            />
          )}
          
          {/* 底部占位空间 */}
          <View className="h-20"></View>
        </View>
      </ScrollView>
    </AppContainer>
  )
} 