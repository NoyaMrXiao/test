import { Input as TaroInput, InputProps, View, Text } from '@tarojs/components'
import { ReactNode, useEffect, useState } from 'react'
import { cn } from '@/business/actions/util'

interface UIInputProps extends Omit<InputProps, 'size'> {
  variant?: 'minimal' | 'underline' | 'filled' | 'outlined' | 'rounded'
  size?: 'sm' | 'md' | 'lg'
  label?: string
  error?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  fullWidth?: boolean
  containerClassName?: string
  adjustPosition?: boolean // 键盘弹起时自动调整位置
  holdKeyboard?: boolean // 点击键盘上的按钮时是否保持键盘不收起
  cursorSpacing?: number // 光标与键盘的距离，单位 px，确保输入框不被键盘遮挡
  maintainCursor?: boolean // 是否在受控输入时保留原有光标位置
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
  adjustPosition = true,
  holdKeyboard = false,
  cursorSpacing = 30,
  maintainCursor = true,
  onFocus,
  onBlur,
  onInput,
  cursor,
  ...props
}: UIInputProps) {
  const [isFocused, setIsFocused] = useState(false)
  const [cursorPosition, setCursorPosition] = useState<number | undefined>(cursor)

  useEffect(() => {
    if (maintainCursor) {
      setCursorPosition(cursor)
    }
  }, [cursor, maintainCursor])
  
  // 计算实际的 cursorSpacing，考虑 label 和 error 的高度
  const actualCursorSpacing = (() => {
    let spacing = cursorSpacing
    // 如果有标签，增加间距以确保标签也能被看见
    if (label) {
      spacing += 30
    }
    // 如果有错误信息，也增加一些间距
    if (error) {
      spacing += 20
    }
    return spacing
  })()
  
  // 容器样式（根据 variant）
  const containerVariantClasses = {
    minimal: 'bg-transparent border-none',
    underline: `bg-transparent pb-2 border-b-2 border-solid ${error ? 'border-red-500' : isFocused ? 'border-black' : 'border-gray-300'}`,
    filled: `bg-gray-50 rounded-lg border-solid ${error ? 'border-2 border-red-500' : isFocused ? 'border-2 border-blue-600 bg-white' : 'border border-gray-200'}`,
    outlined: `bg-white border-2 border-solid rounded-lg ${error ? 'border-red-500' : isFocused ? 'border-blue-600' : 'border-gray-300'}`,
    rounded: `bg-gray-50 rounded-full border-solid ${error ? 'border-2 border-red-500' : isFocused ? 'border-2 border-black bg-white' : 'border border-border-primary'}`
  }
  
  // 尺寸样式 - underline 变体使用较少的 padding
  const sizeClasses = {
    sm: {
      container: variant === 'underline' ? 'py-2 min-h-[40px]' : 'px-3 py-2 min-h-[40px]',
      text: 'text-sm',
      icon: 'w-4 h-4'
    },
    md: {
      container: variant === 'underline' ? 'py-3 min-h-[44px]' : 'px-4 py-3 min-h-[48px]',
      text: 'text-base',
      icon: 'w-5 h-5'
    },
    lg: {
      container: variant === 'underline' ? 'py-4 min-h-[52px]' : 'px-5 py-4 min-h-[56px]',
      text: 'text-lg',
      icon: 'w-6 h-6'
    }
  }
  
  // 输入框样式 - 重置原始样式 + 自定义样式
  const inputClasses = cn(
    'm-0 p-0 box-border w-full bg-transparent outline-none border-none',
    'text-gray-900 placeholder:text-gray-400',
    sizeClasses[size].text,
    disabled && 'text-gray-400',
    className
  )
  
  // 容器样式 - 包含重置和自定义样式
  const containerClasses = cn(
    'relative flex items-center',
    'transition-all duration-200 ease-in-out',
    'box-border',
    containerVariantClasses[variant],
    sizeClasses[size].container,
    disabled && 'opacity-50 cursor-not-allowed bg-gray-100',
    isFocused && 'shadow-sm',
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

  const handleInput = (e) => {
    if (maintainCursor) {
      setCursorPosition(e.detail.cursor)
    }
    onInput?.(e)
  }

  return (
    <View className={cn(fullWidth && 'w-full', 'mb-1')}>
      {/* 标签 */}
      {label && (
        <View className="mb-2">
          <Text className={cn(
            'text-sm font-medium',
            'transition-colors duration-200 ease-in-out',
            error ? 'text-red-500' : isFocused ? 'text-black' : 'text-gray-700'
          )}>
            {label}
          </Text>
        </View>
      )}
      
      {/* 输入框容器 */}
      <View className={containerClasses}>
        {/* 左侧图标 */}
        {leftIcon && !isFocused && (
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
          style={{ fontFamily: 'Songti' }}
          disabled={disabled}
          adjustPosition={adjustPosition}
          alwaysEmbed
          holdKeyboard={holdKeyboard}
          cursorSpacing={actualCursorSpacing}
          cursor={maintainCursor ? cursorPosition : cursor}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onInput={handleInput}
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
