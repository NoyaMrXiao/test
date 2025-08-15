import { View, Text, Input, Image } from '@tarojs/components'
import { useState } from 'react'
import { CommonBottomSheet } from './BottomSheet'
import { Button } from './Button'

export interface DropdownModalOption {
    id: string
    label: string
    value?: string
    price?: number
    recommended?: boolean
    disabled?: boolean
    imageUrl?: string
}

interface DropdownModalProps {
    visible: boolean
    title?: string
    subtitle?: string
    options: DropdownModalOption[]
    selectedId?: string
    onSelect: (option: DropdownModalOption, quantity?: number, blessing?: string) => void
    onClose: () => void
    showQuantity?: boolean
    showBlessing?: boolean
    placeholder?: string
    formatPrice?: (price: number) => string
    productImage?: string
}

export function DropdownModal({
    visible,
    title = '选择',
    subtitle,
    options,
    selectedId,
    onSelect,
    onClose,
    showQuantity = false,
    showBlessing = false,
    placeholder = '请选择',
    formatPrice = (price) => `¥${price}`,
    productImage
}: DropdownModalProps) {
    const [quantity, setQuantity] = useState(1)
    const [blessing, setBlessing] = useState('')
    const [selectedOption, setSelectedOption] = useState<DropdownModalOption | null>(null)

    const selectedOptionData = options.find(option => option.id === selectedId)

    const handleOptionSelect = (option: DropdownModalOption) => {
        setSelectedOption(option)
        // 更新selectedId以便正确显示选中状态
        // 不立即调用onSelect，让用户确认后再调用
    }

    const handleConfirm = () => {
        if (selectedOption) {
            onSelect(selectedOption, quantity, blessing)
        }
        onClose()
    }

    // 自定义关闭处理，只在点击遮罩层时关闭
    const handleCustomClose = () => {
        // 只在点击遮罩层时关闭，不处理内部元素的点击
        onClose()
    }

    const increaseQuantity = () => {
        if (quantity < 50) {
            setQuantity(prev => prev + 1)
        }
    }

    const decreaseQuantity = () => {
        if (quantity > 1) {
            setQuantity(prev => prev - 1)
        }
    }

    return (
        <CommonBottomSheet
            visible={visible}
            onClose={handleCustomClose}
            maskClosable={true}
        >
            <View
                onClick={(e) => e.stopPropagation()}
                onTouchMove={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
                onTouchEnd={(e) => e.stopPropagation()}
            >
                {/* 弹窗头部 */}
                <View className="flex items-center justify-between mb-6 px-4">
                    {/* 左侧产品缩略图和价格 */}
                    <View className="flex items-center gap-3">
                        <View className="relative">
                            <View className="w-12 h-12 rounded-xl overflow-hidden shadow-md border border-gray-100">
                                <Image
                                    src={productImage || selectedOptionData?.imageUrl || 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/perfume-bottle.jpg'}
                                    className="w-full h-full object-cover"
                                    mode="aspectFill"
                                />
                            </View>
                            <View className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gray-800 rounded-full flex items-center justify-center">
                                <Text className="text-white text-xs">⤢</Text>
                            </View>
                        </View>

                        {/* 价格和提示 */}
                        <View className="flex flex-col">
                            <Text className="text-2xl font-bold text-green-600">
                                {selectedOptionData?.price ? formatPrice(selectedOptionData.price) : '¥498'}
                            </Text>
                            <Text className="text-xs text-gray-500">
                                {subtitle || '请选择规格'}
                            </Text>
                        </View>
                    </View>

                    {/* 关闭按钮 */}
                    <View
                        className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 active:bg-gray-200"
                        onClick={(e) => {
                            e.stopPropagation()
                            onClose()
                        }}
                    >
                        <Text className="text-gray-600 text-lg">×</Text>
                    </View>
                </View>

                {/* 香型选择 */}
                <View className="mb-6 px-4" onClick={(e) => e.stopPropagation()}>
                    <Text className="text-base font-semibold text-gray-900 mb-3">香型</Text>
                    <View className="flex flex-wrap gap-2">
                        {options.map(option => {
                            const isSelected = selectedId === option.id
                            return (
                                <View
                                    key={option.id}
                                    className={`px-4 py-2 rounded-lg transition-all duration-200 ${isSelected
                                            ? 'bg-green-50'
                                            : 'bg-gray-50 active:bg-gray-100'
                                        }`}
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        handleOptionSelect(option)
                                    }}
                                >
                                    <Text className={`font-semibold text-sm ${isSelected ? 'text-green-700' : 'text-gray-900'
                                        }`}>
                                        {option.label}
                                    </Text>
                                </View>
                            )
                        })}
                    </View>
                </View>

                {/* 数量选择 */}
                {showQuantity && (
                    <View className="mb-6 px-4" onClick={(e) => e.stopPropagation()}>
                        <View className="flex items-center justify-between mb-3">
                            <Text className="text-base font-semibold text-gray-900">数量</Text>
                            <View className="flex items-center justify-center">
                                <View className="flex items-center bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
                                    <View
                                        className={`w-8 h-8 flex items-center justify-center transition-colors ${quantity > 1
                                                ? 'bg-white text-gray-700 active:bg-gray-100'
                                                : 'bg-gray-100 text-gray-400'
                                            }`}
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            if (quantity > 1) {
                                                decreaseQuantity()
                                            }
                                        }}
                                    >
                                        <Text className="text-base font-bold">−</Text>
                                    </View>
                                    <View className="w-12 h-8 flex items-center justify-center bg-white border-l border-r border-gray-200">
                                        <Text className="text-base font-bold text-gray-900">{quantity}</Text>
                                    </View>
                                    <View
                                        className={`w-8 h-8 flex items-center justify-center transition-colors ${quantity < 50
                                                ? 'bg-white text-gray-700 active:bg-gray-100'
                                                : 'bg-gray-100 text-gray-400'
                                            }`}
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            if (quantity < 50) {
                                                increaseQuantity()
                                            }
                                        }}
                                    >
                                        <Text className="text-base font-bold">+</Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </View>
                )}

                {/* 祝福语输入 */}
                {showBlessing && (
                    <View className="mb-6 px-4" onClick={(e) => e.stopPropagation()}>
                        <View className="flex items-center justify-between mb-3">
                            <Text className="text-base font-semibold text-gray-900">@祝福语</Text>
                            <Text className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">请填写留言</Text>
                        </View>
                        <Input
                            className="w-full text-sm px-4 py-3 border border-gray-200 rounded-lg bg-white focus:border-green-500 transition-colors"
                            placeholder="请输入祝福语（可选）"
                            value={blessing}
                            onInput={(e) => setBlessing(e.detail.value)}
                            maxlength={50}
                            onClick={(e) => e.stopPropagation()}
                        />
                    </View>
                )}

                {/* 操作按钮 */}
                <View className="pb-4 px-4">
                    <Button
                        onClick={handleConfirm}
                        variant="primary"
                        size="lg"
                        className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold text-base py-3 rounded-xl"
                        disabled={!selectedOption && !selectedId}
                    >
                        下一步
                    </Button>
                </View>
            </View>
        </CommonBottomSheet>
    )
}
