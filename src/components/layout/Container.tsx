import { View, ViewProps } from '@tarojs/components'
import { ReactNode } from 'react'

interface ContainerProps extends ViewProps {
  children: ReactNode
  padding?: boolean
}

export function Container({
  children,
  padding = true,
  className = '',
  ...props
}: ContainerProps) {
  const baseClasses = 'min-h-screen bg-gradient-dark relative overflow-hidden'
  const paddingClasses = padding ? 'p-5' : ''
  
  const finalClasses = [
    baseClasses,
    paddingClasses,
    className
  ].filter(Boolean).join(' ')

  return (
    <View className={finalClasses} {...props}>
      {children}
    </View>
  )
} 