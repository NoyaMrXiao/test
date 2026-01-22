import React from 'react'
import { View, Text, Input, InputProps, Image } from '@tarojs/components'
import { cn } from '@/business/actions/util'
import { search } from '@/assets'

export interface SearchBoxProps extends Omit<InputProps, 'className'> {
  /** 搜索框的值 */
  value?: string
  /** 输入变化回调 */
  onInput?: (e: any) => void
  /** 占位符文本 */
  placeholder?: string
  /** 占位符样式类名 */
  placeholderClass?: string
  /** 搜索图标 */
  icon?: string
  /** 外层容器样式类名 */
  className?: string
  /** 输入框样式类名 */
  inputClassName?: string
  /** 是否显示边距 */
  showPadding?: boolean
}

export const SearchBox: React.FC<SearchBoxProps> = ({
  value = '',
  onInput,
  placeholder = '搜索...',
  placeholderClass = 'text-gray-400 font-sans',
  icon = search,
  className = '',
  inputClassName = '',
  showPadding = true,
  ...props
}) => {
  const containerClass = showPadding ? 'px-4 pt-4 pb-3' : ''

  return (
    <View className={cn(containerClass, className)}>
      <View className="bg-white rounded-full shadow-sm border border-gray-100 flex items-center px-1 py-1 gap-2 hover:shadow-md transition-shadow">
        <Image src={icon} className="w-6 h-6" />
        <Input
          value={value}
          onInput={onInput}
          placeholder={placeholder}
          placeholderClass={placeholderClass}
          className={`flex-1 bg-transparent outline-none text-sm text-gray-700 placeholder:text-gray-400 font-sans ${inputClassName}`}
          {...props}
        />
        {value && (
          <View className="w-4 h-4 bg-gray-100 rounded-full flex items-center justify-center">
            <Text className="text-gray-500 text-xs"></Text>
          </View>
        )}
      </View>
    </View>
  )
}

export default SearchBox 