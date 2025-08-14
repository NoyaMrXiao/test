import { View, ViewProps } from '@tarojs/components'
import { ReactNode } from 'react'
import { Typography } from './Typography'
import { Button } from './Button'

interface NavigationBarProps extends ViewProps {
  title?: string
  showBack?: boolean
  onBack?: () => void
  leftContent?: ReactNode
  rightContent?: ReactNode
  variant?: 'default' | 'glass' | 'neon' | 'transparent'
  backgroundColor?: string
  textColor?: 'primary' | 'secondary' | 'neon' | 'pink' | 'green' | 'white'
  glow?: boolean
  fixed?: boolean
  bordered?: boolean
  height?: 'sm' | 'md' | 'lg'
}

export function NavigationBar({
  title,
  showBack = true,
  onBack,
  leftContent,
  rightContent,
  variant = 'glass',
  backgroundColor,
  textColor = 'primary',
  glow = false,
  fixed = false,
  bordered = true,
  height = 'md',
  className = '',
  ...props
}: NavigationBarProps) {
  const heightClasses = {
    sm: 'h-12',
    md: 'h-14',
    lg: 'h-16'
  }

  const variantClasses = {
    default: 'bg-bg-primary',
    glass: 'bg-glass-bg backdrop-blur-glass-strong',
    neon: 'bg-glass-bg backdrop-blur-glass-strong border-accent-neon/20',
    transparent: 'bg-transparent'
  }

  const baseClasses = [
    'flex items-center justify-between px-4 w-full',
    heightClasses[height],
    variantClasses[variant],
    bordered && variant !== 'transparent' ? 'border-b border-glass-border' : '',
    fixed ? 'fixed top-0 left-0 right-0 z-nav' : '',
    backgroundColor || '',
    className
  ].filter(Boolean).join(' ')

  const handleBack = () => {
    if (onBack) {
      onBack()
    } else {
      // 默认返回行为
      if (typeof window !== 'undefined' && window.history.length > 1) {
        window.history.back()
      }
    }
  }

  return (
    <View className={baseClasses} {...props}>
      {/* 左侧内容 */}
      <View className="flex items-center flex-shrink-0">
        {leftContent ? (
          leftContent
        ) : showBack ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleBack}
            className="p-2"
          >
            <Typography
              variant="body1"
              color={textColor}
              glow={glow}
              className="font-bold"
            >
              ← 返回
            </Typography>
          </Button>
        ) : null}
      </View>

      {/* 中间标题 */}
      <View className="flex-1 flex items-center justify-center px-4">
        {title && (
          <Typography
            variant="h4"
            color={textColor}
            glow={glow}
            className="font-bold truncate"
          >
            {title}
          </Typography>
        )}
      </View>

      {/* 右侧内容 */}
      <View className="flex items-center flex-shrink-0">
        {rightContent}
      </View>
    </View>
  )
} 