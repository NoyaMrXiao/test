import { View, Text } from '@tarojs/components'
import { ReactNode } from 'react'
import { useState } from 'react'

export interface DropdownOption {
    id: string
    label: string
    value?: string
    price?: number
    recommended?: boolean
    disabled?: boolean
}

interface DropdownProps {
    options: DropdownOption[]
    selectedId?: string
    onSelect: (option: DropdownOption) => void
    placeholder?: string
    title?: string
    subtitle?: string
    className?: string
    disabled?: boolean
    showPrice?: boolean
    formatPrice?: (price: number) => string
}

export function Dropdown({
    options,
    selectedId,
    onSelect,
    placeholder = '请选择',
    title,
    subtitle,
    className = '',
    disabled = false,
    showPrice = false,
    formatPrice = (price) => `¥${price}`
}: DropdownProps) {
    const selectedOption = options.find(option => option.id === selectedId)
    const [isOpen, setIsOpen] = useState(false)

    const handleToggle = () => {
        if (!disabled) {
            setIsOpen(!isOpen)
        }
    }

    const handleSelect = (option: DropdownOption) => {
        if (!option.disabled) {
            onSelect(option)
            setIsOpen(false)
        }
    }

    return (
        <View className={`relative ${className}`}>
            {/* 标题区域 */}
            {(title || subtitle) && (
                <View className="flex items-center justify-between mb-3">
                    {title && <Text className="text-base font-semibold text-gray-900">{title}</Text>}
                    {subtitle && <Text className="text-xs text-gray-500">{subtitle}</Text>}
                </View>
            )}

            {/* 选择器触发器 */}
            <View 
                className={`flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-white transition-colors ${
                    disabled 
                        ? 'bg-gray-50 cursor-not-allowed' 
                        : 'cursor-pointer hover:border-gray-300 active:bg-gray-50'
                }`}
                onClick={handleToggle}
            >
                <View className="flex items-center gap-3">
                    {selectedOption ? (
                        <>
                            <Text className="text-base font-semibold text-gray-900">
                                {selectedOption.label}
                            </Text>
                            {showPrice && selectedOption.price && (
                                <Text className="text-sm text-gray-500">
                                    {formatPrice(selectedOption.price)}
                                </Text>
                            )}
                            {selectedOption.recommended && (
                                <View className="px-2 py-1 bg-blue-50 rounded-full">
                                    <Text className="text-blue-600 text-xs font-medium">推荐</Text>
                                </View>
                            )}
                        </>
                    ) : (
                        <Text className="text-gray-500">{placeholder}</Text>
                    )}
                </View>
                <View className={`w-5 h-5 border-r-2 border-b-2 border-gray-400 transform transition-transform ${
                    isOpen ? 'rotate-45' : '-rotate-45'
                }`}></View>
            </View>
            
            {/* 下拉选项列表 */}
            {isOpen && (
                <View className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
                    {options.map(option => {
                        const isSelected = selectedId === option.id
                        const isDisabled = option.disabled || disabled
                        
                        return (
                            <View
                                key={option.id}
                                className={`flex items-center justify-between p-4 border-b border-gray-100 last:border-b-0 transition-colors ${
                                    isDisabled
                                        ? 'bg-gray-50 cursor-not-allowed'
                                        : 'cursor-pointer hover:bg-gray-50 active:bg-gray-100'
                                } ${
                                    isSelected ? 'bg-red-50 border-r-4 border-r-red-500' : ''
                                }`}
                                onClick={() => handleSelect(option)}
                            >
                                <View className="flex items-center gap-3">
                                    <Text className={`font-semibold ${
                                        isSelected 
                                            ? 'text-red-700' 
                                            : isDisabled 
                                                ? 'text-gray-400' 
                                                : 'text-gray-900'
                                    }`}>
                                        {option.label}
                                    </Text>
                                    {option.recommended && (
                                        <View className="px-2 py-1 bg-blue-50 rounded-full">
                                            <Text className="text-blue-600 text-xs font-medium">推荐</Text>
                                        </View>
                                    )}
                                </View>
                                <View className="flex items-center gap-2">
                                    {showPrice && option.price && (
                                        <Text className={`font-semibold ${
                                            isSelected 
                                                ? 'text-red-600' 
                                                : isDisabled 
                                                    ? 'text-gray-400' 
                                                    : 'text-gray-600'
                                        }`}>
                                            {formatPrice(option.price)}
                                        </Text>
                                    )}
                                    {isSelected && (
                                        <View className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                                            <Text className="text-white text-xs">✓</Text>
                                        </View>
                                    )}
                                </View>
                            </View>
                        )
                    })}
                </View>
            )}
        </View>
    )
}
