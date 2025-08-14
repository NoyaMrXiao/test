import { View, ViewProps } from '@tarojs/components'
import { ReactNode } from 'react'
import { Typography } from './Typography'

interface DividerProps extends ViewProps {
  orientation?: 'horizontal' | 'vertical'
  variant?: 'default' | 'neon' | 'pink' | 'green'
  size?: 'sm' | 'md' | 'lg'
  textAlign?: 'left' | 'center' | 'right'
  children?: ReactNode
  dashed?: boolean
  glow?: boolean
}

export function Divider({
  orientation = 'horizontal',
  variant = 'default',
  size = 'md',
  textAlign = 'center',
  children,
  dashed = false,
  glow = false,
  className = '',
  ...props
}: DividerProps) {
  const baseClasses = 'flex items-center'
  
  const sizeClasses = {
    sm: orientation === 'horizontal' ? 'h-px' : 'w-px h-4',
    md: orientation === 'horizontal' ? 'h-0.5' : 'w-0.5 h-6',
    lg: orientation === 'horizontal' ? 'h-1' : 'w-1 h-8'
  }

  const variantClasses = {
    default: 'bg-glass-border',
    neon: 'bg-accent-neon',
    pink: 'bg-accent-pink',
    green: 'bg-accent-green'
  }

  const glowClasses = {
    default: '',
    neon: 'shadow-neon',
    pink: 'shadow-pink',
    green: 'shadow-green'
  }

  const lineClasses = [
    sizeClasses[size],
    variantClasses[variant],
    glow ? glowClasses[variant] : '',
    dashed ? 'border-dashed' : '',
    orientation === 'horizontal' ? 'flex-1' : ''
  ].filter(Boolean).join(' ')

  // 垂直分割线
  if (orientation === 'vertical') {
    return (
      <View 
        className={`${baseClasses} ${lineClasses} ${className}`}
        {...props}
      />
    )
  }

  // 水平分割线
  if (!children) {
    return (
      <View 
        className={`${baseClasses} ${className}`}
        {...props}
      >
        <View className={lineClasses} />
      </View>
    )
  }

  // 带文字的水平分割线
  return (
    <View 
      className={`${baseClasses} gap-4 ${className}`}
      {...props}
    >
      {/* 左侧线条 */}
      {textAlign !== 'left' && (
        <View className={lineClasses} />
      )}
      
      {/* 文字内容 */}
      <View className="flex-shrink-0">
        {typeof children === 'string' ? (
          <Typography 
            variant="body2" 
            color={variant === 'default' ? 'secondary' : variant}
            glow={glow && variant !== 'default'}
            className="px-2 font-medium"
          >
            {children}
          </Typography>
        ) : (
          children
        )}
      </View>
      
      {/* 右侧线条 */}
      {textAlign !== 'right' && (
        <View className={lineClasses} />
      )}
    </View>
  )
} 