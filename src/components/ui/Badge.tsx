import { View, Text, ViewProps } from '@tarojs/components'
import { ReactNode } from 'react'

interface BadgeProps extends ViewProps {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
}

export function Badge({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: BadgeProps) {
  const baseClasses = 'inline-flex items-center justify-center font-bold rounded-full'
  
  const variantClasses = {
    primary: 'bg-[#2A61FC] text-white',           // 品牌蓝色
    secondary: 'bg-[#374658] text-white',         // 深灰色  
    success: 'bg-[#02DF8B] text-white',           // 成功绿色
    warning: 'bg-[#FF9F43] text-white',           // 警告橙色
    error: 'bg-[#EA5455] text-white'              // 错误红色
  }
  
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs min-h-5',
    md: 'px-3 py-1 text-sm min-h-6',
    lg: 'px-4 py-1.5 text-base min-h-8'
  }
  
  const finalClasses = [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className
  ].filter(Boolean).join(' ')

  return (
    <View className={finalClasses} {...props}>
      <Text className="font-bold">{children}</Text>
    </View>
  )
} 