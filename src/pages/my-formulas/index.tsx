import { useState, useCallback, useMemo } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { AppContainer } from '../../components/layout'
import { SearchBox, Badge, EmptyState } from '../../components'
import { FormulaCard } from '../../components/business/FormulaCard'
import { useNavBarInfo } from '../../hooks/useSystemInfo'
import { search, empty } from '@/assets'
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

  const [searchValue, setSearchValue] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const { statusBarHeight, navBarHeight, totalHeight } = useNavBarInfo()

  const categories = [
    { id: 'all', name: '全部', variant: 'secondary' as const },
    { id: 'purchased', name: '待体验', variant: 'primary' as const },
    { id: 'used', name: '已使用', variant: 'success' as const },
    { id: 'trial', name: '试用', variant: 'warning' as const }
  ]

  const handleSearchChange = useCallback((e) => {
    setSearchValue(e.detail.value)
  }, [])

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
      const matchesSearch = formula.name.toLowerCase().includes(searchValue.toLowerCase()) ||
        (formula.notes?.top?.toLowerCase().includes(searchValue.toLowerCase()) ||
          formula.notes?.middle?.toLowerCase().includes(searchValue.toLowerCase()) ||
          formula.notes?.base?.toLowerCase().includes(searchValue.toLowerCase()))

      // 简化状态判断
      const matchesCategory = selectedCategory === 'all' ||
        (selectedCategory === 'used' && formula.usageCount > 0) ||
        (selectedCategory === 'purchased' && formula.usageCount === 0 && !formula.isRecommended) ||
        (selectedCategory === 'trial' && formula.isRecommended)

      return matchesSearch && matchesCategory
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
  }, [recipes, searchValue, selectedCategory])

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

  // 根据香调类型获取序号颜色
  const getFragranceTypeColor = (formula: RecipeSummary) => {
    const type = formula.type || ''
    if (type.includes('花香')) return 'bg-pink-500'
    if (type.includes('木质')) return 'bg-amber-500'
    if (type.includes('海洋')) return 'bg-cyan-500'
    if (type.includes('果香')) return 'bg-purple-500'
    if (type.includes('草本')) return 'bg-emerald-500'
    return 'bg-emerald-500' // 默认颜色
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
        backgroundColor="#f8fafc"
      >
        <View className="flex flex-col items-center justify-center py-16">
          <View className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <Text className="text-2xl">⚠️</Text>
          </View>
          <Text className="text-gray-600 text-lg mb-2">加载失败</Text>
          <Text className="text-gray-400 text-sm">请检查网络连接后重试</Text>
        </View>
      </AppContainer>
    )
  }

  return (
    <AppContainer
      showNavigation={false}
      showTabBar={true}
      backgroundColor="#f8f9fa"
      className='h-screen flex flex-col'
    >
      {/* 顶部渐变装饰 */}
      <View className={`fixed top-0 left-0 right-0 h-32 bg-gradient-to-b from-emerald-50 to-transparent animate-fade-in`} style={{ animationDelay: '0.05s' }} />

      {/* 顶部装饰圆圈 */}
      <View className={`fixed top-8 right-8 w-16 h-16 bg-emerald-100/30 rounded-full animate-pulse animate-fade-in-scale`} style={{ animationDelay: '0.2s' }} />
      <View className={`fixed top-16 left-8 w-12 h-12 bg-cyan-100/40 rounded-full animate-float animate-fade-in-scale`} style={{ animationDelay: '0.3s' }} />

      {/* 自定义导航栏 */}
      <View
        className={`fixed top-0 left-0 right-0 z-50 animate-fade-in-down`}
        style={{
          paddingTop: statusBarHeight + 'px',
          height: (totalHeight) + 'px',
          animationDelay: '0.1s'
        }}
      >
        <View
          className="flex items-center justify-between px-4"
          style={{
            height: `${navBarHeight}px`
          }}
        >
          {/* 搜索框 */}
          <View className="flex-1 mr-3">
            <SearchBox
              icon={search}
              value={searchValue}
              onInput={handleSearchChange}
              placeholder="搜索配方名称或香调..."
            />
          </View>
          
          {/* 刷新按钮 */}
          <View
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
              isRefreshing 
                ? 'bg-emerald-100' 
                : 'bg-white shadow-md hover:shadow-lg active:scale-95'
            }`}
            onClick={handleRefresh}
          >
            <View className={`w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full ${
              isRefreshing ? 'animate-spin' : ''
            }`} />
          </View>
        </View>
      </View>

      {/* 分类标签 */}
      <View
        style={{ paddingTop: (totalHeight) + 'px' }}
        className={`flex gap-3 overflow-x-auto my-2 px-4 animate-fade-in-up`}
      >
        {categories.map((category, index) => (
          <View
            key={category.id}
            onClick={() => handleCategoryChange(category.id)}
            className={`cursor-pointer animate-fade-in-right`}
            style={{ animationDelay: `${0.15 + index * 0.05}s` }}
          >
            <Badge
              variant={selectedCategory === category.id ? category.variant : 'secondary'}
              size="md"
              className={`transition-all duration-200 ${selectedCategory === category.id
                ? 'shadow-md transform scale-105'
                : 'opacity-60 hover:opacity-80'
                }`}
            >
              {category.name}
            </Badge>
          </View>
        ))}
      </View>

      {/* 时间线列表 */}
      <ScrollView
        className="pb-20"
        style={{
          height: `calc(100vh - ${totalHeight + 80}px)`
        }}
        scrollY
        scrollWithAnimation
        refresherEnabled={true}
        refresherTriggered={isRefreshing}
        onRefresherRefresh={handleRefresh}
        onRefresherPulling={handleRefresherPulling}
        onRefresherRestore={handleRefresherRestore}
        refresherBackground="#f8f9fa"
        refresherDefaultStyle="black"
        refresherThreshold={80}
      >
        <View className={`px-4 animate-fade-in-up`} style={{ animationDelay: '0.2s' }}>
          {/* 下拉刷新提示 */}
          {showRefreshHint && !isRefreshing && (
            <View className="flex items-center justify-center py-3 mb-2 bg-emerald-50 rounded-lg border border-emerald-200">
              <View className="flex items-center space-x-2">
                <View className="w-4 h-4 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin"></View>
                <Text className="text-sm text-emerald-600">下拉刷新配方列表</Text>
              </View>
            </View>
          )}
          
          {/* 刷新状态指示器 */}
          {isRefreshing && (
            <View className="flex items-center justify-center py-4 mb-4">
              <View className="flex items-center space-x-2">
                <View className="w-4 h-4 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin"></View>
                <Text className="text-sm text-emerald-600">正在刷新配方列表...</Text>
              </View>
            </View>
          )}
          
          {/* 刷新成功提示 */}
          {showRefreshSuccess && (
            <View className="flex items-center justify-center py-3 mb-4 bg-green-50 rounded-lg border border-green-200 animate-fade-in">
              <View className="flex items-center space-x-2">
                <View className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                  <Text className="text-white text-xs">✓</Text>
                </View>
                <Text className="text-sm text-green-600">
                  配方列表已更新 ({recipes?.length || 0} 个配方)
                </Text>
              </View>
            </View>
          )}
          
          {timelineGroups.map((group, groupIndex) => (
            <View
              key={group.date}
              className={`relative animate-fade-in-up`}
              style={{ animationDelay: `${0.25 + groupIndex * 0.05}s` }}
            >
              {/* 月份标题 */}
              <View className="flex flex-row items-center mb-6 mt-6">
                <View className="flex flex-row items-center">
                  <View className="w-4 h-4 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full mr-3 shadow-lg" />
                  <Text className="text-lg font-bold text-gray-800">{group.displayDate}</Text>
                </View>
                <View className="flex-1 h-px bg-gradient-to-r from-emerald-200 to-transparent ml-4" />
                <Text className="text-xs text-gray-400 ml-4">
                  {group.dayGroups.reduce((total, dayGroup) => total + dayGroup.formulas.length, 0)} 个配方
                </Text>
              </View>

              {/* 该月份的配方列表 */}
              <View className="relative">
                {/* 时间轴线条 */}
                <View className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-300 via-cyan-300 to-emerald-300 opacity-30" />

                {group.dayGroups.map((dayGroup, dayIndex) => (
                  <View key={dayGroup.dayKey}>
                    {/* 日期标题 - 与时间轴连接 */}
                    <View className="relative mb-4">
                      {/* 时间轴连接线 */}
                      <View className="absolute left-4 top-1/2 w-8 h-0.5 bg-gradient-to-r from-emerald-300 to-emerald-200 transform -translate-y-1/2" />

                      {/* 日期标题内容 */}
                      <View className="ml-12 flex flex-row items-center">
                        <View className="flex flex-row items-center bg-gradient-to-r from-emerald-50 to-cyan-50 px-3 py-2 rounded-lg shadow-sm relative">
                          {/* 左侧连接点 */}
                          <View className="absolute -left-1 top-1/2 w-2 h-2 bg-emerald-400 rounded-full transform -translate-y-1/2 border-2 border-white shadow-sm" />
                          <View className="flex flex-col ml-1">
                            <Text className="text-sm font-bold text-emerald-700">
                              {dayGroup.dayDisplay}
                            </Text>
                            <Text className="text-xs font-medium text-emerald-600 mt-0.5">
                              {dayGroup.formulas.length} 个配方
                            </Text>
                          </View>
                        </View>

                      </View>
                    </View>

                    {dayGroup.formulas.map((formula, formulaIndex) => (
                      <View
                        key={formula.id}
                        className={`relative mb-6 animate-fade-in-left`}
                        style={{ animationDelay: `${0.3 + groupIndex * 0.05 + dayIndex * 0.02 + formulaIndex * 0.01}s` }}
                      >
                        {/* 时间轴节点 - 显示序号 */}
                        <View className={`absolute left-4 top-6 w-6 h-6 text-white text-xs font-bold rounded-full shadow-lg z-10 flex items-center justify-center ${getFragranceTypeColor(formula)}`}>
                          {formula.dayIndex}
                        </View>



                        {/* 日期和状态标签 */}
                        <View className="ml-12 mb-2 flex flex-row items-center justify-between">
                          <View className="flex flex-row items-center">
                          </View>
                          <View className="flex flex-row items-center">
                            <Text className="text-xs text-gray-400 mr-2">
                              {getStatusText(formula)}
                            </Text>
                          </View>
                        </View>

                        {/* 配方卡片 */}
                        <View className="ml-12">
                          <FormulaCard
                            formula={formula}
                            onExperience={handleExperience}
                            className="w-full shadow-md hover:shadow-lg transition-shadow border border-gray-100"
                            showExperienceButton={shouldShowExperienceButton(formula)}
                            experienceButtonText={getExperienceButtonText(formula)}
                          />
                        </View>

                        {/* 连接线装饰 */}
                        <View className="absolute left-7 top-0 w-5 h-6 border-l-2 border-b-2 border-emerald-200 border-dashed opacity-40" />
                      </View>
                    ))}
                  </View>
                ))}
              </View>

              {/* 分组分隔符 */}
              {groupIndex < timelineGroups.length - 1 && (
                <View className="flex items-center justify-center my-8">
                  <View className="w-8 h-0.5 bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
                  <View className="w-2 h-2 bg-gray-300 rounded-full mx-3" />
                  <View className="w-8 h-0.5 bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
                </View>
              )}
            </View>
          ))}
        </View>

        {/* 空状态 */}
        {timelineGroups.length === 0 && (
          <EmptyState
            icon={empty}
            title={searchValue ? '没有找到相关配方' : '还没有专属配方'}
            description={searchValue
              ? '试试调整搜索关键词，或者创建一个新的香氛配方'
              : '和AI香氛顾问聊聊，定制您的专属香氛配方'
            }
            actionText={searchValue ? '创建新配方' : '开始定制配方'}
            onAction={() => Taro.navigateTo({ url: '/packageA/ai-chat/index' })}
          />
        )}

        {/* 时间线结束装饰 */}
        {timelineGroups.length > 0 && (
          <View className="flex flex-col items-center py-8">
            <View className="w-6 h-6 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full mb-2 shadow-lg animate-pulse" />
            <Text className="text-xs text-gray-400">香氛时光轴的起点</Text>
          </View>
        )}

        <View className="h-20"></View>
      </ScrollView>
    </AppContainer>
  )
} 