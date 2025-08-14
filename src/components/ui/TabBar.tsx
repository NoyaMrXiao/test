import { View, ViewProps } from '@tarojs/components'
import { ReactNode } from 'react'
import { Typography } from './Typography'
import { Badge } from './Badge'

export interface TabItem {
  key: string
  label: string
  icon?: ReactNode
  activeIcon?: ReactNode
  badge?: number | string
  disabled?: boolean
}

interface TabBarProps extends ViewProps {
  items: TabItem[]
  activeKey?: string
  onChange?: (key: string) => void
  variant?: 'default' | 'glass' | 'neon' | 'floating'
  position?: 'top' | 'bottom'
  size?: 'sm' | 'md' | 'lg'
  animated?: boolean
  showBadge?: boolean
  fixed?: boolean
  safeArea?: boolean
  glow?: boolean
}

export function TabBar({
  items,
  activeKey,
  onChange,
  variant = 'glass',
  position = 'bottom',
  size = 'md',
  animated = true,
  showBadge = true,
  fixed = false,
  safeArea = true,
  glow = false,
  className = '',
  ...props
}: TabBarProps) {
  const sizeClasses = {
    sm: 'h-12 text-xs',
    md: 'h-16 text-sm',
    lg: 'h-20 text-base'
  }

  const variantClasses = {
    default: 'bg-bg-primary border-glass-border',
    glass: 'bg-glass-bg backdrop-blur-glass-strong border-glass-border',
    neon: 'bg-glass-bg backdrop-blur-glass-strong border-accent-neon/20',
    floating: 'bg-glass-bg backdrop-blur-glass-strong border-glass-border rounded-t-3xl'
  }

  const baseClasses = [
    'flex items-center justify-around w-full border-t',
    sizeClasses[size],
    variantClasses[variant],
    position === 'top' ? 'border-b border-t-0' : '',
    fixed ? (position === 'bottom' ? 'fixed bottom-0 left-0 right-0 z-nav' : 'fixed top-0 left-0 right-0 z-nav') : '',
    safeArea ? 'pb-safe' : '',
    className
  ].filter(Boolean).join(' ')

  const handleTabClick = (item: TabItem) => {
    if (item.disabled) return
    onChange?.(item.key)
  }

  const renderTabItem = (item: TabItem, index: number) => {
    const isActive = activeKey === item.key
    const iconToShow = isActive && item.activeIcon ? item.activeIcon : item.icon

    return (
      <View
        key={item.key}
        className={`
          relative flex flex-col items-center justify-center flex-1 cursor-pointer transition-all duration-300
          ${animated ? 'transform' : ''}
          ${isActive ? 'scale-105' : 'hover:scale-102'}
          ${item.disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
        onClick={() => handleTabClick(item)}
      >
        {/* 图标容器 */}
        <View className="relative mb-1">
          {iconToShow && (
            <View
              className={`
                transition-all duration-300
                ${isActive ? 'text-accent-neon' : 'text-text-secondary'}
                ${glow && isActive ? 'text-shadow-neon' : ''}
              `}
            >
              {iconToShow}
            </View>
          )}
          
          {/* 徽章 */}
          {showBadge && item.badge && (
            <View className="absolute -top-1 -right-1">
              <Badge
                variant="primary"
                size="sm"
                className="min-w-4 h-4 text-xs"
              >
                {typeof item.badge === 'number' && item.badge > 99 ? '99+' : item.badge}
              </Badge>
            </View>
          )}
        </View>

        {/* 文字标签 */}
        <Typography
          variant="caption"
          color={isActive ? 'neon' : 'secondary'}
          glow={glow && isActive}
          className={`
            font-medium transition-all duration-300
            ${isActive ? 'text-accent-neon' : 'text-text-secondary'}
          `}
        >
          {item.label}
        </Typography>

        {/* 激活指示器 */}
        {isActive && (
          <View
            className={`
              absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 rounded-full transition-all duration-300
              ${variant === 'neon' ? 'bg-accent-neon shadow-neon' : 'bg-accent-neon'}
              ${glow ? 'shadow-neon' : ''}
            `}
          />
        )}

        {/* 霓虹光效 */}
        {isActive && glow && (
          <View
            className={`
              absolute inset-0 rounded-xl opacity-10 transition-all duration-300
              ${variant === 'neon' ? 'bg-accent-neon' : 'bg-accent-neon'}
            `}
          />
        )}
      </View>
    )
  }

  return (
    <View className={baseClasses} {...props}>
      {items.map((item, index) => renderTabItem(item, index))}
    </View>
  )
} 