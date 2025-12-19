import { View, ViewProps } from '@tarojs/components'
import { ReactNode } from 'react'

interface CardProps extends ViewProps {
  variant?: 'default' | 'glass' | 'premium' | 'neon'
  padding?: 'sm' | 'md' | 'lg'
  children: ReactNode
}

export function Card({
  variant = 'glass',
  padding = 'md',
  className = '',
  children,
  ...props
}: CardProps) {
  const baseClasses = 'rounded-3xl relative overflow-hidden transition-all duration-300'
  
  const variantClasses = {
    default: 'bg-bg-secondary border border-border-secondary',
    glass: 'bg-glass-bg backdrop-blur-glass-strong border border-glass-border',
    premium: 'bg-gradient-premium backdrop-blur-glass-heavy border border-accent-pink/20 shadow-glass-premium',
    neon: 'bg-glass-bg backdrop-blur-glass-strong border border-accent-neon/20 shadow-glass'
  }
  
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  }
  
  const finalClasses = [
    baseClasses,
    variantClasses[variant],
    paddingClasses[padding],
    className
  ].filter(Boolean).join(' ')

  return (
    <View className={finalClasses} {...props}>
      {children}
    </View>
  )
} 