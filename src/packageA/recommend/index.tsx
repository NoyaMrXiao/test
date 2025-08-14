import React, { useState, useCallback } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import Taro, { useLoad, navigateTo } from '@tarojs/taro'
import { AppContainer } from '../../components/layout'
import { SearchBox, Badge, Button, BackButton } from '../../components'
import { FormulaCard } from '../../components/business/FormulaCard'
import { useNavBarInfo } from '../../hooks/useSystemInfo'
import { RecipeSummary } from '@/types'

export default function RecommendFormulas() {
  const [searchValue, setSearchValue] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const { statusBarHeight, navBarHeight, totalHeight } = useNavBarInfo()

  // 推荐配方数据
  const [recommendedFormulas] = useState<RecipeSummary[]>([])

  // 推荐分类
  const categories = [
    { id: 'all', name: '全部推荐', variant: 'secondary' as const },
    { id: 'hot', name: '热门推荐', variant: 'primary' as const },
    { id: 'season', name: '季节推荐', variant: 'success' as const },
    { id: 'personal', name: '个性化', variant: 'warning' as const },
    { id: 'new', name: '新品推荐', variant: 'primary' as const }
  ]

  useLoad(() => {
    console.log('推荐配方页面加载')
  })

  const handleSearchChange = useCallback((e) => {
    setSearchValue(e.detail.value)
  }, [])

  const handleCategoryChange = useCallback((categoryId: string) => {
    setSelectedCategory(categoryId)
  }, [])

  const handleFormulaClick = useCallback((formulaId: number) => {
            navigateTo({
          url: `/packageA/formula-detail/index?id=${formulaId}`
        })
  }, [])

  const handleCreateFormula = useCallback(() => {
    navigateTo({
      url: '/pages/ai-chat/index'
    })
  }, [])

  // 根据分类筛选配方
  const getFilteredFormulas = () => {
    let filtered = recommendedFormulas

    // 根据搜索筛选
    if (searchValue) {
      filtered = filtered.filter(formula =>
        formula.name.toLowerCase().includes(searchValue.toLowerCase()) ||
        (formula.notes?.top?.toLowerCase().includes(searchValue.toLowerCase()) ||
         formula.notes?.middle?.toLowerCase().includes(searchValue.toLowerCase()) ||
         formula.notes?.base?.toLowerCase().includes(searchValue.toLowerCase())) ||
        formula.type.toLowerCase().includes(searchValue.toLowerCase())
      )
    }

    // 根据分类筛选
    if (selectedCategory !== 'all') {
      switch (selectedCategory) {
        case 'hot':
          filtered = filtered.filter(formula => formula.isRecommended)
          break
        case 'season':
          filtered = filtered.filter(formula => formula.type.includes('花香') || formula.type.includes('木质'))
          break
        case 'personal':
          filtered = filtered.filter(formula => formula.userPersona?.title === '优雅型' || formula.userPersona?.title === '温暖型')
          break
        case 'new':
          filtered = filtered.slice(0, 3) // 最新的3个
          break
      }
    }

    return filtered
  }

  const filteredFormulas = getFilteredFormulas()

  return (
    <AppContainer
      showNavigation={false}
      backgroundColor="#f8f9fa"
      className='h-screen flex flex-col'
    >
      {/* 顶部装饰 */}
      <View className="fixed top-0 left-0 right-0 h-32 bg-gradient-to-b from-emerald-50 to-transparent" />
      <View className="fixed top-8 right-8 w-16 h-16 bg-emerald-100/30 rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      <View className="fixed top-16 left-8 w-12 h-12 bg-cyan-100/40 rounded-full animate-float" style={{ animationDelay: '1s' }} />

      {/* 自定义导航栏 */}
      <View
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          paddingTop: statusBarHeight + 'px',
          height: (totalHeight) + 'px'
        }}
      >
        <View
          className="flex items-center justify-start"
          style={{
            height: `${navBarHeight}px`
          }}
                  >
           <BackButton className="ml-4" />
            {/* 搜索框 */}
          <SearchBox
            value={searchValue}
            onInput={handleSearchChange}
            placeholder="搜索推荐配方..."
          />
        </View>
      </View>

      {/* 页面标题和分类 */}
      <View
        style={{ paddingTop: (totalHeight) + 'px' }}
        className="px-4 py-4"
      >
        {/* 分类标签 */}
        <ScrollView
          className="flex gap-3 overflow-x-auto"
          scrollX
          showScrollbar={false}
        >
          <View className="flex gap-3 my-2 pb-2">
            {categories.map((category) => (
              <View
                key={category.id}
                onClick={() => handleCategoryChange(category.id)}
                className="cursor-pointer "
              >
                <Badge
                  variant={selectedCategory === category.id ? category.variant : 'secondary'}
                  size="sm"
                  className={`transition-all duration-200 whitespace-nowrap ${selectedCategory === category.id
                      ? 'shadow-md transform scale-105'
                      : 'opacity-60 hover:opacity-80'
                    }`}
                >
                  {category.name}
                </Badge>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* 配方列表 */}
      <ScrollView
        className="pb-20"
        style={{
          height: `calc(100vh - ${totalHeight}px)`
        }}
        scrollY
        scrollWithAnimation
      >
        <View className="flex px-4 flex-col items-center space-y-4">
          {filteredFormulas.map((formula) => (
            <FormulaCard
              key={formula.id}
              formula={formula}
              onCardClick={handleFormulaClick}
              className="w-full"
            />
          ))}
        </View>

        {/* 空状态 */}
        {filteredFormulas.length === 0 && (
          <View className="flex flex-col items-center justify-center py-16">
            <Text className="text-gray-500 text-base mb-6 text-center">
              {searchValue ? '没有找到相关推荐配方' : '暂无推荐配方'}
            </Text>
            <Button
              variant="primary"
              size="md"
              onClick={handleCreateFormula}
            >
              创建专属配方
            </Button>
          </View>
        )}

        {/* 底部间距 */}
        <View className="h-20"></View>
      </ScrollView>
    </AppContainer>
  )
} 