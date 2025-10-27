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
            height="75vh"
            visible={visible}
            onClose={() => {
                console.log('AddressSelectModal: onClose called')
                onClose()
            }}
            maskClosable={true}
        >
            {/* 标题 */}
            <View className="text-start mb-6">
                <Text className="text-xl font-bold text-gray-900">选择收货地址</Text>
            </View>

            {/* 地址列表 */}
            <View className="mb-4">
                {addresses.length > 0 ? (
                    <View className="space-y-3">
                        {addresses.map(address => {
                            const isSelected = selectedAddressId === address.id
                            return (
                                <View
                                    key={address.id}
                                    className={`p-4 rounded-xl border-2 border-solid transition-all duration-200 ${
                                        isSelected
                                            ? 'bg-gray-100 border-gray-900' 
                                            : 'bg-white border-gray-200 hover:border-gray-300'
                                    }`}
                                    onClick={() => {
                                        console.log('AddressSelectModal: 地址项被点击', { addressId: address.id, isSelected })
                                        onSelect(address)
                                    }}
                                >
                                    <View className="flex items-start justify-between">
                                        {/* 左侧选择指示器和地址信息 */}
                                        <View className="flex items-start gap-3 flex-1">
                                            {/* 选择指示器 */}
                                            <View className={`w-5 h-5 rounded-full border-2 border-solid flex items-center justify-center mt-0.5 transition-all ${
                                                isSelected
                                                    ? 'border-gray-900 bg-gray-900' 
                                                    : 'border-gray-300'
                                            }`}>
                                                {isSelected && (
                                                    <Text className="text-white text-xs font-bold">✓</Text>
                                                )}
                                            </View>

                                            {/* 地址信息 */}
                                            <View className="flex-1">
                                                <Text className="text-sm font-semibold mb-2 text-gray-900">
                                                    {address.province} {address.city} {address.district} {address.detailAddress}
                                                </Text>
                                                <View className="flex items-center gap-2 flex-wrap">
                                                    <Text className="text-xs text-gray-600">
                                                        {address.receiverName} {address.receiverPhone}
                                                    </Text>
                                                    {address.isDefault && (
                                                        <View className="px-2 py-0.5 border border-solid rounded-full bg-gray-900">
                                                            <Text className="text-xs font-medium text-white">默认</Text>
                                                        </View>
                                                    )}
                                                </View>
                                            </View>
                                        </View>

                                        {/* 编辑按钮 */}
                                        <View
                                            className={`w-8 h-8 flex items-center justify-center rounded-full transition-all ${
                                                isSelected 
                                                    ? 'bg-gray-200 hover:bg-gray-300' 
                                                    : 'bg-gray-100 hover:bg-gray-200'
                                            }`}
                                            onClick={(e) => {
                                                e.stopPropagation()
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
                    <View className="text-center py-8">
                        <Text className="text-sm text-gray-400">暂无收货地址</Text>
                    </View>
                )}
            </View>

            {/* 新增地址按钮 */}
            <View className="pt-2 pb-4 border-t border-solid border-gray-100">
                <Button
                    onClick={() => {
                        console.log('AddressSelectModal: 新增地址按钮被点击')
                        onAddAddress()
                    }}
                    variant="primary"
                    fullWidth
                >
                    + 新增收货地址
                </Button>
            </View>
        </CommonBottomSheet>
    )
}
