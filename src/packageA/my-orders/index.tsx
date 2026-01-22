import { View, Text, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useMemo, useCallback, useEffect } from 'react'
import { AppContainer } from '@/components/layout'
import { OrderItem, OrderEmptyState } from '@/components'
import { getOrderList } from '@/business/actions/api_ll'
import { OrderInfo } from '@/types/index_ll'

// 根据新的订单类型重新定义 tabOptions
const BASE_TAB_OPTIONS = [
  { key: 'all', label: '全部' },
  { key: 'experience', label: '喷香体验' },
  { key: 'purchase', label: '整瓶购买' },
  { key: 'paid', label: '已支付' },
  { key: 'completed', label: '已使用' },
  { key: 'cancelled', label: '已取消' }
] as const

type TabKey = typeof BASE_TAB_OPTIONS[number]['key']

export default function MyOrders() {
  const [{ initTab, orderTypeFilter }] = useState(() => {
    const pages = Taro.getCurrentPages()
    const currentPage = pages[pages.length - 1]
    const options = currentPage?.options || {}
    const tab = options.tab as TabKey | undefined
    const resolvedTab: TabKey = (tab && BASE_TAB_OPTIONS.some(t => t.key === tab)) ? tab : 'all'
    const typeFilter = tab === 'experience' || tab === 'purchase' ? tab : null
    const normalizedTab: TabKey = typeFilter && resolvedTab === typeFilter ? 'all' : resolvedTab

    return {
      initTab: normalizedTab,
      orderTypeFilter: typeFilter
    }
  })
  
  const [activeTab, setActiveTab] = useState<TabKey>(initTab)
  const [orders, setOrders] = useState<OrderInfo[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const tabOptions = useMemo(() => {
    return BASE_TAB_OPTIONS.map((tab) => {
      if (tab.key !== 'all') {
        return tab
      }
      if (orderTypeFilter === 'experience') {
        return { ...tab, label: '喷香体验' }
      }
      if (orderTypeFilter === 'purchase') {
        return { ...tab, label: '整瓶购买' }
      }
      return tab
    })
  }, [orderTypeFilter])

  const visibleTabs = useMemo(() => {
    if (!orderTypeFilter) {
      return tabOptions
    }
    if (orderTypeFilter === 'experience') {
      return tabOptions.filter(tab => tab.key !== 'experience' && tab.key !== 'purchase')
    }
    return tabOptions.filter(tab => tab.key !== 'experience' && tab.key !== 'purchase')
  }, [orderTypeFilter, tabOptions])

  useEffect(() => {
    if (!visibleTabs.some(tab => tab.key === activeTab)) {
      setActiveTab('all')
    }
  }, [visibleTabs, activeTab])

  // 加载订单列表
  const loadOrders = useCallback(async (showLoading = true) => {
    try {
      if (showLoading) {
        setIsLoading(true)
      } else {
        setIsRefreshing(true)
      }
      setError(null)
      
      const result = await getOrderList(showLoading)
      setOrders(result || [])
    } catch (err: any) {
      console.error('加载订单列表失败:', err)
      setError(err?.message || '加载订单列表失败')
      setOrders([])
    } finally {
      setIsLoading(false)
      setIsRefreshing(false)
    }
  }, [])

  // 页面加载时获取数据
  useEffect(() => {
    loadOrders(true)
  }, [loadOrders])

  // 刷新数据
  const refresh = useCallback(() => {
    loadOrders(false)
  }, [loadOrders])

  console.log('我的订单页面加载', { orders, isLoading, error })

  // 根据选中的 tab 筛选订单（客户端筛选）
  const filteredOrders = useMemo(() => {
    if (!orders || orders.length === 0) return []

    const matchOrderType = (order: OrderInfo, type: 'experience' | 'purchase') => {
      if (type === 'experience') {
        return order.orderType === 0
      }
      return order.orderType === 1 || order.orderType === 2
    }

    let workingOrders = orders
    if (orderTypeFilter === 'experience' || orderTypeFilter === 'purchase') {
      workingOrders = orders.filter(order => matchOrderType(order, orderTypeFilter))
    }
    
    switch (activeTab) {
      case 'all':
        return workingOrders
      case 'experience':
        // orderType: 0 = 喷香体验订单
        return workingOrders.filter(order => matchOrderType(order, 'experience'))
      case 'purchase':
        // orderType: 1 = AI定制香水购买订单, 2 = 商城购买订单
        return workingOrders.filter(order => matchOrderType(order, 'purchase'))
      case 'completed':
        return workingOrders.filter(order => {
          return order.orderStatus === '已使用' || order.orderStatus === '已完成'
        })
      case 'paid':
        return workingOrders.filter(order => order.orderStatus === '已支付')
      case 'cancelled':
        return workingOrders.filter(order => {
          return order.orderStatus === '已取消' || order.orderStatus === '已退款'
        })
      default:
        return workingOrders
    }
  }, [orders, activeTab, orderTypeFilter])

  const handleTabChange = useCallback((tab: TabKey) => {
    if (!visibleTabs.some(item => item.key === tab)) {
      return
    }
    setActiveTab(tab)
    // 切换tab时不需要重新加载数据，因为已经在前端筛选
  }, [visibleTabs])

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
      <View className="flex items-center gap-1 h-10 bg-white border-solid rounded-full border border-gray-100 mx-4 my-4">
        {visibleTabs.map((tab) => {
          const isActive = activeTab === tab.key
          
          return (
            <View 
              key={tab.key}
              className={`flex-1 h-9 flex items-center justify-center rounded-full transition-all ${
                isActive ? 'shadow-sm' : ''
              }`}
              style={isActive ? { backgroundColor: '#737373' } : {}}
              onClick={() => handleTabChange(tab.key as TabKey)}
            >
              <Text 
                className={`font-medium ${
                  isActive
                    ? 'text-white text-sm' 
                    : 'text-gray-600 text-xs'
                }`}
              >
                {tab.label}
              </Text>
            </View>
          )
        })}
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
        refresherEnabled={true}
        refresherTriggered={isRefreshing}
        onRefresherRefresh={handleRefresh}
      >
        <View className="p-4">
          {isLoading ? (
            <View className="flex justify-center items-center py-8">
              <Text className="text-gray-500 text-sm">加载中...</Text>
            </View>
          ) : filteredOrders && filteredOrders.length > 0 ? (
            <>
              {filteredOrders.map((order) => (
                <OrderItem 
                  key={order.id} 
                  order={order}
                  onRefresh={refresh}
                />
              ))}
            </>
          ) : (
            <OrderEmptyState 
              activeTab={activeTab}
              setActiveTab={(tab: string) => handleTabChange(tab as TabKey)}
            />
          )}
          
          {/* 底部占位空间 */}
          <View className="h-20"></View>
        </View>
      </ScrollView>
    </AppContainer>
  )
} 