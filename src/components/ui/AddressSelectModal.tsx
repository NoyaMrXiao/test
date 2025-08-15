import { View, Text, Image } from '@tarojs/components'
import { useState } from 'react'
import { CommonBottomSheet } from './BottomSheet'
import { Button } from './Button'
import { UserAddressInfo } from '@/types'

interface AddressSelectModalProps {
    visible: boolean
    addresses: UserAddressInfo[]
    selectedAddressId?: string
    onSelect: (address: UserAddressInfo) => void
    onClose: () => void
    onAddAddress: () => void
    onEditAddress: (address: UserAddressInfo) => void
    onGetWechatAddress: () => void
}

export function AddressSelectModal({
    visible,
    addresses,
    selectedAddressId,
    onSelect,
    onClose,
    onAddAddress,
    onEditAddress,
    onGetWechatAddress
}: AddressSelectModalProps) {

    return (
        <CommonBottomSheet
            visible={visible}
            onClose={onClose}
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
                    <Text className="text-xl font-bold text-gray-900">选择收货地址</Text>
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

                {/* 获取微信收货地址 */}
                <View className="mb-4 px-4">
                    <View
                        className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl active:bg-gray-50"
                        onClick={(e) => {
                            e.stopPropagation()
                            onGetWechatAddress()
                        }}
                    >
                        <View className="flex items-center gap-3">
                            <View className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                                <Text className="text-white text-sm">微</Text>
                            </View>
                            <Text className="text-base font-medium text-gray-900">获取微信收货地址</Text>
                        </View>
                        <Text className="text-gray-400 text-xl">›</Text>
                    </View>
                </View>

                {/* 地址列表 */}
                <View className="mb-6 px-4">
                    {addresses.length > 0 ? (
                        <View className="space-y-3">
                            {addresses.map(address => {
                                const isSelected = selectedAddressId === address.id
                                return (
                                    <View
                                        key={address.id}
                                        className={`p-4 border rounded-xl transition-all duration-200 ${
                                            isSelected 
                                                ? 'border-green-500 bg-green-50' 
                                                : 'border-gray-200 bg-white'
                                        }`}
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            onSelect(address)
                                        }}
                                    >
                                        <View className="flex items-start justify-between">
                                            {/* 左侧选择指示器和地址信息 */}
                                            <View className="flex items-start gap-3 flex-1">
                                                {/* 选择指示器 */}
                                                <View className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-1 ${
                                                    isSelected 
                                                        ? 'border-green-500 bg-green-500' 
                                                        : 'border-gray-300'
                                                }`}>
                                                    {isSelected && (
                                                        <Text className="text-white text-xs">✓</Text>
                                                    )}
                                                </View>

                                                {/* 地址信息 */}
                                                <View className="flex-1">
                                                    <Text className="text-base font-medium text-gray-900 mb-1">
                                                        {address.province} {address.city} {address.district} {address.detailAddress}
                                                    </Text>
                                                    <View className="flex items-center gap-2">
                                                        {address.isDefault && (
                                                            <View className="px-2 py-0.5 bg-green-100 rounded-full">
                                                                <Text className="text-xs text-green-600">默认</Text>
                                                            </View>
                                                        )}
                                                        <Text className="text-sm text-gray-600">
                                                            {address.receiverName} {address.receiverPhone}
                                                        </Text>
                                                    </View>
                                                </View>
                                            </View>

                                            {/* 编辑按钮 */}
                                            <View
                                                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 active:bg-gray-200"
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    onEditAddress(address)
                                                }}
                                            >
                                                <Text className="text-gray-600 text-sm">✏</Text>
                                            </View>
                                        </View>
                                    </View>
                                )
                            })}
                        </View>
                    ) : (
                        <View className="text-center py-8">
                            <Text className="text-gray-500">暂无收货地址</Text>
                        </View>
                    )}
                </View>

                {/* 新增地址按钮 */}
                <View className="pb-4 px-4">
                    <Button
                        onClick={(e) => {
                            e.stopPropagation()
                            onAddAddress()
                        }}
                        variant="primary"
                        size="lg"
                        className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold text-base py-3 rounded-xl"
                    >
                        新增地址
                    </Button>
                </View>
            </View>
        </CommonBottomSheet>
    )
}
