import { View, Text, ScrollView } from "@tarojs/components"
import { AppContainer } from "@/components/layout"
import { useEffect, useState } from "react"
import Taro from "@tarojs/taro"
import { Button } from "@/components"
import { UserAddressInfo, RequestMethod } from "@/types"
import { getAddressList, deleteAddress } from "@/actions/api_ll"
import { AddressInfo } from "@/types/index_ll"
import { request } from "@/actions/api"
import { routes } from "@/data/route"

export default function AddressList() {
    const [addressList, setAddressList] = useState<UserAddressInfo[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<Error | null>(null)

    // 将 AddressInfo 转换为 UserAddressInfo
    const transformAddress = (address: AddressInfo): UserAddressInfo => {
        return {
            id: address.id?.toString() || '',
            userId: '',
            receiverName: address.recipient,
            receiverPhone: address.phone,
            province: address.province,
            city: address.city,
            district: address.district,
            detailAddress: address.detailAddress,
            isDefault: address.isDefault === "1",
            isActive: true,
            createdAt: '',
            updatedAt: ''
        }
    }

    // 获取地址列表
    const fetchAddressList = async () => {
        try {
            setLoading(true)
            setError(null)
            const addresses = await getAddressList(true)
            const transformedAddresses = addresses.map(transformAddress)
            setAddressList(transformedAddresses)
        } catch (err) {
            console.error('获取地址列表失败:', err)
            setError(err as Error)
        } finally {
            setLoading(false)
        }
    }

    // 页面加载时获取地址列表
    useEffect(() => {
        fetchAddressList()
    }, [])

    useEffect(() => {
        // 监听地址添加事件
        const handleAddressAdded = () => {
            // 重新获取地址列表
            fetchAddressList()
        }

        // 监听地址编辑事件
        const handleAddressEdited = () => {
            // 重新获取地址列表
            fetchAddressList()
        }

        // 监听地址删除事件
        const handleAddressDeleted = () => {
            // 重新获取地址列表
            fetchAddressList()
        }

        // 添加事件监听
        Taro.eventCenter.on('addressAdded', handleAddressAdded)
        Taro.eventCenter.on('addressEdited', handleAddressEdited)
        Taro.eventCenter.on('addressDeleted', handleAddressDeleted)

        return () => {
            // 清理事件监听
            Taro.eventCenter.off('addressAdded', handleAddressAdded)
            Taro.eventCenter.off('addressEdited', handleAddressEdited)
            Taro.eventCenter.off('addressDeleted', handleAddressDeleted)
        }
    }, [])

    // 选择地址
    const selectAddress = (address: UserAddressInfo) => {
        // 使用事件系统传递选中的地址
        Taro.eventCenter.trigger('addressSelected', address)
        Taro.navigateBack()
    }

    // 编辑地址
    const editAddress = (address: UserAddressInfo) => {
        Taro.navigateTo({
            url: `/packageB/address/editAddress?addressId=${address.id}`
        })
    }

    // 删除地址
    const handleDeleteAddress = async (addressId: string) => {
        try {
            const result = await Taro.showModal({
                title: '确认删除',
                content: '确定要删除这个地址吗？',
            })

            if (result.confirm) {
                await deleteAddress(addressId, true)
                // 删除成功后会触发 addressDeleted 事件，fetchAddressList 会自动调用
                // 如果需要在删除后立即刷新，可以在这里调用 fetchAddressList()
            }
        } catch (error) {
            console.error('删除地址失败:', error)
            // 错误提示已在 deleteAddress 函数内部处理
        }
    }

    // 设置默认地址
    const setDefaultAddress = async (addressId: string) => {
        try {
            const res = await request<UserAddressInfo>({
                url: routes.launched.setDefaultAddress.path.replace(':id', addressId),
                isAuthRequired: true,
                options: {
                    method: routes.launched.setDefaultAddress.method as RequestMethod,
                }
            })

            if (res) {
                Taro.showToast({
                    title: '设置成功',
                    icon: 'success',
                })
                // 重新获取地址列表
                fetchAddressList()
            } else {
                throw new Error('设置失败')
            }
        } catch (error) {
            console.error('设置默认地址失败:', error)
            Taro.showToast({
                title: '设置失败',
                icon: 'none',
            })
        }
    }

    // 添加新地址
    const addAddress = () => {
        Taro.navigateTo({
            url: '/packageB/address/addAddress'
        })
    }

    return (
        <AppContainer
            showNavigation={true}
            showTabBar={false}
            navigationConfig={{
                title: "地址管理",
                showBack: true,
                textColor: '#000'
            }}
        >
            <ScrollView scrollY className="h-full pb-24">
                <View className="px-4 py-4">

                    {/* 地址列表 */}
                    {error ? (
                        <View className="flex flex-col items-center justify-center py-16">
                            <View className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                                <Text className="text-2xl">⚠️</Text>
                            </View>
                            <Text className="text-gray-600 text-lg mb-2">加载失败</Text>
                            <Text className="text-gray-400 text-sm">请检查网络连接后重试</Text>
                            <Button
                                variant="outline"
                                onClick={fetchAddressList}
                                className="mt-4"
                            >
                                <Text>重试</Text>
                            </Button>
                        </View>
                    ) : loading ? (
                        <View className="flex flex-col items-center justify-center py-16">
                            <View className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                                <Text className="text-2xl">⏳</Text>
                            </View>
                            <Text className="text-gray-600 text-lg mb-2">加载中...</Text>
                            <Text className="text-gray-400 text-sm">正在获取您的地址信息</Text>
                        </View>
                    ) : addressList.length > 0 ? (
                        <View className="space-y-3">
                            {addressList.map((address) => (
                                <View
                                    key={address.id}
                                    className="bg-bg-secondary rounded-xl shadow-sm border border-gray-50 overflow-hidden"
                                    onClick={() => selectAddress(address)}
                                >
                                    {/* 地址信息 */}
                                    <View className="p-4">
                                        {/* 收货人信息 */}
                                        <View className="flex items-center justify-between mb-3">
                                            <View className="flex items-center gap-3">
                                                <Text className="text-lg font-semibold text-gray-800">
                                                    {address.receiverName}
                                                </Text>
                                                <Text className="text-gray-600 text-base">
                                                    {address.receiverPhone}
                                                </Text>
                                            </View>

                                            {/* 默认标签 */}
                                            {address.isDefault && (
                                                <View className="px-2 py-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full">
                                                    <Text className="text-white text-xs font-medium">
                                                        默认
                                                    </Text>
                                                </View>
                                            )}
                                        </View>

                                        {/* 详细地址 */}
                                        <View className="mb-3">
                                            <Text className="text-gray-700 text-sm leading-relaxed">
                                                {address.province} {address.city} {address.district} {address.detailAddress}
                                            </Text>
                                        </View>

                                        {/* 操作按钮 */}
                                        <View className="flex items-center justify-between pt-3 border-t border-gray-50">
                                            <View className="flex items-center gap-4">
                                                {/* 编辑按钮 */}
                                                <View
                                                    className="flex items-center gap-1.5 cursor-pointer"
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        editAddress(address)
                                                    }}
                                                >
                                                    <Text className="text-blue-600 text-sm font-medium">编辑</Text>
                                                </View>

                                                {/* 设置默认按钮 - 仅非默认地址显示 */}
                                                {!address.isDefault && (
                                                    <View
                                                        className="flex items-center gap-1.5 cursor-pointer"
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                            setDefaultAddress(address.id as string)
                                                        }}
                                                    >
                                                        <Text className="text-green-600 text-sm font-medium">设为默认</Text>
                                                    </View>
                                                )}

                                                {/* 删除按钮 */}
                                                <View
                                                    className="flex items-center gap-1.5 cursor-pointer"
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        handleDeleteAddress(address.id as string)
                                                    }}
                                                >
                                                    <Text className="text-red-600 text-sm font-medium">删除</Text>
                                                </View>
                                            </View>

                                            {/* 选择指示器 */}
                                            <View className="flex items-center gap-1">
                                                <Text className="text-gray-400 text-xs">点击选择</Text>
                                                <Text className="text-gray-400">›</Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            ))}
                        </View>
                    ) : (
                        <View className="flex flex-col items-center justify-center py-16">
                            <View className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                                <Text className="text-3xl">📍</Text>
                            </View>
                            <Text className="text-gray-600 text-lg mb-2">还没有收货地址</Text>
                            <Text className="text-gray-400 text-sm text-center mb-6">
                                添加您的第一个收货地址，<br />享受便捷的购物体验
                            </Text>
                            <Button
                                variant="primary"
                                size="lg"
                                onClick={addAddress}
                                className="w-48"
                            >
                                <View className="flex items-center gap-2">
                                    <Text className="text-lg">+</Text>
                                    <Text>添加新地址</Text>
                                </View>
                            </Button>
                        </View>
                    )}
                </View>
            </ScrollView>

            {/* 底部添加按钮 - 仅在有地址时显示 */}
            {addressList && addressList.length > 0 && (
                <View className="fixed bottom-0 left-0 right-0 p-4 bg-bg-secondary border-t border-gray-100">
                    <Button
                        variant="primary"
                        size="lg"
                        className="w-full"
                        onClick={addAddress}
                    >
                        <View className="flex items-center justify-center gap-2">
                            <Text className="text-lg">+</Text>
                            <Text>添加新地址</Text>
                        </View>
                    </Button>
                </View>
            )}
        </AppContainer>
    )
} 