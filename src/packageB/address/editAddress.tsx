import { View, Text, Input, Switch, ScrollView, Picker } from "@tarojs/components"
import { AppContainer, TabContain } from "@/components/layout"
import { useEffect, useState } from "react"
import { request } from "@/actions/api"
import { routes } from "@/data/route"
import Taro, { useRouter } from "@tarojs/taro"
import { Button } from "@/components"
import { RequestMethod, UserAddressInfo } from "@/types"
import { areaData } from "@/data/areaData"

export default function EditAddress() {
    const router = useRouter()
    const [formData, setFormData] = useState<UserAddressInfo>({
        id: '',
        userId: '',
        receiverName: '',
        receiverPhone: '',
        province: '',
        city: '',
        district: '',
        detailAddress: '',
        postalCode: '',
        addressTag: '',
        isDefault: false,
        isActive: true,
        createdAt: '',
        updatedAt: '',
    })
    const [selectedAreaIndex, setSelectedAreaIndex] = useState([0, 0, 0])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        // 获取地址ID
        const addressId = router.params?.id || router.params?.addressId
        if (addressId) {
            fetchAddressDetail(addressId)
        } else {
            Taro.showToast({
                title: '地址ID不存在',
                icon: 'none',
            })
            setTimeout(() => {
                Taro.navigateBack()
            }, 1500)
        }
    }, [router.params])

    // 构建多级选择器的数据结构
    const getMultiSelectorData = () => {
        const provinces = areaData.map(item => item.value)
        const cities = areaData[selectedAreaIndex[0]]?.children?.map(item => item.value) || []
        const districts = areaData[selectedAreaIndex[0]]?.children?.[selectedAreaIndex[1]]?.children || []

        return [provinces, cities, districts]
    }

    // 根据地址信息设置选择器索引
    const setAreaIndexByAddress = (province: string, city: string, district: string) => {
        console.log('查找地区索引:', province, city, district)

        const provinceIndex = areaData.findIndex(item => item.value === province)
        console.log('省份索引:', provinceIndex)

        if (provinceIndex !== -1) {
            const cityIndex = areaData[provinceIndex].children?.findIndex(item => item.value === city) || 0
            console.log('城市索引:', cityIndex)

            // 修复district查找逻辑 - district是字符串数组中的元素
            const districtIndex = areaData[provinceIndex].children?.[cityIndex]?.children?.findIndex(item => item === district) || 0
            console.log('区县索引:', districtIndex)

            const newIndex = [provinceIndex, cityIndex, districtIndex]
            console.log('设置选择器索引:', newIndex)
            setSelectedAreaIndex(newIndex)
        }
    }

    // 获取地址详情
    const fetchAddressDetail = async (id: string) => {
        setLoading(true)
        try {
            Taro.showLoading({ title: '加载中...' })

            const res = await request<UserAddressInfo>({
                url: routes.launched.getAddressDetail.path.replace(':id', id),
                isAuthRequired: true,
                options: {
                    method: routes.launched.getAddressDetail.method as RequestMethod,
                }
            })

            if (res) {
                const address = res
                console.log('获取到的地址信息:', address)

                setFormData({
                    id: address.id,
                    userId: address.userId,
                    receiverName: address.receiverName,
                    receiverPhone: address.receiverPhone,
                    province: address.province,
                    city: address.city,
                    district: address.district || '',
                    detailAddress: address.detailAddress,
                    postalCode: address.postalCode || '',
                    addressTag: address.addressTag || '',
                    isDefault: address.isDefault,
                    isActive: address.isActive,
                    createdAt: address.createdAt,
                    updatedAt: address.updatedAt,
                })

                // 设置选择器的索引
                if (address.province && address.city && address.district) {
                    console.log('设置地区索引:', address.province, address.city, address.district)
                    setAreaIndexByAddress(address.province, address.city, address.district)
                }
            } else {
                throw new Error('地址不存在')
            }
        } catch (error) {
            console.error('获取地址详情失败:', error)
            Taro.showToast({
                title: error instanceof Error ? error.message : '获取地址详情失败',
                icon: 'none',
            })
            setTimeout(() => {
                Taro.navigateBack()
            }, 1500)
        } finally {
            setLoading(false)
            Taro.hideLoading()
        }
    }

    // 表单验证
    const validateForm = () => {
        if (!formData.receiverName.trim()) {
            Taro.showToast({
                title: '请输入收货人姓名',
                icon: 'none',
            })
            return false
        }

        if (!formData.receiverPhone.trim()) {
            Taro.showToast({
                title: '请输入手机号码',
                icon: 'none',
            })
            return false
        }

        // 简单的手机号验证
        const phoneRegex = /^1[3-9]\d{9}$/
        if (!phoneRegex.test(formData.receiverPhone)) {
            Taro.showToast({
                title: '请输入正确的手机号码',
                icon: 'none',
            })
            return false
        }

        if (!formData.province) {
            Taro.showToast({
                title: '请选择省份',
                icon: 'none',
            })
            return false
        }

        if (!formData.city) {
            Taro.showToast({
                title: '请选择城市',
                icon: 'none',
            })
            return false
        }

        if (!formData.district) {
            Taro.showToast({
                title: '请选择区县',
                icon: 'none',
            })
            return false
        }

        if (!formData.detailAddress.trim()) {
            Taro.showToast({
                title: '请输入详细地址',
                icon: 'none',
            })
            return false
        }

        return true
    }

    // 提交表单
    const handleSubmit = async () => {
        if (!validateForm() || loading) return

        setLoading(true)
        try {
            Taro.showLoading({ title: '保存中...' })

            // 构建更新数据，只包含需要更新的字段
            const updateData = {
                receiverName: formData.receiverName,
                receiverPhone: formData.receiverPhone,
                province: formData.province,
                city: formData.city,
                district: formData.district,
                detailAddress: formData.detailAddress,
                postalCode: formData.postalCode,
                addressTag: formData.addressTag,
                isDefault: formData.isDefault,
            }

            console.log('提交的更新数据:', updateData)

            const res = await request<UserAddressInfo>({
                url: routes.launched.editAddress.path.replace(':id', formData.id),
                isAuthRequired: true,
                options: {
                    method: routes.launched.editAddress.method as RequestMethod,
                    data: updateData
                }
            })

            if (res) {
                Taro.showToast({
                    title: '编辑成功',
                    icon: 'success',
                })

                // 触发地址编辑事件，传递更新后的地址信息
                Taro.eventCenter.trigger('addressEdited', res)

                setTimeout(() => {
                    Taro.navigateBack()
                }, 1500)
            } else {
                throw new Error('编辑失败')
            }
        } catch (error) {
            console.error('编辑地址失败:', error)
            Taro.showToast({
                title: error instanceof Error ? error.message : '编辑失败',
                icon: 'none',
            })
        } finally {
            setLoading(false)
            Taro.hideLoading()
        }
    }

    // 删除地址
    const handleDelete = async () => {
        // 显示确认删除对话框
        const result = await Taro.showModal({
            title: '确认删除',
            content: '确定要删除这个地址吗？删除后无法恢复。',
            confirmText: '删除',
            confirmColor: '#EF4444',
            cancelText: '取消'
        })

        if (!result.confirm) return

        setLoading(true)
        try {
            Taro.showLoading({ title: '删除中...' })

            const res = await request<boolean>({
                url: routes.launched.deleteAddress.path.replace(':id', formData.id),
                isAuthRequired: true,
                options: {
                    method: routes.launched.deleteAddress.method as RequestMethod,
                }
            })

            if (res) {
                Taro.showToast({
                    title: '删除成功',
                    icon: 'success',
                })

                // 触发地址删除事件
                Taro.eventCenter.trigger('addressDeleted', formData.id)

                setTimeout(() => {
                    Taro.navigateBack()
                }, 1500)
            } else {
                throw new Error('删除失败')
            }
        } catch (error) {
            console.error('删除地址失败:', error)
            Taro.showToast({
                title: error instanceof Error ? error.message : '删除失败',
                icon: 'none',
            })
        } finally {
            setLoading(false)
            Taro.hideLoading()
        }
    }

    // 更新表单数据
    const updateFormData = (key: keyof UserAddressInfo, value: any) => {
        setFormData(prev => ({
            ...prev,
            [key]: value
        }))
    }

    // 多级选择器改变事件
    const handleAreaChange = (e: any) => {
        const value = e.detail.value
        setSelectedAreaIndex(value)

        const province = areaData[value[0]]?.value || ''
        const city = areaData[value[0]]?.children?.[value[1]]?.value || ''
        const district = areaData[value[0]]?.children?.[value[1]]?.children?.[value[2]] || ''

        console.log('选择器改变:', { province, city, district })

        updateFormData('province', province)
        updateFormData('city', city)
        updateFormData('district', district)
    }

    // 多级选择器列改变事件
    const handleAreaColumnChange = (e: any) => {
        const { column, value } = e.detail
        const newIndex = [...selectedAreaIndex]
        newIndex[column] = value

        // 如果改变的是省份或城市，重置后面的选择
        if (column === 0) {
            newIndex[1] = 0
            newIndex[2] = 0
        } else if (column === 1) {
            newIndex[2] = 0
        }

        setSelectedAreaIndex(newIndex)
    }

    // 获取当前选中的地区显示文本
    const getSelectedAreaText = () => {
        if (formData.province && formData.city && formData.district) {
            return `${formData.province} ${formData.city} ${formData.district}`
        }
        return '请选择省市区'
    }

    if (loading && !formData.id) {
        return (
            <AppContainer
                showNavigation={true}
                showTabBar={false}
                navigationConfig={{
                    title: "编辑地址",
                    showBack: true,
                    textColor: '#000'
                }}
                backgroundColor="#f8fafc"
            >
                <View className="flex items-center justify-center h-full">
                    <Text className="text-gray-500">加载中...</Text>
                </View>
            </AppContainer>
        )
    }

    return (
        <AppContainer
            showNavigation={true}
            showTabBar={false}
            navigationConfig={{
                title: "编辑地址",
                showBack: true,
                textColor: '#000'
            }}
            backgroundColor="#f8fafc"
        >
            <ScrollView scrollY className="h-full pb-24">
                <View className="px-4 py-4">

                    {/* 表单区域 */}
                    <View className="bg-white rounded-xl shadow-sm border border-gray-50 overflow-hidden">
                        {/* 收货人信息 */}
                        <View className="p-4 border-b border-gray-50">
                            <View className="space-y-3">
                                <View>
                                    <Text className="text-sm font-medium text-gray-700 mb-2 block">
                                        收货人 <Text className="text-red-500">*</Text>
                                    </Text>
                                    <Input
                                        value={formData.receiverName}
                                        placeholder="请输入收货人姓名"
                                        className="w-full px-3 py-2.5 bg-gray-50 rounded-lg text-gray-800 text-base border-0"
                                        style={{ fontFamily: "'sc-font', sans-serif" }}
                                        onInput={(e) => updateFormData('receiverName', e.detail.value)}
                                        maxlength={20}
                                    />
                                </View>

                                <View>
                                    <Text className="text-sm font-medium text-gray-700 mb-2 block">
                                        手机号码 <Text className="text-red-500">*</Text>
                                    </Text>
                                    <Input
                                        value={formData.receiverPhone}
                                        placeholder="请输入手机号码"
                                        type="number"
                                        maxlength={11}
                                        className="w-full px-3 py-2.5 bg-gray-50 rounded-lg text-gray-800 text-base border-0"
                                        style={{ fontFamily: "'sc-font', sans-serif" }}
                                        onInput={(e) => updateFormData('receiverPhone', e.detail.value)}
                                    />
                                </View>
                            </View>
                        </View>

                        {/* 地址信息 */}
                        <View className="p-4 border-b border-gray-50">
                            <View className="space-y-3">
                                <View>
                                    <Text className="text-sm font-medium text-gray-700 mb-2 block">
                                        所在地区 <Text className="text-red-500">*</Text>
                                    </Text>
                                    <Picker
                                        mode="multiSelector"
                                        range={getMultiSelectorData()}
                                        value={selectedAreaIndex}
                                        onChange={handleAreaChange}
                                        onColumnChange={handleAreaColumnChange}
                                    >
                                        <View className="w-full px-3 py-2.5 bg-gray-50 rounded-lg flex items-center justify-between">
                                            <Text className={`text-base ${formData.province ? 'text-gray-800' : 'text-gray-400'}`}>
                                                {getSelectedAreaText()}
                                            </Text>
                                            <Text className="text-gray-400">›</Text>
                                        </View>
                                    </Picker>
                                </View>

                                <View>
                                    <Text className="text-sm font-medium text-gray-700 mb-2 block">
                                        详细地址 <Text className="text-red-500">*</Text>
                                    </Text>
                                    <Input
                                        value={formData.detailAddress}
                                        placeholder="请输入详细地址，如街道、门牌号等"
                                        className="w-full px-3 py-2.5 bg-gray-50 rounded-lg text-gray-800 text-base border-0"
                                        style={{ fontFamily: "'sc-font', sans-serif" }}
                                        onInput={(e) => updateFormData('detailAddress', e.detail.value)}
                                        maxlength={100}
                                    />
                                </View>
                            </View>
                        </View>

                        {/* 默认地址设置 */}
                        <View className="p-4">
                            <View className="flex items-center justify-between">
                                <View className="flex items-center gap-2">
                                    <Text className="text-sm font-medium text-gray-700">设为默认地址</Text>
                                </View>
                                <Switch
                                    checked={formData.isDefault}
                                    onChange={(e) => updateFormData('isDefault', e.detail.value)}
                                    color="#3B82F6"
                                />
                            </View>
                        </View>
                    </View>

                    {/* 提示信息 */}
                    <View className="mt-3 p-3 bg-blue-50 rounded-lg">
                        <View className="flex items-start gap-2">
                            <Text className="text-blue-500 text-sm">💡</Text>
                            <Text className="text-blue-700 text-xs leading-relaxed">
                                请确保收货人姓名与身份证一致，手机号码准确无误
                            </Text>
                        </View>
                    </View>

                    {/* 删除提示 */}
                    <View className="mt-3 p-3 bg-red-50 rounded-lg">
                        <View className="flex items-start gap-2">
                            <Text className="text-red-500 text-sm">⚠️</Text>
                            <Text className="text-red-700 text-xs leading-relaxed">
                                删除地址后将无法恢复，请谨慎操作
                            </Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* 底部按钮区域 */}
            <View className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100">
                <TabContain>
                    <View className="flex gap-3">
                        {/* 删除按钮 */}
                        <Button
                            variant="secondary"
                            size="lg"
                            className="flex-1 bg-red-500 hover:bg-red-600 text-white"
                            onClick={handleDelete}
                            disabled={loading}
                        >
                            删除地址
                        </Button>

                        {/* 保存按钮 */}
                        <Button
                            variant="primary"
                            size="lg"
                            className="flex-1"
                            onClick={handleSubmit}
                            disabled={loading}
                        >
                            {loading ? '保存中...' : '保存地址'}
                        </Button>
                    </View>
                </TabContain>
            </View>
        </AppContainer>
    )
} 