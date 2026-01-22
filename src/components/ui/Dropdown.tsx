import { View, Text } from '@tarojs/components'
import { useState } from 'react'
import { cn } from '@/business/actions/util'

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
    variant?: 'default' | 'outline' | 'ghost'
    size?: 'sm' | 'md' | 'lg'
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
    formatPrice = (price) => `¥${price}`,
    variant = 'default',
    size = 'md'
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

    // Trigger variants
    const triggerVariants = {
        default: 'bg-white border-gray-200 hover:border-gray-300',
        outline: 'bg-transparent border-2 border-gray-300 hover:border-gray-400',
        ghost: 'bg-transparent border-transparent hover:bg-gray-100'
    }

    // Size variants
    const sizeVariants = {
        sm: 'p-2 text-sm',
        md: 'p-4 text-base',
        lg: 'p-5 text-lg'
    }

    return (
        <View className={cn("relative", className)}>
            {/* 标题区域 */}
            {(title || subtitle) && (
                <View className={cn("flex items-center justify-between mb-3")}>
                    {title && (
                        <Text className={cn("text-base font-semibold text-gray-900")}>
                            {title}
                        </Text>
                    )}
                    {subtitle && (
                        <Text className={cn("text-xs text-gray-500")}>
                            {subtitle}
                        </Text>
                    )}
                </View>
            )}

            {/* 选择器触发器 */}
            <View 
                className={cn(
                    "flex items-center justify-between border border-solid rounded-lg transition-all duration-200",
                    triggerVariants[variant],
                    sizeVariants[size],
                    disabled 
                        ? "bg-gray-50 cursor-not-allowed opacity-60" 
                        : "cursor-pointer active:bg-gray-50"
                )}
                onClick={handleToggle}
            >
                <View className={cn("flex items-center gap-3 flex-1")}>
                    {selectedOption ? (
                        <>
                            <Text className={cn(
                                "font-semibold text-gray-900",
                                size === 'sm' && 'text-sm',
                                size === 'md' && 'text-base',
                                size === 'lg' && 'text-lg'
                            )}>
                                {selectedOption.label}
                            </Text>
                            {showPrice && selectedOption.price && (
                                <Text className={cn("text-sm text-gray-500")}>
                                    {formatPrice(selectedOption.price)}
                                </Text>
                            )}
                            {selectedOption.recommended && (
                                <View className={cn("px-2 py-1 bg-blue-50 rounded-full")}>
                                    <Text className={cn("text-blue-600 text-xs font-medium")}>推荐</Text>
                                </View>
                            )}
                        </>
                    ) : (
                        <Text className={cn("text-gray-500")}>{placeholder}</Text>
                    )}
                </View>
                <View className={cn(
                    "w-5 h-5 border-r-2 border-b-2 border-solid border-gray-400 transform transition-transform duration-200",
                    isOpen ? 'rotate-45' : '-rotate-45'
                )}></View>
            </View>
            
            {/* 下拉选项列表 */}
            {isOpen && (
                <View className={cn(
                    "absolute top-full left-0 right-0 mt-1",
                    "bg-white border border-solid border-gray-200 rounded-lg shadow-lg",
                    "z-10 max-h-60 overflow-y-auto",
                    "animate-in fade-in-0 zoom-in-95"
                )}>
                    {options.map(option => {
                        const isSelected = selectedId === option.id
                        const isDisabled = option.disabled || disabled
                        
                        return (
                            <View
                                key={option.id}
                                className={cn(
                                    "flex items-center justify-between",
                                    sizeVariants[size],
                                    "border-b border-solid border-gray-100 last:border-b-0",
                                    "transition-all duration-150",
                                    isDisabled && "bg-gray-50 cursor-not-allowed opacity-60",
                                    !isDisabled && "cursor-pointer hover:bg-gray-50 active:bg-gray-100",
                                    isSelected && "bg-primary-50 border-r-4 border-solid border-r-primary-500"
                                )}
                                onClick={() => handleSelect(option)}
                            >
                                <View className={cn("flex items-center gap-3 flex-1")}>
                                    <Text className={cn(
                                        "font-semibold",
                                        isSelected && 'text-primary-700',
                                        isDisabled && !isSelected && 'text-gray-400',
                                        !isSelected && !isDisabled && 'text-gray-900'
                                    )}>
                                        {option.label}
                                    </Text>
                                    {option.recommended && (
                                        <View className={cn("px-2 py-1 bg-blue-50 rounded-full")}>
                                            <Text className={cn("text-blue-600 text-xs font-medium")}>推荐</Text>
                                        </View>
                                    )}
                                </View>
                                <View className={cn("flex items-center gap-2")}>
                                    {showPrice && option.price && (
                                        <Text className={cn(
                                            "font-semibold",
                                            isSelected && 'text-primary-600',
                                            isDisabled && !isSelected && 'text-gray-400',
                                            !isSelected && !isDisabled && 'text-gray-600'
                                        )}>
                                            {formatPrice(option.price)}
                                        </Text>
                                    )}
                                    {isSelected && (
                                        <View className={cn(
                                            "w-5 h-5 bg-primary-500 rounded-full",
                                            "flex items-center justify-center"
                                        )}>
                                            <Text className={cn("text-white text-xs")}>✓</Text>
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
