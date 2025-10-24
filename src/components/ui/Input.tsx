import { Input as TaroInput, InputProps, View, Text } from '@tarojs/components'
import { ReactNode, useState } from 'react'
import { cn } from '@/actions/util'

interface UIInputProps extends Omit<InputProps, 'size'> {
  variant?: 'minimal' | 'underline' | 'filled' | 'outlined' | 'rounded'
  size?: 'sm' | 'md' | 'lg'
  label?: string
  error?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  fullWidth?: boolean
  containerClassName?: string
}

export function Input({
  variant = 'rounded',
  size = 'md',
  label,
  error,
  leftIcon,
  rightIcon,
  fullWidth = true,
  className = '',
  containerClassName = '',
  placeholder = '',
  disabled,
  onFocus,
  onBlur,
  ...props
}: UIInputProps) {
  const [isFocused, setIsFocused] = useState(false)
  
  // 容器样式（根据 variant）
  const containerVariantClasses = {
    minimal: 'bg-transparent border-none',
    underline: `bg-transparent border-b-2 ${error ? 'border-red-500' : isFocused ? 'border-gray-900' : 'border-gray-200'}`,
    filled: `bg-white rounded-lg ${error ? 'border border-red-500' : isFocused ? 'border border-gray-400' : 'border border-transparent'}`,
    outlined: `bg-white border-2 rounded-lg ${error ? 'border-red-500' : isFocused ? 'border-gray-900' : 'border-gray-300'}`,
    rounded: `bg-white rounded-full ${error ? 'border border-red-500' : isFocused ? 'border border-gray-400' : 'border border-transparent'}`
  }
  
  // 尺寸样式
  const sizeClasses = {
    sm: {
      container: 'px-3 py-2',
      text: 'text-sm',
      icon: 'w-4 h-4'
    },
    md: {
      container: 'px-4 py-3',
      text: 'text-base',
      icon: 'w-5 h-5'
    },
    lg: {
      container: 'px-5 py-4',
      text: 'text-lg',
      icon: 'w-6 h-6'
    }
  }
  
  // 输入框样式 - 重置原始样式 + 自定义样式
  const inputClasses = cn(
    'm-0 p-0 box-border w-full bg-transparent outline-none border-none',
    'text-text-primary placeholder:text-text-tertiary',
    sizeClasses[size].text,
    className
  )
  
  // 容器样式 - 包含重置和自定义样式
  const containerClasses = cn(
    'relative flex items-center',
    'transition-all duration-300 ease-in-out',
    'box-border bg-white',
    containerVariantClasses[variant],
    sizeClasses[size].container,
    disabled && 'opacity-50 cursor-not-allowed',
    containerClassName
  )

  const handleFocus = (e) => {
    setIsFocused(true)
    onFocus?.(e)
  }

  const handleBlur = (e) => {
    setIsFocused(false)
    onBlur?.(e)
  }

  return (
    <View className={cn(fullWidth && 'w-full bg-white')}>
      {/* 标签 */}
      {label && (
        <View className="mb-2">
          <Text className={cn(
            'text-sm font-medium',
            'transition-colors duration-200 ease-in-out',
            error ? 'text-red-500' : 'text-text-secondary'
          )}>
            {label}
          </Text>
        </View>
      )}
      
      {/* 输入框容器 */}
      <View className={containerClasses}>
        {/* 左侧图标 */}
        {leftIcon && (
          <View className={cn(
            'flex-shrink-0 mr-2 flex items-center justify-center',
            'transition-colors duration-200 ease-in-out',
            sizeClasses[size].icon,
            error ? 'text-red-500' : 'text-text-secondary'
          )}>
            {leftIcon}
          </View>
        )}
        
        {/* 输入框 */}
        <TaroInput
          className={inputClasses}
          placeholder={placeholder}
          placeholderClass="text-text-tertiary"
          disabled={disabled}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />
        
        {/* 右侧图标 */}
        {rightIcon && (
          <View className={cn(
            'flex-shrink-0 ml-2 flex items-center justify-center',
            'transition-colors duration-200 ease-in-out',
            sizeClasses[size].icon,
            error ? 'text-red-500' : 'text-text-secondary'
          )}>
            {rightIcon}
          </View>
        )}
      </View>
      
      {/* 错误信息 */}
      {error && (
        <View className="mt-1.5 px-1 animate-fade-in">
          <Text className="text-xs text-red-500">{error}</Text>
        </View>
      )}
    </View>
  )
} 