import { View, Text } from "@tarojs/components"
import { UserAddressInfo } from "@/types"

interface AddressSelectorProps {
    selectedAddress: UserAddressInfo | null
    onSelect: () => void
    onManage?: () => void
    onAdd?: () => void
    variant?: 'default' | 'compact'
}

export default function AddressSelector({ selectedAddress, onSelect, onManage, onAdd, variant = 'default' }: AddressSelectorProps) {
    const isCompact = variant === 'compact'
    if (isCompact) {
        return (
            <View className="w-full">
                <View
                    className="rounded-2xl p-4 bg-white border border-gray-200 active:bg-gray-50"
                    onClick={selectedAddress ? onSelect : (onAdd || onSelect)}
                >
                    {selectedAddress ? (
                        <View className="flex items-start justify-between">
                            <View className="flex-1">
                                <View className="flex items-center gap-2 mb-1">
                                    <Text className="font-semibold text-gray-900 text-base">{selectedAddress.receiverName}</Text>
                                    <Text className="text-gray-700 text-sm">{selectedAddress.receiverPhone}</Text>
                                    {selectedAddress.isDefault && (
                                        <View className="px-2 py-0.5 bg-red-50 rounded-full border border-red-200">
                                            <Text className="text-xs text-red-600">默认</Text>
                                        </View>
                                    )}
                                </View>
                                <Text className="text-gray-600 text-sm leading-relaxed">
                                    {selectedAddress.province} {selectedAddress.city} {selectedAddress.district} {selectedAddress.detailAddress}
                                </Text>
                            </View>
                            <Text className="text-gray-400 text-xl">›</Text>
                        </View>
                    ) : (
                        <View className="flex items-center justify-between">
                            <View>
                                <Text className="block text-gray-400 text-sm">暂未获取到收货地址</Text>
                                <Text className="block text-gray-900 font-semibold mt-1">请新建收货地址</Text>
                            </View>
                            <Text className="text-gray-400 text-xl">›</Text>
                        </View>
                    )}
                </View>
            </View>
        )
    }

    return (
        <View className="w-full">
            <View className="flex items-center justify-between mb-3">
                <Text className="text-base font-semibold text-gray-900">收货地址</Text>
                {onManage && (
                    <Text 
                        className="text-red-500 text-sm font-medium active:opacity-70"
                        onClick={onManage}
                    >
                        管理地址
                    </Text>
                )}
            </View>
            
            {selectedAddress ? (
                <View 
                    className="relative border-2 border-gray-200 rounded-xl p-4 bg-white hover:border-red-300 active:bg-gray-50 transition-all duration-200"
                    onClick={onSelect}
                >
                    {/* 选中状态指示 */}
                    <View className="absolute top-3 right-3 w-5 h-5 border-2 border-gray-300 rounded-full flex items-center justify-center">
                        <View className="w-2.5 h-2.5 bg-red-500 rounded-full"></View>
                    </View>
                    
                    <View className="flex flex-col gap-2 pr-8">
                        {/* 收件人信息 */}
                        <View className="flex items-center gap-3">
                            <View className="flex items-center gap-2">
                                <Text className="font-semibold text-gray-900 text-base">{selectedAddress.receiverName}</Text>
                                <Text className="text-gray-600 text-sm">{selectedAddress.receiverPhone}</Text>
                            </View>
                            {selectedAddress.isDefault && (
                                <View className="px-2 py-1 bg-red-50 rounded-full border border-red-200">
                                    <Text className="text-xs text-red-600 font-medium">默认</Text>
                                </View>
                            )}
                        </View>
                        
                        {/* 地址信息 */}
                        <View className="flex items-start gap-2">
                            <View className="w-1 h-1 bg-gray-400 rounded-full mt-2 flex-shrink-0"></View>
                            <Text className="text-gray-600 text-sm leading-relaxed flex-1">
                                {selectedAddress.province} {selectedAddress.city} {selectedAddress.district} {selectedAddress.detailAddress}
                            </Text>
                        </View>
                        
                        {/* 操作提示 */}
                        <View className="flex items-center gap-2 mt-2 pt-2 border-t border-gray-100">
                            <View className="w-1 h-1 bg-red-400 rounded-full"></View>
                            <Text className="text-red-500 text-xs font-medium">点击更换地址</Text>
                        </View>
                    </View>
                </View>
            ) : (
                <View className="w-full">
                    {onAdd && (
                        <View 
                            className="border-2 border-dashed border-gray-300 rounded-xl p-4 bg-gray-50 hover:bg-gray-100 active:bg-gray-200 transition-all duration-200"
                            onClick={onAdd}
                        >
                            <View className="flex flex-col items-center gap-2">
                                {/* 添加图标 */}
                                <View className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                                    <Text className="text-red-500 text-xl font-bold">+</Text>
                                </View>
                                
                                <View className="flex flex-col items-center gap-1">
                                    <Text className="text-red-600 font-semibold text-base">添加收货地址</Text>
                                    <Text className="text-gray-500 text-xs text-center">点击添加新的收货地址</Text>
                                </View>
                            </View>
                        </View>
                    )}
                </View>
            )}
        </View>
    )
}