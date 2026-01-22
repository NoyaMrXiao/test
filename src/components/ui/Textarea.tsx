import { Textarea as TaroTextarea, TextareaProps, View, Text } from '@tarojs/components'
import { useState } from 'react'
import { cn } from '@/business/actions/util'

interface UITextareaProps extends Omit<TextareaProps, 'size'> {
  variant?: 'minimal' | 'underline' | 'filled' | 'outlined' | 'rounded'
  size?: 'sm' | 'md' | 'lg'
  label?: string
  error?: string
  fullWidth?: boolean
  containerClassName?: string
  adjustPosition?: boolean // 键盘弹起时自动调整位置
  holdKeyboard?: boolean // 点击键盘上的按钮时是否保持键盘不收起
  cursorSpacing?: number // 光标与键盘的距离，单位 px
  showCount?: boolean // 是否显示字符计数
  autoHeight?: boolean // 是否自适应内容高度
  minHeight?: number // 最小高度（仅在 autoHeight 为 false 时生效）
  showConfirmBar?: boolean // 是否显示键盘上方带有"完成"按钮那一栏
}

export function Textarea({
  variant = 'outlined',
  size = 'md',
  label,
  error,
  fullWidth = true,
  className = '',
  containerClassName = '',
  placeholder = '',
  disabled,
  adjustPosition = true,
  holdKeyboard = false,
  cursorSpacing = 30,
  showCount = false,
  autoHeight = false,
  minHeight,
  maxlength = -1,
  value,
  onFocus,
  onBlur,
  onInput,
  showConfirmBar = true,
  ...props
}: UITextareaProps) {
  const [isFocused, setIsFocused] = useState(false)
  const [currentLength, setCurrentLength] = useState(0)
  
  // 计算实际的 cursorSpacing，考虑 label、error 和 count 的高度
  const actualCursorSpacing = (() => {
    let spacing = cursorSpacing
    if (label) {
      spacing += 30
    }
    if (error) {
      spacing += 20
    }
    if (showCount) {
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
    rounded: `bg-gray-50 rounded-2xl border-solid ${error ? 'border-2 border-red-500' : isFocused ? 'border-2 border-blue-600 bg-white' : 'border border-gray-200'}`
  }
  
  // 尺寸样式
  const sizeClasses = {
    sm: {
      container: variant === 'underline' ? 'py-2' : 'px-3 py-2',
      text: 'text-sm leading-relaxed',
      defaultMinHeight: 100
    },
    md: {
      container: variant === 'underline' ? 'py-3' : 'px-4 py-3',
      text: 'text-base leading-relaxed',
      defaultMinHeight: 140
    },
    lg: {
      container: variant === 'underline' ? 'py-4' : 'px-5 py-4',
      text: 'text-lg leading-relaxed',
      defaultMinHeight: 180
    }
  }
  
  // 计算实际的最小高度
  const actualMinHeight = minHeight !== undefined ? minHeight : sizeClasses[size].defaultMinHeight
  
  // Textarea 样式
  const textareaClasses = cn(
    'm-0 p-0 box-border w-full bg-transparent outline-none border-none',
    'text-gray-900 placeholder:text-gray-400',
    'resize-none', // 禁止调整大小
    'font-sans', // 使用 Tailwind 的 font-sans，已配置为 Songti SC
    sizeClasses[size].text,
    disabled && 'text-gray-400',
    className
  )
  
  // 容器样式
  const containerClasses = cn(
    'relative flex flex-col',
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
    setCurrentLength(e.detail.value?.length || 0)
    onInput?.(e)
  }

  // 计算字符计数显示
  const countText = maxlength > 0 
    ? `${currentLength}/${maxlength}` 
    : `${currentLength}`

  return (
    <View className={cn(fullWidth && 'w-full', 'mb-1')}>
      {/* 标签 */}
      {label && (
        <View className="mb-2">
          <Text className={cn(
            'text-sm font-medium block',
            'transition-colors duration-200 ease-in-out',
            error ? 'text-red-500' : isFocused ? 'text-blue-600' : 'text-gray-700'
          )}>
            {label}
          </Text>
        </View>
      )}
      
      {/* Textarea 容器 */}
      <View className={containerClasses}>
        {/* Textarea */}
        <TaroTextarea
          className={textareaClasses}
          style={{
            height: autoHeight ? 'auto' : `${actualMinHeight}px`
          }}
          placeholder={placeholder}
          placeholderClass="text-text-tertiary font-sans"
          disabled={disabled}
          adjustPosition={adjustPosition}
          holdKeyboard={holdKeyboard}
          cursorSpacing={actualCursorSpacing}
          autoHeight={autoHeight}
          maxlength={maxlength}
          value={value}
          showConfirmBar={showConfirmBar}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onInput={handleInput}
          {...props}
        />
      </View>
      
      {/* 底部信息栏：错误信息 + 字符计数 */}
      {(error || showCount) && (
        <View className="mt-1.5 px-1 flex flex-row justify-between items-center">
          {/* 错误信息 */}
          {error && (
            <View className="flex-1 animate-fade-in">
              <Text className="text-xs block text-red-500">{error}</Text>
            </View>
          )}
          
          {/* 字符计数 */}
          {showCount && (
            <View className="flex-shrink-0">
              <Text className={cn(
                'text-xs block transition-colors duration-200 ease-in-out',
                maxlength > 0 && currentLength >= maxlength
                  ? 'text-red-500'
                  : 'text-gray-400'
              )}>
                {countText}
              </Text>
            </View>
          )}
        </View>
      )}
    </View>
  )
}

