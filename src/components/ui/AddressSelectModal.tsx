import { View, Text, Image } from '@tarojs/components'
import { CommonBottomSheet } from './BottomSheet'
import { Button } from './Button'
import { UserAddressInfo } from '@/types'
import { edit } from '@/assets'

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

    // 调试：组件渲染
    console.log('AddressSelectModal render:', { visible, addressesCount: addresses.length, selectedAddressId })

    return (
        <CommonBottomSheet
            visible={visible}
            onClose={() => {
                console.log('AddressSelectModal: onClose called')
                onClose()
            }}
            maskClosable={true}
        >

            {/* 关闭按钮 */}
            <View className="flex justify-end mb-4 px-4">
                <View
                    className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 active:bg-gray-200"
                    onClick={() => {
                        console.log('AddressSelectModal: 关闭按钮被点击')
                        onClose()
                    }}
                >
                    <Text className="text-gray-600 text-sm">×</Text>
                </View>
            </View>
            {/* 标题 */}
            <View className="text-start text-lg font-bold mb-4">
                <Text>选择收货地址</Text>
            </View>

            {/* 地址列表 */}
            <View className="mb-4 px-4">
                {addresses.length > 0 ? (
                    <View className="space-y-2">
                        {addresses.map(address => {
                            const isSelected = selectedAddressId === address.id
                            return (
                                <View
                                    key={address.id}
                                    className={`p-3 rounded-lg transition-all duration-200 ${isSelected
                                            ? 'bg-green-50'
                                            : 'bg-white'
                                        }`}
                                    onClick={() => {
                                        console.log('AddressSelectModal: 地址项被点击', { addressId: address.id, isSelected })
                                        onSelect(address)
                                    }}
                                >
                                    <View className="flex items-center justify-between">
                                        {/* 左侧选择指示器和地址信息 */}
                                        <View className="flex items-center gap-2 flex-1">
                                            {/* 选择指示器 */}
                                            <View className={`w-4 h-4 rounded-full border-2 flex items-center justify-center mt-0.5 ${isSelected
                                                    ? 'border-green-500 bg-green-500'
                                                    : 'border-gray-300'
                                                }`}>
                                                {isSelected && (
                                                    <Text className="text-white text-xs">✓</Text>
                                                )}
                                            </View>

                                            {/* 地址信息 */}
                                            <View className="flex-1">
                                                <Text className="text-sm font-medium text-gray-900 mb-1">
                                                    {address.province} {address.city} {address.district} {address.detailAddress}
                                                </Text>
                                                <View className="flex items-center gap-2">
                                                    {address.isDefault && (
                                                        <View className="px-1.5 py-0.5 bg-green-100 rounded-full">
                                                            <Text className="text-xs text-green-600">默认</Text>
                                                        </View>
                                                    )}
                                                    <Text className="text-xs text-gray-600">
                                                        {address.receiverName} {address.receiverPhone}
                                                    </Text>
                                                </View>
                                            </View>
                                        </View>

                                        {/* 编辑按钮 */}
                                        <View
                                            className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 active:bg-gray-200"
                                            onClick={() => {
                                                console.log('AddressSelectModal: 编辑按钮被点击', { addressId: address.id })
                                                onEditAddress(address)
                                            }}
                                        >
                                            <Image src={edit} className="w-4 h-4" />
                                        </View>
                                    </View>
                                </View>
                            )
                        })}
                    </View>
                ) : (
                    <View className="text-center py-6">
                        <Text className="text-sm text-gray-500">暂无收货地址</Text>
                    </View>
                )}
            </View>

            {/* 新增地址按钮 */}
            <View className="pb-3 px-4">
                <Button
                    onClick={() => {
                        console.log('AddressSelectModal: 新增地址按钮被点击')
                        onAddAddress()
                    }}
                    variant="primary"
                    size="lg"
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold text-sm py-2.5 rounded-lg"
                >
                    新增地址
                </Button>
            </View>
        </CommonBottomSheet>
    )
}
