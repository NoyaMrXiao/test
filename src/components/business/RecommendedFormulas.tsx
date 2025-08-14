import React, { useCallback } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import { navigateTo } from '@tarojs/taro'
import { trackButtonClick } from '../../actions/api'
import { FormulaCard } from './FormulaCard'
import { cn } from '@/actions/util'
import { RecipeSummary } from '@/types'

export interface RecommendedFormulasProps {
  /** 组件样式类名 */
  className?: string
  /** 推荐配方数据（可选，如果不提供则从API获取） */
  data?: RecipeSummary[]
  /** 标题文本 */
  title?: string
  /** 更多按钮文本 */
  moreText?: string
  /** 是否显示更多按钮 */
  showMoreButton?: boolean
  /** 配方体验回调 */
  onFormulaExperience?: (formula: RecipeSummary) => void
  /** 更多按钮点击回调 */
  onMoreClick?: () => void
  /** 事件追踪标识 */
  trackingContext?: string
  /** 是否使用API数据（默认true） */
  useApiData?: boolean
  /** API请求参数 */
  apiParams?: {
    limit?: number
    type?: string
    user_preferences?: Record<string, any>
  }
}

export const RecommendedFormulas: React.FC<RecommendedFormulasProps> = ({ 
  className = '',
  data,
  title = '推荐配方',
  moreText = '更多',
  showMoreButton = true,
  onFormulaExperience,
  onMoreClick,
  trackingContext = 'index',
  useApiData = true,
  apiParams = {}
}) => {
  
  // 默认配方体验处理
  const handleFormulaExperience = useCallback((formulaId: number) => {
    const formula = data?.find(f => f.id === formulaId.toString())
    if (formula) {
      // 📊 追踪配方体验按钮点击
      trackButtonClick('recipe_experience', trackingContext)
      
      if (onFormulaExperience) {
        onFormulaExperience(formula)
      } else {
        // 默认跳转行为
        navigateTo({
          url: `/packageA/formula-detail/index?id=${formula.id}`
        })
      }
    }
  }, [data, onFormulaExperience, trackingContext])

  // 默认更多按钮处理
  const handleMoreClick = useCallback(() => {
    // 📊 追踪更多配方按钮点击
    trackButtonClick('more_recipes', trackingContext)
    
    if (onMoreClick) {
      onMoreClick()
    } else {
      // 默认跳转行为
      navigateTo({
        url: '/packageA/recommend/index'
      })
    }
  }, [onMoreClick, trackingContext])

  // 处理刷新
  const handleRefresh = useCallback(() => {
    // if (useApiData) {
    //   refresh()
    // }
  }, [useApiData])

  return (
    <View className={cn('mb-6', className)}>
      {/* 标题区域 */}
      <View className="flex items-center justify-between mb-1.5 px-4">
        <Text className="text-lg font-semibold text-slate-800">{title}</Text>
      </View>
     
      {/* 配方列表 */}
      {data && data.length > 0 && (
        <ScrollView
          scrollX
          className="pl-4"
        >
          <View className="flex flex-row gap-3 pr-4">
            {data.map((formula) => (
              <FormulaCard
                key={formula.id}
                formula={formula}
                onExperience={handleFormulaExperience}
                isRecommended={true}
                className="flex-shrink-0 w-64 border border-gray-200 rounded-2xl"
              />
            ))}
          </View>
        </ScrollView>
      )}

      {/* 空状态 */}
      {data && data.length === 0 && (
        <View className="px-4 py-8">
          <View className="flex items-center justify-center">
            <Text className="text-gray-500 text-sm">暂无推荐配方</Text>
          </View>
        </View>
      )}
    </View>
  )
}

export default RecommendedFormulas 