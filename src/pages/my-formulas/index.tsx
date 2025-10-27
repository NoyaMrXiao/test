import { useState, useCallback, useMemo } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { AppContainer } from '../../components/layout'
import { FormulaCard } from '../../components/business/FormulaCard'
import { useUserRecipesData } from '@/usehooks/usePageData'
import { RecipeSummary } from '@/types'
import { useTabHeight } from '@/usehooks/useTabHeight'
import { useNavBarInfo } from '@/usehooks/useNavHeight'
import { trackEvent } from '@/actions/api'

export default function MyFormulas() {
  const { 
    data: recipes, 
    pagination, 
    error, 
    refresh, 
    loadMore 
  } = useUserRecipesData({
    pageSize: 20,
    initialPage: 1,
    pageName: 'MyFormulas'
  })
  
  // 获取tab栏高度和导航栏信息
  const tabBarHeight = useTabHeight()
  const { statusBarHeight } = useNavBarInfo()
  
  Taro.useDidShow(() => {
    refresh()
    trackEvent('进入到我的配方页')
  })

  // 计算ScrollView的高度：100vh - 状态栏高度 - tab栏高度 - 分类区域高度(140px)
  const scrollViewHeight = `calc(100vh - ${statusBarHeight}px - ${tabBarHeight}px - 140px)`

  const [showRefreshHint, setShowRefreshHint] = useState(false)
  const [showRefreshSuccess, setShowRefreshSuccess] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    {
      id: 'all',
      name: '全部',
      variant: 'secondary' as const,
      color: 'bg-slate-200 border-slate-300',
      activeColor: 'bg-slate-800 border-slate-800'
    },
    {
      id: 'pending',
      name: '待使用',
      variant: 'primary' as const,
      color: 'bg-blue-200 border-blue-300',
      activeColor: 'bg-blue-600 border-blue-600'
    },
    {
      id: 'used',
      name: '已使用',
      variant: 'success' as const,
      color: 'bg-emerald-200 border-emerald-300',
      activeColor: 'bg-emerald-600 border-emerald-600'
    },
    {
      id: 'unused',
      name: '未使用',
      variant: 'warning' as const,
      color: 'bg-amber-200 border-amber-300',
      activeColor: 'bg-amber-600 border-amber-600'
    }
  ]

  const handleCategoryChange = useCallback((categoryId: string) => {
    setSelectedCategory(categoryId)
  }, [])

  // 下拉刷新处理函数
  const handleRefresh = useCallback(async () => {
    if (pagination.isRefreshing) return

    try {
      await refresh()
      setShowRefreshSuccess(true)
      setTimeout(() => {
        setShowRefreshSuccess(false)
      }, 2000)
      Taro.showToast({
        title: '刷新成功',
        icon: 'success',
        duration: 1500
      })
    } catch (error) {
      console.error('刷新失败:', error)
      Taro.showToast({
        title: '刷新失败',
        icon: 'error',
        duration: 1500
      })
    }
  }, [refresh, pagination.isRefreshing])

  // 下拉刷新开始
  const handleRefresherPulling = useCallback(() => {
    setShowRefreshHint(true)
  }, [])

  // 下拉刷新结束
  const handleRefresherRestore = useCallback(() => {
    setShowRefreshHint(false)
  }, [])

  // 滚动到底部加载更多
  const handleScrollToLower = useCallback(() => {
    if (pagination.hasMore && !pagination.isLoading) {
      loadMore()
    }
  }, [loadMore, pagination.hasMore, pagination.isLoading])

  const handleExperience = useCallback((formulaId: number) => {
    const formula = recipes?.find(f => parseInt(f.id) === formulaId)
    if (!formula) return

    if (formula.usageCount > 0 && (!formula.remainingUses || formula.remainingUses === 0)) {
      // 跳转购买页面
      Taro.navigateTo({
        url: `/packageB/buyPerfume/buyPerfume?recipeId=${formulaId}`
      })
    } else if (!!formula.remainingUses && formula.remainingUses > 0) {
      // 跳转喷香页面
      Taro.navigateTo({
        url: `/packageA/spray/index?id=${formulaId}`
      })
    }
  }, [recipes])

  // 过滤配方
  const filteredFormulas = useMemo(() => {
    if (!recipes) return []

    const formulas = recipes.filter(formula => {
      // 更新状态判断逻辑
      const hasRemainingUses = formula.remainingUses && formula.remainingUses > 0
      const hasBeenUsed = formula.usageCount > 0
      
      const matchesCategory = selectedCategory === 'all' ||
        (selectedCategory === 'pending' && hasRemainingUses) ||
        (selectedCategory === 'used' && hasBeenUsed && !hasRemainingUses) ||
        (selectedCategory === 'unused' && !hasBeenUsed && !hasRemainingUses)

      return matchesCategory
    }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    // 按月份分组
    const monthGroups: { [key: string]: RecipeSummary[] } = {}
    formulas.forEach(formula => {
      const date = new Date(formula.createdAt)
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`

      if (!monthGroups[monthKey]) {
        monthGroups[monthKey] = []
      }
      monthGroups[monthKey].push(formula)
    })

    return Object.entries(monthGroups).map(([monthKey, formulas]) => {
      const [year, month] = monthKey.split('-')
      const displayDate = `${year}年${parseInt(month)}月`

      return {
        date: monthKey,
        displayDate,
        formulas
      }
    })
  }, [recipes, selectedCategory])

  // 获取状态文本
  const getStatusText = (formula: RecipeSummary) => {
    const hasRemainingUses = formula.remainingUses && formula.remainingUses > 0
    const hasBeenUsed = formula.usageCount > 0
    
    if (hasRemainingUses && hasBeenUsed) {
      return `已使用${formula.usageCount}次 · 待使用${formula.remainingUses}次`
    } else if (hasRemainingUses) {
      return `待使用${formula.remainingUses}次`
    } else if (hasBeenUsed) {
      return `已使用${formula.usageCount}次`
    } else {
      return '尚未体验'
    }
  }

  // 判断是否显示体验按钮
  const shouldShowExperienceButton = (formula: RecipeSummary) => {
    return formula.usageCount > 0 || (!!formula.remainingUses && formula.remainingUses > 0)
  }

  // 获取体验按钮文本
  const getExperienceButtonText = (formula: RecipeSummary) => {
    if (formula.usageCount > 0) {
      // 已使用过，显示整瓶购买
      return '整瓶购买'
    }
    if (formula.remainingUses && formula.remainingUses > 0) {
      // 未使用过但有剩余次数，显示去使用
      return '去使用'
    }
    return ''
  }

  // 加载状态
  if (error) {
    return (
      <AppContainer
        showNavigation={true}
        showTabBar={true}
        navigationConfig={{
          title: "我的配方",
          showBack: false
        }}
        backgroundColor="#fafafa"
      >
        <View className="flex flex-col items-center justify-center py-20 px-8">
          <View className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-6 border border-slate-100">
            <Text className="text-2xl text-slate-400">⚠</Text>
          </View>
          <Text className="text-slate-600 text-lg font-light mb-2">加载失败</Text>
          <Text className="text-slate-400 text-sm text-center leading-relaxed mb-6">请检查网络连接后重试</Text>

          {/* 刷新按钮 */}
          <View className="flex flex-col items-center space-y-3">
            <View
              onClick={handleRefresh}
              className="px-6 py-3 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 rounded-xl border border-slate-200 transition-all duration-200 cursor-pointer"
            >
              <Text className="text-slate-700 text-sm font-medium">重新加载</Text>
            </View>

            <View className="flex items-center space-x-2">
              <View className="w-3 h-3 border-2 border-slate-300 border-t-transparent rounded-full animate-spin"></View>
              <Text className="text-xs text-slate-400">点击按钮重试</Text>
            </View>
          </View>
        </View>
      </AppContainer>
    )
  }

  return (
    <AppContainer
      showNavigation={false}
      showTabBar={true}
      className='h-screen flex flex-col'
    >
      
      {/* 分类标签区域 */}
      <View
        className="px-4 py-4 bg-bg-secondary border-b border-border-secondary flex-shrink-0"
        style={{ paddingTop: `${statusBarHeight + 12}px` }}
      >
        {/* 分类标签标题 */}
        <View className="flex items-center justify-between mb-4">
          <Text className="text-lg font-bold text-slate-800">配方分类</Text>
        </View>

        {/* 分类标签容器  */}
          <View className="flex flex-row w-full justify-between items-center gap-4">
            {/* 左侧分类圆点选择器 */}
            <View className="flex flex-row items-center gap-3">
              {categories.map((category, index) => (
                <View
                  key={category.id}
                  onClick={() => handleCategoryChange(category.id)}
                  className="cursor-pointer transform transition-all duration-300 ease-out"
                  style={{
                    animationDelay: `${0.05 + index * 0.05}s`,
                    animationFillMode: 'both'
                  }}
                >
                  <View
                    className={`
                      relative overflow-hidden transition-all duration-300 ease-out
                      w-6 h-6 rounded-full border-2 flex items-center justify-center
                      ${selectedCategory === category.id
                        ? category.activeColor + ' shadow-lg scale-110 border-white'
                        : category.color + ' shadow-sm hover:shadow-md hover:scale-105 border-slate-200'
                      }
                    `}
                  >
                    {/* 选中状态的背景动画 */}
                    {selectedCategory === category.id && (
                      <View className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
                    )}

                    {/* 选中状态的指示器 */}
                    {selectedCategory === category.id && (
                      <View className="w-1.5 h-1.5 bg-white rounded-full animate-ping opacity-90" />
                    )}
                  </View>
                </View>
              ))}
            </View>

            {/* 右侧分类说明文字 */}
            <View className="flex-shrink-0">
                             <Text className="text-xs text-slate-500 font-medium text-right px-3 py-1 bg-slate-50 rounded-full">
                 {selectedCategory === 'all' && '显示所有配方'}
                 {selectedCategory === 'pending' && '有剩余次数的配方'}
                 {selectedCategory === 'used' && '已用完的配方'}
                 {selectedCategory === 'unused' && '未使用的配方'}
               </Text>
            </View>
          </View>
      </View>

      {/* 配方列表 */}
      <ScrollView
        style={{ height: scrollViewHeight }}
        scrollY
        scrollWithAnimation
        refresherEnabled={true}
        refresherTriggered={pagination.isRefreshing}
        onRefresherRefresh={handleRefresh}
        onRefresherPulling={handleRefresherPulling}
        onRefresherRestore={handleRefresherRestore}
        onScrollToLower={handleScrollToLower}
        refresherBackground="#fafafa"
        refresherDefaultStyle="black"
        refresherThreshold={80}
        className="flex-1"
      >
        <View className="px-4 py-6">
          {/* 下拉刷新提示 */}
          {showRefreshHint && !pagination.isRefreshing && (
            <View className="flex items-center justify-center py-3 mb-4 bg-emerald-50 rounded-xl border border-emerald-100">
              <View className="flex items-center space-x-2">
                <View className="w-3.5 h-3.5 border-2 border-emerald-300 border-t-transparent rounded-full animate-spin"></View>
                <Text className="text-xs text-emerald-600 font-light">下拉刷新配方列表</Text>
              </View>
            </View>
          )}

          {/* 刷新状态指示器 */}
          {pagination.isRefreshing && (
            <View className="flex items-center justify-center py-3 mb-4">
              <View className="flex items-center space-x-2">
                <View className="w-3.5 h-3.5 border-2 border-emerald-300 border-t-transparent rounded-full animate-spin"></View>
                <Text className="text-xs text-emerald-600 font-light">正在刷新...</Text>
              </View>
            </View>
          )}

          {/* 刷新成功提示 */}
          {showRefreshSuccess && (
            <View className="flex items-center justify-center py-3 mb-4 bg-emerald-50 rounded-xl border border-emerald-100 animate-fade-in">
              <View className="flex items-center space-x-2">
                <View className="w-3.5 h-3.5 bg-emerald-400 rounded-full flex items-center justify-center">
                  <Text className="text-white text-xs">✓</Text>
                </View>
                <Text className="text-xs text-emerald-600 font-light">
                  已更新 ({filteredFormulas?.reduce((total, group) => total + group.formulas.length, 0) || 0})
                </Text>
              </View>
            </View>
          )}

          {/* 配方统计信息 */}
          <View className="mb-6 flex items-center justify-between">
            <Text className="text-sm font-medium text-slate-700">
              共 {pagination.total} 个配方
            </Text>
                          <Text className="text-xs text-slate-400 font-light">
                {selectedCategory === 'all' ? '全部配方' :
                  selectedCategory === 'pending' ? '有剩余次数' :
                    selectedCategory === 'used' ? '已用完配方' : '未使用配方'}
              </Text>
          </View>

          {/* 配方卡片网格 */}
          <View className="grid grid-cols-1 gap-4">
            {filteredFormulas.map((group, index) => (
              <View key={group.date} className="mb-6">
                {/* 月份标题 */}
                <View className="px-2 py-1  rounded-t-lg">
                  <Text className="text-sm font-medium text-slate-700">{group.displayDate}</Text>
                </View>
                {group.formulas.map((formula, formulaIndex) => (
                  <View
                    key={formula.id}
                    className="relative"
                    style={{ animationDelay: `${0.1 + index * 0.05 + formulaIndex * 0.02}s` }}
                  >
                    {/* 状态标签 */}
                    <View className="mb-2 flex flex-row items-center justify-end">
                      <View className="flex flex-row items-center">
                        <Text className="text-xs text-slate-400 font-light">
                          {getStatusText(formula)}
                        </Text>
                      </View>
                    </View>

                    {/* 配方卡片 */}
                    <FormulaCard
                      formula={formula}
                      onExperience={handleExperience}
                      className="w-full shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100 rounded-xl overflow-hidden"
                      showExperienceButton={shouldShowExperienceButton(formula)}
                      experienceButtonText={getExperienceButtonText(formula)}
                    />
                  </View>
                ))}
              </View>
            ))}
          </View>

          {/* 加载更多状态 */}
          {pagination.isLoading && !pagination.isRefreshing && (
            <View className="flex items-center justify-center py-6">
              <View className="flex items-center space-x-2">
                <View className="w-4 h-4 border-2 border-slate-300 border-t-transparent rounded-full animate-spin"></View>
                <Text className="text-sm text-slate-500">加载更多配方...</Text>
              </View>
            </View>
          )}

          {/* 没有更多数据提示 */}
          {!pagination.hasMore && recipes && recipes.length > 0 && (
            <View className="flex items-center justify-center py-6">
              <Text className="text-sm text-slate-400">已加载全部配方</Text>
            </View>
          )}

          {/* 空状态 */}
          {filteredFormulas.length === 0 && !pagination.isLoading && (
            <View className="flex flex-col items-center justify-center py-16">
              <View className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6 border border-slate-100">
                <Text className="text-3xl text-slate-300">📝</Text>
              </View>
              <Text className="text-slate-600 text-lg font-light mb-2">暂无配方</Text>
                              <Text className="text-slate-400 text-sm text-center leading-relaxed">
                  {selectedCategory === 'all' ? '您还没有任何配方' :
                    selectedCategory === 'pending' ? '暂无有剩余次数的配方' :
                      selectedCategory === 'used' ? '暂无已用完的配方' : '暂无未使用的配方'}
                </Text>
            </View>
          )}
        </View>

        {/* 底部留白 */}
        {filteredFormulas.length > 0 && (
          <View className="h-20" />
        )}
      </ScrollView>
    </AppContainer>
  )
} 