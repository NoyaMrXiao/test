import { Input as TaroInput, InputProps, View, Text } from '@tarojs/components'
import { ReactNode } from 'react'

interface UIInputProps extends Omit<InputProps, 'size'> {
  variant?: 'minimal' | 'underline' | 'filled' | 'outlined'
  size?: 'sm' | 'md' | 'lg'
  label?: string
  error?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  fullWidth?: boolean
}

export function Input({
  variant = 'underline',
  size = 'md',
  label,
  error,
  leftIcon,
  rightIcon,
  fullWidth = true,
  className = '',
  placeholder = '',
  disabled,
  ...props
}: UIInputProps) {
  
  const variantClasses = {
    minimal: 'bg-transparent border-none text-gray-900',
    underline: 'bg-transparent border-b border-gray-200 text-gray-900 focus:border-gray-400',
    filled: 'bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:border-gray-400',
    outlined: 'bg-white border border-gray-300 rounded-lg text-gray-900 focus:border-gray-500'
  }
  
  const sizeClasses = {
    sm: 'py-2 text-sm',
    md: 'py-3 text-base',
    lg: 'py-4 text-lg'
  }
  
  const baseClasses = 'w-full  transition-colors duration-200 outline-none'
  const disabledClasses = 'opacity-50 cursor-not-allowed'
  
  const inputClasses = [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    disabled ? disabledClasses : '',
    leftIcon ? 'pl-10' : '',
    className
  ].filter(Boolean).join(' ')

  return (
    <View className={fullWidth ? 'w-full' : ''}>
      {/* 标签 */}
      {label && (
        <View className="mb-2">
          <Text className="text-gray-500 text-sm">{label}</Text>
        </View>
      )}
      
      {/* 输入框容器 */}
      <View className="relative bg-bg-secondary px-4 rounded-full">
        {/* 左侧图标 */}
        {leftIcon && (
          <View className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10">
            {leftIcon}
          </View>
        )}
        
        {/* 输入框 */}
        <TaroInput
          className={inputClasses}
          placeholder={placeholder}
          placeholderClass="text-gray-400"
          disabled={disabled}
          {...props}
        />
        
      </View>
      
      {/* 错误信息 */}
      {error && (
        <View className="mt-1">
          <Text className="text-xs text-red-500">{error}</Text>
        </View>
      )}
    </View>
  )
} 