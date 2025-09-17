import { View, Text, Input, Switch, ScrollView, Picker, Textarea, Image } from "@tarojs/components"
import { AppContainer } from "@/components/layout"
import { useState, useEffect } from "react"
import { request } from "@/actions/api"
import { routes } from "@/data/route"
import Taro, { useRouter } from "@tarojs/taro"
import {
    Button
} from "@/components"
import { areaData } from "@/data/areaData"
import { MAP_CONFIG } from "@/data/config"
import { RequestMethod, UserAddressInfo } from "@/types"
import { TabContain } from "@/components/layout"
import { AddressPickerModal } from "@/components/business/AddressPickerModal"
import { map } from "@/assets"
export default function AddAddress() {
    const router = useRouter()
    const [formData, setFormData] = useState<Partial<UserAddressInfo>>({
        receiverName: '',
        receiverPhone: '',
        province: '',
        city: '',
        district: '',
        detailAddress: '',
        isDefault: false,
    })
    const [selectedAreaIndex, setSelectedAreaIndex] = useState([0, 0, 0])
    const [isFromConfirmOrder, setIsFromConfirmOrder] = useState(false)
    
    // 地址选择弹窗相关状态
    const [showAddressPicker, setShowAddressPicker] = useState(false)
    const [addressOptions, setAddressOptions] = useState<Array<{
        name: string
        address: string
        distance?: string
        type?: string
        addressComponent?: any
    }>>([])

    // 检查页面来源
    useEffect(() => {
        const from = router.params?.from
        if (from === 'confirmOrder') {
            setIsFromConfirmOrder(true)
        }
    }, [router.params])

    useEffect(() => {
        // 页面加载时检查定位授权状态
        checkLocationAuth()
    }, [])

    // 检查定位授权状态
    const checkLocationAuth = async () => {
        try {
            const authResult = await Taro.getSetting()
            if (authResult.authSetting['scope.userLocation'] === true) {
                // 用户已经授权，自动获取定位
                getCurrentLocation()
            } else if (authResult.authSetting['scope.userLocation'] === false) {
                // 用户已经拒绝授权，不自动定位
                console.log('用户已拒绝定位授权，不自动定位')
            } else {
                // 用户还未选择，不自动定位，等用户点击定位按钮时再请求授权
                console.log('用户未选择定位授权，不自动定位')
            }
        } catch (error) {
            console.error('检查定位授权失败:', error)
        }
    }

    // 获取当前定位
    const getCurrentLocation = async () => {
        try {
            // 显示加载提示
            Taro.showLoading({
                title: '正在获取定位...',
                mask: true
            })

            // 获取当前位置
            const locationResult = await Taro.getLocation({
                type: 'gcj02', // 返回可以用于微信地图的坐标
                isHighAccuracy: true,
                highAccuracyExpireTime: 4000
            })

            console.log('定位结果:', locationResult)

            // 逆地理编码获取详细地址
            await reverseGeocode(locationResult.latitude, locationResult.longitude)

        } catch (error) {
            console.error('获取定位失败:', error)
            Taro.hideLoading()
            
            // 显示错误提示
            Taro.showToast({
                title: '获取定位失败，请手动选择地址',
                icon: 'none',
                duration: 3000
            })
        }
    }

    // 请求定位授权并获取定位
    const requestLocationAuth = async () => {
        try {
            // 请求授权
            const auth = await Taro.authorize({
                scope: 'scope.userLocation'
            })
            if (!auth) {
                throw new Error('用户拒绝授权定位')
            }
            
            // 授权成功，获取定位
            await getCurrentLocation()
        } catch (error) {
            console.error('请求定位授权失败:', error)
            Taro.showToast({
                title: '需要定位权限才能获取位置',
                icon: 'none',
                duration: 3000
            })
        }
    }
   
    // 逆地理编码 - 将经纬度转换为地址
    const reverseGeocode = async (latitude: number, longitude: number) => {
        try {
            // 优先使用高德地图API（已配置API密钥）
            await reverseGeocodeWithAmap(latitude, longitude)
        } catch (error) {
            console.error('高德地图逆地理编码失败:', error)
            
            // 尝试使用腾讯地图作为备用
            try {
                await reverseGeocodeWithTencent(latitude, longitude)
            } catch (tencentError) {
                console.error('腾讯地图逆地理编码也失败:', tencentError)
                Taro.hideLoading()
                
                // 如果所有逆地理编码都失败，至少显示经纬度信息
                setFormData(prev => ({
                    ...prev,
                    detailAddress: `经度: ${longitude}, 纬度: ${latitude}`
                }))
                
                Taro.showToast({
                    title: '获取地址详情失败，请手动输入',
                    icon: 'none',
                    duration: 3000
                })
            }
        }
    }

    // 使用高德地图进行逆地理编码（主要方案）
    const reverseGeocodeWithAmap = async (latitude: number, longitude: number) => {
        try {
            const response = await Taro.request({
                url: MAP_CONFIG.AMAP.REVERSE_GEOCODE_URL,
                method: 'GET',
                data: {
                    location: `${longitude},${latitude}`, // 高德地图使用经度,纬度格式
                    key: MAP_CONFIG.AMAP.API_KEY,
                    extensions: 'all'
                }
            })

            if (response.statusCode === 200 && response.data.status === '1') {
                const result = response.data.regeocode
                const addressComponent = result.addressComponent
                
                console.log('高德地图逆地理编码结果:', result)


                // 构建地址选项列表
                const options: Array<{
                    name: string
                    address: string
                    distance?: string
                    type?: string
                    addressComponent?: any
                }> = []

                // 添加主要地址
                if (result.formatted_address) {
                    options.push({
                        name: '当前位置',
                        address: result.formatted_address,
                        type: 'current',
                        addressComponent: addressComponent
                    })
                }

                // 添加POI地址（兴趣点）
                if (result.pois && result.pois.length > 0) {
                    result.pois.forEach((poi: any) => {
                        options.push({
                            name: poi.name || '附近位置',
                            address: poi.address || poi.name,
                            distance: poi.distance ? `${Math.round(poi.distance)}米` : undefined,
                            type: 'poi',
                            addressComponent: addressComponent // POI也使用相同的地址组件
                        })
                    })
                }

                // 添加周边地址
                if (result.aois && result.aois.length > 0) {
                    result.aois.forEach((aoi: any) => {
                        options.push({
                            name: aoi.name || '周边位置',
                            address: aoi.address || aoi.name,
                            distance: aoi.distance ? `${Math.round(aoi.distance)}米` : undefined,
                            type: 'aoi',
                            addressComponent: addressComponent // AOI也使用相同的地址组件
                        })
                    })
                }

                // 如果没有找到任何地址，至少添加一个基于坐标的地址
                if (options.length === 0) {
                    options.push({
                        name: '当前位置',
                        address: `${addressComponent.province || ''}${addressComponent.city || ''}${addressComponent.district || ''}`,
                        type: 'current',
                        addressComponent: addressComponent
                    })
                }

                // 直接自动填充所在地区
                console.log('自动填充地区信息:', {
                    province: addressComponent.province,
                    city: addressComponent.city,
                    district: addressComponent.district
                })
                
                setFormData(prev => ({
                    ...prev,
                    province: Array.isArray(addressComponent.province) ? addressComponent.province[0] || '' : addressComponent.province || '',
                    city: Array.isArray(addressComponent.city) ? addressComponent.city[0] || '' : addressComponent.city || '',
                    district: Array.isArray(addressComponent.district) ? addressComponent.district[0] || '' : addressComponent.district || ''
                }))

                // 更新地区选择器索引
                const provinceStr = Array.isArray(addressComponent.province) ? addressComponent.province[0] || '' : addressComponent.province || ''
                const cityStr = Array.isArray(addressComponent.city) ? addressComponent.city[0] || '' : addressComponent.city || ''
                const districtStr = Array.isArray(addressComponent.district) ? addressComponent.district[0] || '' : addressComponent.district || ''
                updateAreaIndexFromAddress(provinceStr, cityStr, districtStr)

                // 更新地址选项
                setAddressOptions(options)

                Taro.hideLoading()
                
                // 自动填充第一个地址作为默认选择
                if (options.length > 0) {
                    setFormData(prev => ({
                        ...prev,
                        detailAddress: options[0].address
                    }))
                }

            } else {
                throw new Error('高德地图逆地理编码失败')
            }
        } catch (error) {
            console.error('高德地图逆地理编码失败:', error)
            throw error // 重新抛出错误，让上层处理
        }
    }

    // 使用腾讯地图进行逆地理编码（备用方案）
    const reverseGeocodeWithTencent = async (latitude: number, longitude: number) => {
        try {
            const response = await Taro.request({
                url: MAP_CONFIG.TENCENT_MAP.REVERSE_GEOCODE_URL,
                method: 'GET',
                data: {
                    location: `${latitude},${longitude}`,
                    key: MAP_CONFIG.TENCENT_MAP.API_KEY,
                    get_poi: 1
                }
            })

            if (response.statusCode === 200 && response.data.status === 0) {
                const result = response.data.result
                const addressComponent = result.address_component
                
                console.log('腾讯地图逆地理编码结果:', result)

                // 构建地址选项
                const options = [{
                    name: '当前位置',
                    address: result.address || '',
                    type: 'current',
                    addressComponent: addressComponent
                }]

                // 更新地址选项
                setAddressOptions(options)

                // 更新表单数据
                const provinceStr = Array.isArray(addressComponent.province) ? addressComponent.province[0] || '' : addressComponent.province || ''
                const cityStr = Array.isArray(addressComponent.city) ? addressComponent.city[0] || '' : addressComponent.city || ''
                const districtStr = Array.isArray(addressComponent.district) ? addressComponent.district[0] || '' : addressComponent.district || ''
                
                setFormData(prev => ({
                    ...prev,
                    province: provinceStr,
                    city: cityStr,
                    district: districtStr,
                    detailAddress: result.address || ''
                }))

                // 更新地区选择器的索引
                updateAreaIndexFromAddress(provinceStr, cityStr, districtStr)

                Taro.hideLoading()
            } else {
                throw new Error('腾讯地图逆地理编码失败')
            }
        } catch (error) {
            console.error('腾讯地图逆地理编码失败:', error)
            throw error // 重新抛出错误，让上层处理
        }
    }

    // 根据地址信息更新地区选择器索引
    const updateAreaIndexFromAddress = (province: string, city: string, district: string) => {
        try {
            console.log('更新地区索引:', { province, city, district })
            
            // 省份名称映射（处理高德地图和areaData的差异）
            const provinceMapping: { [key: string]: string } = {
                '上海市': '上海',
                '北京市': '北京',
                '天津市': '天津',
                '重庆市': '重庆',
                '内蒙古自治区': '内蒙古',
                '新疆维吾尔自治区': '新疆',
                '西藏自治区': '西藏',
                '宁夏回族自治区': '宁夏',
                '广西壮族自治区': '广西',
                '香港特别行政区': '香港',
                '澳门特别行政区': '澳门'
            }
            
            // 使用映射后的省份名称查找
            const mappedProvince = provinceMapping[province] || province
            const provinceIndex = areaData.findIndex(item => item.value === mappedProvince)
            if (provinceIndex === -1) {
                console.log('未找到省份:', province, '映射后:', mappedProvince)
                return
            }

            // 处理城市为空的情况，使用默认城市
            let actualCity = city
            if (!city || city === '') {
                // 如果城市为空，使用该省份的第一个城市（通常是"市辖区"）
                actualCity = areaData[provinceIndex]?.children?.[0]?.value || ''
                console.log('城市为空，使用默认城市:', actualCity)
            }
            
            // 查找城市索引
            const cityIndex = areaData[provinceIndex]?.children?.findIndex(item => item.value === actualCity) || 0
            if (cityIndex === -1) {
                console.log('未找到城市:', actualCity)
                return
            }

            // 查找区县索引（区县是字符串数组）
            const districtIndex = areaData[provinceIndex]?.children?.[cityIndex]?.children?.findIndex(item => item === district) || 0
            if (districtIndex === -1) {
                console.log('未找到区县:', district)
                return
            }

            console.log('找到的索引:', [provinceIndex, cityIndex, districtIndex])
            
            // 更新索引
            setSelectedAreaIndex([provinceIndex, cityIndex, districtIndex])
            
            // 更新表单数据，使用映射后的省份名称和实际的城市名称
            setFormData(prev => ({
                ...prev,
                province: mappedProvince,
                city: actualCity,
                district: district
            }))
        } catch (error) {
            console.error('更新地区索引失败:', error)
        }
    }

    // 选择地址
    const handleSelectAddress = (selectedOption: { name: string; address: string }) => {
        // 将选中的地址名称和地址拼接设置到详细地址字段
        const fullAddress = `${selectedOption.name} ${selectedOption.address}`.trim()
        setFormData(prev => ({
            ...prev,
            detailAddress: fullAddress
        }))
        
        // 关闭弹窗
        setShowAddressPicker(false)
        
        Taro.showToast({
            title: '地址已选择',
            icon: 'success',
            duration: 1500
        })
    }

    // 关闭地址选择弹窗
    const handleCloseAddressPicker = () => {
        setShowAddressPicker(false)
    }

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
            // 调试：打印提交的数据
            console.log('提交的地址数据:', formData)
            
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

        console.log('地区选择器改变:', { province, city, district, value })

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

        // 更新表单数据
        const province = areaData[newIndex[0]]?.value || ''
        const city = areaData[newIndex[0]]?.children?.[newIndex[1]]?.value || ''
        const district = areaData[newIndex[0]]?.children?.[newIndex[1]]?.children?.[newIndex[2]] || ''

        console.log('列改变更新表单数据:', { province, city, district, newIndex })

        updateFormData('province', province)
        updateFormData('city', city)
        updateFormData('district', district)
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

                                <View className="flex items-start justify-between">
                                    <Text className="text-sm flex-shrink-0 font-medium text-gray-700 mt-2">
                                        详细地址 <Text className="text-red-500">*</Text>
                                    </Text>
                                    <View className="w-2/3 ml-3 flex items-start gap-2">
                                        <Textarea
                                            value={formData.detailAddress || ''}
                                            placeholder="请输入详细地址"
                                            className="flex-1 w-full px-3 py-2.5 bg-gray-50 rounded-lg text-gray-800 text-sm border-0 resize-none"
                                            style={{ fontFamily: "'sc-font', sans-serif" }}
                                            onInput={(e) => updateFormData('detailAddress', e.detail.value)}
                                            maxlength={100}
                                            autoHeight
                                            showConfirmBar={false}
                                        />
                                        <View 
                                        onClick={() => {
                                            if (addressOptions.length > 0) {
                                                setShowAddressPicker(true)
                                            } else {
                                                requestLocationAuth()
                                            }
                                        }}
                                        className="flex flex-col items-center gap-1">
                                            {/* 地图图标指示符 */}
                                            <View className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                                addressOptions.length > 0 ? 'bg-green-50' : 'bg-blue-50'
                                            }`}>
                                                <Image
                                                    src={map}
                                                    className="w-4 h-4"
                                                    mode="aspectFit"
                                                />
                                            </View>
                                            <Text
                                                className={`text-xs ${
                                                    addressOptions.length > 0 ? 'text-green-600' : 'text-gray-600'
                                                }`}
                                            >
                                                {addressOptions.length > 0 ? '选择' : '定位'}
                                            </Text>
                                        </View>
                                    </View>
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
            <View className="fixed w-full bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100">
                <TabContain>
                    <Button
                        variant="primary"
                        size="lg"
                        className="w-full"
                        onClick={handleSubmit}
                    >
                        保存地址
                    </Button>
                </TabContain>
            </View>

            {/* 地址选择弹窗 */}
            <AddressPickerModal
                visible={showAddressPicker}
                addressOptions={addressOptions}
                onClose={handleCloseAddressPicker}
                onSelectAddress={handleSelectAddress}
            />
        </AppContainer>
    )
} 