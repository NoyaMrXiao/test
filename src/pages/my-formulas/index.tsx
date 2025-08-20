import { useState, useCallback, useMemo } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { AppContainer } from '../../components/layout'
import { Badge } from '../../components'
import { FormulaCard } from '../../components/business/FormulaCard'
import { RequestMethod, usePageData } from '@/usehooks/usePageData'
import { routes } from '@/data/route'
import { RecipeSummary } from '@/types'

export default function MyFormulas() {
  const { data: recipes, error, refresh } = usePageData<RecipeSummary[]>({
    url: routes.launched.getcardlist.path,
    method: routes.launched.getcardlist.method as RequestMethod,
    pageName: 'MyFormulas'
  })

  const [isRefreshing, setIsRefreshing] = useState(false)
  const [showRefreshHint, setShowRefreshHint] = useState(false)
  const [showRefreshSuccess, setShowRefreshSuccess] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: '全部', variant: 'secondary' as const },
    { id: 'purchased', name: '待体验', variant: 'primary' as const },
    { id: 'used', name: '已使用', variant: 'success' as const },
    { id: 'trial', name: '试用', variant: 'warning' as const }
  ]

  const handleCategoryChange = useCallback((categoryId: string) => {
    setSelectedCategory(categoryId)
  }, [])

  // 下拉刷新处理函数
  const handleRefresh = useCallback(async () => {
    if (isRefreshing) return

    setIsRefreshing(true)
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
    } finally {
      setIsRefreshing(false)
    }
  }, [refresh, isRefreshing])

  // 下拉刷新开始
  const handleRefresherPulling = useCallback(() => {
    setShowRefreshHint(true)
  }, [])

  // 下拉刷新结束
  const handleRefresherRestore = useCallback(() => {
    setShowRefreshHint(false)
  }, [])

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

  // 过滤和分组配方
  const timelineGroups = useMemo(() => {
    if (!recipes) return []

    // 过滤配方
    const filteredFormulas = recipes.filter(formula => {
      // 简化状态判断
      const matchesCategory = selectedCategory === 'all' ||
        (selectedCategory === 'used' && formula.usageCount > 0) ||
        (selectedCategory === 'purchased' && formula.usageCount === 0 && !formula.isRecommended) ||
        (selectedCategory === 'trial' && formula.isRecommended)

      return matchesCategory
    })

    if (!filteredFormulas.length) return []

    // 按创建日期排序并分组（先按月分组，再按天分组）
    const monthGroups: { [key: string]: { [key: string]: RecipeSummary[] } } = {}
    filteredFormulas
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .forEach(formula => {
        const date = new Date(formula.createdAt)
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
        const dayKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

        if (!monthGroups[monthKey]) {
          monthGroups[monthKey] = {}
        }
        if (!monthGroups[monthKey][dayKey]) {
          monthGroups[monthKey][dayKey] = []
        }
        monthGroups[monthKey][dayKey].push(formula)
      })

    // 转换为时间线组数据，为同一天的配方添加序号
    return Object.entries(monthGroups).map(([monthKey, dayGroups]) => {
      const [year, month] = monthKey.split('-')
      const displayDate = `${year}年${parseInt(month)}月`

      // 处理每天的分组，添加序号
      const dayGroupsWithIndex = Object.entries(dayGroups).map(([dayKey, formulas]) => {
        const date = new Date(dayKey)
        const dayDisplay = `${date.getMonth() + 1}/${date.getDate()}`

        // 为同一天的配方添加序号
        const formulasWithIndex = formulas.map((formula, index) => ({
          ...formula,
          dayIndex: index + 1
        }))

        return {
          dayKey,
          dayDisplay,
          formulas: formulasWithIndex
        }
      }).sort((a, b) => new Date(b.dayKey).getTime() - new Date(a.dayKey).getTime())

      return {
        date: monthKey,
        displayDate,
        dayGroups: dayGroupsWithIndex
      }
    })
  }, [recipes, selectedCategory])

  // 获取状态文本
  const getStatusText = (formula: RecipeSummary) => {
    if (formula.usageCount > 0) return `已使用${formula.usageCount}次`
    return '尚未体验'
  }

  // 判断是否显示体验按钮
  const shouldShowExperienceButton = (formula: RecipeSummary) => {
    return (formula.usageCount > 0 && (!formula.remainingUses || formula.remainingUses === 0)) ||
      (!!formula.remainingUses && formula.remainingUses > 0)
  }

  // 获取体验按钮文本
  const getExperienceButtonText = (formula: RecipeSummary) => {
    if (formula.usageCount > 0 && (!formula.remainingUses || formula.remainingUses === 0)) {
      return '整瓶购买'
    }
    if (formula.remainingUses && formula.remainingUses > 0) {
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
      showNavigation={true}
      navigationConfig={{
        title: "我的配方",
        showBack: false
      }}
      showTabBar={true}
      className='h-screen flex flex-col'
    >
      {/* 分类标签区域 */}
      <View className="px-4 py-6 bg-white border-b border-slate-100">
        {/* 分类标签标题 */}
        <View className="flex items-center justify-between mb-4">
          <Text className="text-lg font-light text-slate-800">配方分类</Text>
          <Text className="text-sm text-slate-400 font-light">{categories.length} 个分类</Text>
        </View>

        {/* 分类标签容器 */}
        <View className="flex gap-3 overflow-x-auto pb-2">
          {categories.map((category, index) => (
            <View
              key={category.id}
              onClick={() => handleCategoryChange(category.id)}
              className={`group cursor-pointer transform transition-all duration-500 ease-out`}
              style={{
                animationDelay: `${0.1 + index * 0.1}s`,
                animationFillMode: 'both'
              }}
            >
              <Badge
                variant={selectedCategory === category.id ? category.variant : 'secondary'}
                size="md"
                className={`
                  relative overflow-hidden transition-all duration-500 ease-out
                  ${selectedCategory === category.id
                    ? 'shadow-lg ring-1 ring-offset-0 ring-slate-200'
                    : 'shadow-sm hover:shadow-md opacity-90 hover:opacity-100'
                  }
                  ${selectedCategory === category.id
                    ? `ring-${category.variant === 'primary' ? 'blue' :
                      category.variant === 'success' ? 'emerald' :
                        category.variant === 'warning' ? 'amber' : 'slate'}-200`
                    : ''
                  }
                `}
              >
                {/* 选中状态的背景动画 */}
                {selectedCategory === category.id && (
                  <View className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
                )}

                {/* 标签内容 */}
                <View className="relative z-10 flex items-center space-x-2 px-3 py-1.5">
                  <Text className="font-medium text-sm">{category.name}</Text>

                  {/* 选中状态的指示器 */}
                  {selectedCategory === category.id && (
                    <View className="w-1.5 h-1.5 bg-current rounded-full animate-ping opacity-75" />
                  )}
                </View>
              </Badge>
            </View>
          ))}
        </View>

        {/* 分类说明 */}
        <View className="mt-4 px-1">
          <Text className="text-xs text-slate-400 leading-relaxed font-light">
            {selectedCategory === 'all' && '显示所有配方，包括待体验、已使用和试用中的配方'}
            {selectedCategory === 'purchased' && '已购买但尚未体验的配方，可以随时开始体验'}
            {selectedCategory === 'used' && '已经体验过的配方，可以查看使用记录和重新体验'}
            {selectedCategory === 'trial' && '试用中的配方，体验次数有限，珍惜每一次机会'}
          </Text>
        </View>
      </View>

      {/* 时间线列表 */}
      <ScrollView
        style={{ height: `calc(100vh - 100px)` }}
        scrollY
        scrollWithAnimation
        refresherEnabled={true}
        refresherTriggered={isRefreshing}
        onRefresherRefresh={handleRefresh}
        onRefresherPulling={handleRefresherPulling}
        onRefresherRestore={handleRefresherRestore}
        refresherBackground="#fafafa"
        refresherDefaultStyle="black"
        refresherThreshold={80}
      >
        <View className="px-4 py-6">
          {/* 下拉刷新提示 */}
          {showRefreshHint && !isRefreshing && (
            <View className="flex items-center justify-center py-3 mb-4 bg-emerald-50 rounded-xl border border-emerald-100">
              <View className="flex items-center space-x-2">
                <View className="w-3.5 h-3.5 border-2 border-emerald-300 border-t-transparent rounded-full animate-spin"></View>
                <Text className="text-xs text-emerald-600 font-light">下拉刷新配方列表</Text>
              </View>
            </View>
          )}

          {/* 刷新状态指示器 */}
          {isRefreshing && (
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
                  已更新 ({recipes?.length || 0})
                </Text>
              </View>
            </View>
          )}

          {timelineGroups.map((group, groupIndex) => (
            <View
              key={group.date}
              className={`relative mb-8`}
              style={{ animationDelay: `${0.25 + groupIndex * 0.05}s` }}
            >
              {/* 月份标题 */}
              <View className="flex flex-row items-center mb-6">
                <View className="flex flex-row items-center">
                  <View className="w-3.5 h-3.5 bg-gradient-to-br from-slate-300 to-slate-400 rounded-full mr-3 shadow-sm" />
                  <Text className="text-base font-light text-slate-700">{group.displayDate}</Text>
                </View>
                <View className="flex-1 h-px bg-gradient-to-r from-slate-200 to-transparent ml-3" />
                <Text className="text-xs text-slate-400 ml-3 font-light">
                  {group.dayGroups.reduce((total, dayGroup) => total + dayGroup.formulas.length, 0)} 个配方
                </Text>
              </View>

              {/* 该月份的配方列表 */}
              <View className="relative">
                {/* 时间轴线条 */}
                <View className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-slate-200 via-slate-300 to-slate-200 opacity-30" />

                {group.dayGroups.map((dayGroup, dayIndex) => (
                  <View key={dayGroup.dayKey} className="mb-6">
                    {/* 日期标题 - 与时间轴连接 */}
                    <View className="relative mb-4">
                      {/* 时间轴连接线 */}
                      <View className="absolute left-5 top-1/2 w-6 h-px bg-gradient-to-r from-slate-300 to-slate-200 transform -translate-y-1/2" />

                      {/* 日期标题内容 */}
                      <View className="ml-12 flex flex-row items-center">
                        <View className="flex flex-row items-center bg-white px-3 py-2 rounded-xl shadow-sm border border-slate-100 relative">
                          {/* 左侧连接点 */}
                          <View className="absolute -left-1.5 top-1/2 w-2.5 h-2.5 bg-slate-300 rounded-full transform -translate-y-1/2 border-2 border-white shadow-sm" />
                          <View className="flex flex-col">
                            <Text className="text-xs font-medium text-slate-700">
                              {dayGroup.dayDisplay}
                            </Text>
                          </View>
                        </View>
                      </View>
                    </View>

                    {dayGroup.formulas.map((formula, formulaIndex) => (
                      <View
                        key={formula.id}
                        className={`relative mb-5`}
                        style={{ animationDelay: `${0.3 + groupIndex * 0.05 + dayIndex * 0.02 + formulaIndex * 0.01}s` }}
                      >
                        {/* 时间轴节点 - 显示序号 */}
                        <View className={`absolute bg-slate-100 text-slate-700 border-slate-200 left-5 top-6 w-5 h-5 text-[10px] font-medium rounded-full shadow-sm border flex items-center justify-center`}>
                          {formula.dayIndex}
                        </View>

                        {/* 状态标签 */}
                        <View className="ml-12 mb-2 flex flex-row items-center justify-end">
                          <View className="flex flex-row items-center">
                            <Text className="text-[10px] text-slate-400 font-light">
                              {getStatusText(formula)}
                            </Text>
                          </View>
                        </View>

                        {/* 配方卡片 */}
                        <View className="ml-12">
                          <FormulaCard
                            formula={formula}
                            onExperience={handleExperience}
                            className="w-full shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100 rounded-xl overflow-hidden"
                            showExperienceButton={shouldShowExperienceButton(formula)}
                            experienceButtonText={getExperienceButtonText(formula)}
                          />
                        </View>

                        {/* 连接线装饰 */}
                        <View className="absolute left-7 top-0 w-4 h-6 border-l border-b border-slate-200 border-dashed opacity-20" />
                      </View>
                    ))}
                  </View>
                ))}
              </View>

              {/* 分组分隔符 */}
              {groupIndex < timelineGroups.length - 1 && (
                <View className="flex items-center justify-center my-8">
                  <View className="w-6 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
                  <View className="w-1.5 h-1.5 bg-slate-200 rounded-full mx-3" />
                  <View className="w-6 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
                </View>
              )}
            </View>
          ))}
        </View>

        {/* 底部留白 */}
        {timelineGroups.length > 0 && (
          <View className="h-8" />
        )}
      </ScrollView>
    </AppContainer>
  )
} 