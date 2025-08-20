import React, { useCallback } from 'react'
import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { cn } from '@/actions/util'
import { calendar, map } from '@/assets'
import { RecipeSummary } from '@/types'

export interface FormulaCardProps {
  /** 配方数据 */
  formula: RecipeSummary
  /** 体验按钮点击回调 */
  onExperience?: (formulaId: number) => void
  /** 自定义样式类名 */
  className?: string
  /** 是否为系统推荐 */
  isRecommended?: boolean
  /** 是否显示体验按钮 */
  showExperienceButton?: boolean
  /** 体验按钮文本 */
  experienceButtonText?: string
}



// 工具函数：获取香调类型文本
const getFragranceTypeText = (recipe: RecipeSummary): string => {
  return recipe.formula?.type || '未知香调'
}

// 工具函数：获取描述文本
const getDescription = (recipe: RecipeSummary): string => {
  return `${recipe.nameEn || ''} · ${recipe.formula?.type || '未知香调'}`
}


// 格式化时间，只显示到分钟
const formatTime = (timeString: string): string => {
  if (!timeString) return '未知时间'
  try {
    const date = new Date(timeString)
    if (isNaN(date.getTime())) return '未知时间'
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')
    return `${year}-${month}-${day} ${hours}:${minutes}`
  } catch (error) {
    return '未知时间'
  }
}

export const FormulaCard: React.FC<FormulaCardProps> = ({
  formula: recipeSummary,
  className = '',
  showExperienceButton = true,
  experienceButtonText: propExperienceButtonText
}) => {

  const handleCardClick = useCallback(() => {
    // 先触发事件传递数据，再跳转页面
    Taro.eventCenter.trigger('formulaSelected', recipeSummary)
    Taro.navigateTo({
      url: `/packageA/formula-detail/index?recipeId=${recipeSummary.id || ''}`
    })
  }, [recipeSummary.id, recipeSummary])

  const handleExperience = async (e) => {
    e.stopPropagation()

    const formula = recipeSummary
    if (!formula) return

    const buttonText = getExperienceButton()
    
    if (buttonText === '去使用') {
      // 跳转喷香页面
      Taro.navigateTo({
        url: `/packageA/spray/index?recipeId=${formula.id || ''}`
      })
    } else if (buttonText === '整瓶购买') {
      // 跳转整瓶购买页面
      Taro.navigateTo({
        url: `/packageB/buyPerfume/buyPerfume?recipeId=${formula.id || ''}`
      })
    }
  }

  // 判断是否显示体验按钮及按钮文本
  const getExperienceButton = () => {
    if (recipeSummary) {
      if (recipeSummary.usageCount > 0) {
        // 已使用过，显示整瓶购买
        return '整瓶购买'
      } else if (recipeSummary.remainingUses && recipeSummary.remainingUses > 0) {
        // 未使用过但有剩余次数，显示去使用
        return '去使用'
      }
    }
    return null
  }

  const experienceButtonText = propExperienceButtonText || getExperienceButton()

  return (
    <Card
      variant="default"
      padding="sm"
      className={cn(`bg-bg-secondary border-0 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer ${className}`)}
      onClick={handleCardClick}
    >
      <View className="relative">
        {/* 主要内容区域 - 左右布局 */}
        <View className="flex flex-row">
          {/* 左侧图片区域 */}
          <View className="relative w-24 h-24 rounded-xl overflow-hidden mr-3 flex-shrink-0">
            {/* 背景图片或渐变 */}
            {/* <View className={`w-full h-full bg-gradient-to-br ${getDefaultGradient(recipeSummary.formula?.type || '')}`} /> */}

            <Image src={recipeSummary.formula?.image || ''} className="w-full h-full object-cover" mode="aspectFill" />
            {/* 轻微渐变遮罩 */}
            <View className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/40" />

            {/* 香调类型标签 - 左上角 */}
            <View className="absolute top-1 left-1">
              <Badge
                variant="primary"
                size="sm"
              >
                {getFragranceTypeText(recipeSummary)}
              </Badge>
            </View>
          </View>

          {/* 右侧文字信息区域 */}
          <View className="flex-1 flex flex-col justify-between min-w-0">
            {/* 标题和基本信息 */}
            <View className="mb-2">
              <Text className="text-base font-bold block text-gray-900 mb-1 truncate">{recipeSummary.name || '未命名配方'}</Text>
              <Text className="text-xs text-gray-500 mb-1">{getDescription(recipeSummary)}</Text>

              {/* 时间和地址 */}
              <View className="flex flex-col">
                <View className="flex flex-row items-center">
                  <Image src={calendar} className="w-3 h-3 mr-1" mode="scaleToFill" />
                  <Text className="text-xs text-gray-600">{formatTime(recipeSummary.createdAt || '')}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* 下方描述区域 */}
        <View className="mt-3 pt-3 border-t border-gray-100">
          <Text
            className="text-xs text-gray-500 leading-4"
            style={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}
          >
            {recipeSummary.personalityDescription || '暂无描述'}
          </Text>
        </View>

        {/* 所有按钮 - 放在卡片下方 */}
        {showExperienceButton && experienceButtonText && (
          <View className="mt-3 pt-3 border-t border-gray-100">
            <Button
              variant={experienceButtonText === '整瓶购买' ? 'premium' : 'fragrance'}
              size="sm"
              onClick={handleExperience}
              className={`w-full ${
                experienceButtonText === '整瓶购买' 
                  ? 'bg-amber-500 active:bg-amber-600' 
                  : 'bg-emerald-500 active:bg-emerald-600'
              }`}
            >
              {experienceButtonText}
            </Button>
          </View>
        )}
      </View>
    </Card>
  )
}

export default FormulaCard