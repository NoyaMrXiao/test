import { View, Text, Input, Switch, ScrollView, Picker } from "@tarojs/components"
import { AppContainer } from "@/components/layout"
import { useState, useEffect } from "react"
import { request } from "@/actions/api"
import { routes } from "@/data/route"
import Taro, { useRouter } from "@tarojs/taro"
import {
    Button
} from "@/components"
import { areaData } from "@/data/areaData"
import { RequestMethod, UserAddressInfo } from "@/types"
import { TabContain } from "@/components/layout"

export default function AddAddress() {
    const router = useRouter()
    const [formData, setFormData] = useState<Partial<UserAddressInfo>>({
        receiverName: '',
        receiverPhone: '',
        province: '',
        city: '',
        detailAddress: '',
        isDefault: false,
    })
    const [selectedAreaIndex, setSelectedAreaIndex] = useState([0, 0, 0])
    const [isFromConfirmOrder, setIsFromConfirmOrder] = useState(false)

    // 检查页面来源
    useEffect(() => {
        const from = router.params?.from
        if (from === 'confirmOrder') {
            setIsFromConfirmOrder(true)
        }
    }, [router.params])

    // 构建多级选择器的数据结构
    const getMultiSelectorData = () => {
        const provinces = areaData.map(item => item.value)
        const cities = areaData[selectedAreaIndex[0]]?.children?.map(item => item.value) || []
        const districts = areaData[selectedAreaIndex[0]]?.children?.[selectedAreaIndex[1]]?.children || []

        return [provinces, cities, districts]
    }

    // 表单验证
    const validateForm = () => {
        if (!formData.receiverName?.trim()) {
            Taro.showToast({
                title: '请输入收货人姓名',
                icon: 'none',
            })
            return false
        }

        if (!formData.receiverPhone?.trim()) {
            Taro.showToast({
                title: '请输入手机号码',
                icon: 'none',
            })
            return false
        }

        // 简单的手机号验证
        const phoneRegex = /^1[3-9]\d{9}$/
        if (!phoneRegex.test(formData.receiverPhone || '')) {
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

        if (!formData.detailAddress?.trim()) {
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
        if (!validateForm()) return

        try {
            const res = await request<UserAddressInfo>({
                url: routes.launched.addAddress.path,
                isAuthRequired: true,
                options: {
                    method: routes.launched.addAddress.method as RequestMethod,
                    data: formData
                }
            })

            if (res) {
                Taro.showToast({
                    title: '添加成功',
                    icon: 'success',
                })

                // 触发地址添加事件
                Taro.eventCenter.trigger('addressAdded', res)

                // 如果是从确认订单页面来的，自动选择新地址并返回
                if (isFromConfirmOrder) {
                    // 延迟一下，确保事件被触发
                    setTimeout(() => {
                        Taro.navigateBack()
                    }, 500)
                } else {
                    Taro.navigateBack()
                }
            } else {
                throw new Error('添加失败')
            }
        } catch (error) {
            console.error('添加地址失败:', error)
            Taro.showToast({
                title: '添加失败',
                icon: 'none',
            })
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


    return (
        <AppContainer
            showNavigation={true}
            showTabBar={false}
            navigationConfig={{
                title: "添加地址",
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
                                <View className="flex items-center justify-between">
                                    <Text className="text-sm font-medium text-gray-700">
                                        收货人 <Text className="text-red-500">*</Text>
                                    </Text>
                                    <Input
                                        value={formData.receiverName || ''}
                                        placeholder="请输入收货人姓名"
                                        className="w-2/3 ml-3 px-3 py-2.5 bg-gray-50 rounded-lg text-gray-800 text-sm border-0 text-right"
                                        style={{ fontFamily: "'sc-font', sans-serif" }}
                                        onInput={(e) => updateFormData('receiverName', e.detail.value)}
                                        maxlength={20}
                                    />
                                </View>

                                <View className="flex items-center justify-between">
                                    <Text className="text-sm font-medium text-gray-700">
                                        手机号码 <Text className="text-red-500">*</Text>
                                    </Text>
                                    <Input
                                        value={formData.receiverPhone || ''}
                                        placeholder="请输入手机号码"
                                        type="number"
                                        maxlength={11}
                                        className="w-2/3 ml-3 px-3 py-2.5 bg-gray-50 rounded-lg text-gray-800 text-sm border-0 text-right"
                                        style={{ fontFamily: "'sc-font', sans-serif" }}
                                        onInput={(e) => updateFormData('receiverPhone', e.detail.value)}
                                    />
                                </View>
                            </View>
                        </View>

                        {/* 地址信息 */}
                        <View className="p-4 border-b border-gray-50">
                            <View className="space-y-3">
                                <View className="flex items-center justify-between">
                                    <Text className="text-sm font-medium text-gray-700">
                                        所在地区 <Text className="text-red-500">*</Text>
                                    </Text>
                                    <Picker
                                        mode="multiSelector"
                                        range={getMultiSelectorData()}
                                        value={selectedAreaIndex}
                                        onChange={handleAreaChange}
                                        onColumnChange={handleAreaColumnChange}
                                        className="w-2/3 ml-3 px-3 py-2.5 bg-gray-50 rounded-lg flex items-center justify-end"
                                    >
                                        <Text className={`text-sm flex-1 text-right ${formData.province ? 'text-gray-800' : 'text-gray-400'}`}>
                                            {getSelectedAreaText()}
                                        </Text>
                                        <Text className="text-gray-400 text-lg ml-2">›</Text>
                                    </Picker>
                                </View>

                                <View className="flex items-center justify-between">
                                    <Text className="text-sm flex-shrink-0 font-medium text-gray-700">
                                        详细地址 <Text className="text-red-500">*</Text>
                                    </Text>
                                    <Input
                                        value={formData.detailAddress || ''}
                                        placeholder="请输入详细地址"
                                        className="w-2/3 ml-3 px-3 py-2.5 bg-gray-50 rounded-lg text-gray-800 text-sm border-0 text-right"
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
                </View>
            </ScrollView>

            {/* 底部保存按钮 */}
            <View className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100">
            <TabContain>
                <Button
                    variant="primary"
                    size="lg"
                    onClick={handleSubmit}
                >
                    保存地址
                </Button>
            </TabContain>
            </View>
        </AppContainer>
    )
} 