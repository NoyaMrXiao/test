import { View, Text, Picker } from '@tarojs/components'
import { ReactNode } from 'react'
import { cn } from '@/business/actions/util'

// ===== Types =====
export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

interface SelectProps {
  variant?: 'minimal' | 'underline' | 'filled' | 'outlined' | 'rounded'
  size?: 'sm' | 'md' | 'lg'
  label?: string
  error?: string
  placeholder?: string
  options: SelectOption[]
  value?: string
  onChange?: (value: string, option: SelectOption) => void
  disabled?: boolean
  fullWidth?: boolean
  className?: string
  containerClassName?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  showArrowBg?: boolean
}

// ===== Main Component =====
export function Select({
  variant = 'rounded',
  size = 'md',
  label,
  error,
  placeholder = '请选择',
  options,
  value,
  onChange,
  disabled = false,
  fullWidth = true,
  className = '',
  containerClassName = '',
  leftIcon,
  rightIcon,
  showArrowBg = false
}: SelectProps) {
  const selectedOption = options.find(opt => opt.value === value)
  const selectedIndex = options.findIndex(opt => opt.value === value)
  
  // 容器样式（根据 variant）
  const containerVariantClasses = {
    minimal: 'bg-transparent border-none',
    underline: `bg-transparent pb-2 border-b-2 border-solid ${error ? 'border-red-500' : 'border-gray-300'}`,
    filled: `bg-gray-50 rounded-lg border-solid ${error ? 'border-2 border-red-500' : 'border border-gray-200'}`,
    outlined: `bg-white border-2 border-solid rounded-lg ${error ? 'border-red-500' : 'border-gray-300'}`,
    rounded: `bg-gray-50 rounded-full border-solid ${error ? 'border-2 border-red-500' : 'border border-gray-200'}`
  }
  
  // 尺寸样式
  const sizeClasses = {
    sm: {
      container: variant === 'underline' ? 'py-2 min-h-[40px]' : 'px-3 py-2 min-h-[40px]',
      text: 'text-sm',
      icon: 'w-4 h-4'
    },
    md: {
      container: variant === 'underline' ? 'py-3 min-h-[48px]' : 'px-4 py-3 min-h-[48px]',
      text: 'text-base',
      icon: 'w-5 h-5'
    },
    lg: {
      container: variant === 'underline' ? 'py-4 min-h-[56px]' : 'px-5 py-4 min-h-[56px]',
      text: 'text-lg',
      icon: 'w-6 h-6'
    }
  }
  
  // 容器样式
  const containerClasses = cn(
    'flex items-center',
    'transition-all duration-200 ease-in-out',
    'box-border',
    containerVariantClasses[variant],
    sizeClasses[size].container,
    disabled && 'opacity-50 cursor-not-allowed bg-gray-100',
    containerClassName
  )
  
  // 处理选择变化
  const handleChange = (e) => {
    const index = e.detail.value
    const selectedOption = options[index]
    if (selectedOption && !selectedOption.disabled) {
      onChange?.(selectedOption.value, selectedOption)
    }
  }

  return (
    <View className={cn(fullWidth && 'w-full', 'mb-1', className)}>
      {/* 标签 */}
      {label && (
        <View className="mb-2">
          <Text className={cn(
            'text-sm font-medium',
            'transition-colors duration-200 ease-in-out',
            error ? 'text-red-500' : 'text-gray-700'
          )}>
            {label}
          </Text>
        </View>
      )}
      
      {/* 使用原生 Picker 组件 */}
      <Picker
        mode="selector"
        range={options.map(opt => opt.label)}
        value={selectedIndex >= 0 ? selectedIndex : 0}
        onChange={handleChange}
        disabled={disabled}
      >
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
          
          {/* 选中文本或占位符 */}
          <View className="flex-1 min-w-0">
            <Text className={cn(
              'block truncate',
              sizeClasses[size].text,
              selectedOption ? 'text-gray-900' : 'text-gray-400',
              disabled && 'text-gray-400'
            )}>
              {selectedOption ? selectedOption.label : placeholder}
            </Text>
          </View>
          
          {/* 右侧图标或下拉箭头 */}
          <View className={cn(
            'flex-shrink-0 ml-2 flex items-center justify-center'
          )}>
            {rightIcon || (
              <View className={cn(
                'flex items-center justify-center',
                'transition-all duration-200',
                showArrowBg && cn(
                  'rounded-full',
                  error ? 'bg-red-50' : 'bg-gray-100',
                  size === 'sm' && 'w-6 h-6',
                  size === 'md' && 'w-7 h-7',
                  size === 'lg' && 'w-8 h-8'
                ),
                !showArrowBg && 'px-1'
              )}>
                {/* 优雅的 Chevron 下拉箭头 */}
                <View 
                  className={cn(
                    'border-solid border-r-2 border-b-2',
                    'transform rotate-45',
                    error ? 'border-red-500' : showArrowBg ? 'border-gray-600' : 'border-gray-400',
                    size === 'sm' && 'w-2 h-2',
                    size === 'md' && 'w-2.5 h-2.5',
                    size === 'lg' && 'w-3 h-3'
                  )}
                  style={{
                    marginTop: size === 'sm' ? '-2px' : size === 'lg' ? '-3px' : '-2.5px'
                  }}
                />
              </View>
            )}
          </View>
        </View>
      </Picker>
      
      {/* 错误信息 */}
      {error && (
        <View className="mt-1.5 px-1 animate-fade-in">
          <Text className="text-xs text-red-500">{error}</Text>
        </View>
      )}
    </View>
  )
}

// ===== Sub-components (Optional Enhancement) =====

// Label 子组件
interface SelectLabelProps {
  children: ReactNode
  required?: boolean
  className?: string
}

function SelectLabel({ children, required, className }: SelectLabelProps) {
  return (
    <View className={cn('mb-2', className)}>
      <Text className="text-sm font-medium text-gray-700">
        {children}
        {required && <Text className="text-red-500 ml-1">*</Text>}
      </Text>
    </View>
  )
}

// Error 子组件
interface SelectErrorProps {
  children: ReactNode
  className?: string
}

function SelectError({ children, className }: SelectErrorProps) {
  return (
    <View className={cn('mt-1.5 px-1 animate-fade-in', className)}>
      <Text className="text-xs text-red-500">{children}</Text>
    </View>
  )
}

// Helper 子组件
interface SelectHelperProps {
  children: ReactNode
  className?: string
}

function SelectHelper({ children, className }: SelectHelperProps) {
  return (
    <View className={cn('mt-1.5 px-1', className)}>
      <Text className="text-xs text-gray-500">{children}</Text>
    </View>
  )
}

// ===== Export Compound Components =====
Select.Label = SelectLabel
Select.Error = SelectError
Select.Helper = SelectHelper

export { SelectLabel, SelectError, SelectHelper }
