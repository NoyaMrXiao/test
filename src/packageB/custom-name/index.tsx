import { View, Text, Image, Input } from '@tarojs/components'
import { useState, useEffect } from 'react'
import { Button } from '@/components'
import { changeLightEffect, getRandomName } from '@/business/actions/api_ll'
import Taro from '@tarojs/taro'
import { SectionContainer } from "@/components";
import { trackEvent } from "@/business/actions/api";
import { generatePerfumeFormula } from "@/business/actions/api_ll2";
import { routes, BASE_URL_PROD } from "@/data/route";
import { arrowRightWhite } from '@/assets'


export default function CustomName() {
    const [name, setName] = useState<string>('')
    const [isVisible, setIsVisible] = useState(false)
    const [randomNames, setRandomNames] = useState<string[]>([])
    const [avatarUrl, setAvatarUrl] = useState<string>('https://odefonts.oss-cn-shanghai.aliyuncs.com/static/20251223-143336.png')
    const [isLoading, setIsLoading] = useState(false)

    // 组件挂载后触发动画
    useEffect(() => {
        setTimeout(() => {
            setIsVisible(true)
        }, 100)
        getRandomName().then((names) => {
            setRandomNames(names)
            trackEvent('custom_name_获取默认名称', { eventProperties: { count: names?.length || 0 } })
        })
        trackEvent('进入custom_name')
    }, [])

    const onNameChange = (e: any) => {
        const val = e.detail.value
        setName(val)
    }

    // 快速选择默认名称
    const handleSelectName = (selectedName: string) => {
        setName(selectedName)
        trackEvent('custom_name_选择默认名称', { eventProperties: { name: selectedName } })
    }

    const handleSubmit = async () => {
        const trimmedName = name.trim()
        if (!trimmedName) return
        trackEvent('custom_name_提交', { eventProperties: { name: trimmedName } })
        const finalAvatar = avatarUrl || 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/20251223-143336.png'
        Taro.setStorageSync('customAvatar', finalAvatar)
        Taro.setStorageSync('customName', trimmedName)
        setIsLoading(true)
        try {
            const steps = Taro.getStorageSync('stepsRecord') || {}
            const payload = {
                input1: steps.step1Input || '',
                input2: steps.step2Prompt || '',
                input3: JSON.stringify(steps.step2LuckySigns) || '',
                input4: Array.isArray(steps.step3Choices) ? steps.step3Choices.join(',') : ''
            }
            const perfume = await generatePerfumeFormula(payload)
            const query = encodeURIComponent(JSON.stringify({
                name: trimmedName,
                avatarUrl: finalAvatar,
                perfume
            }))
            changeLightEffect(6);
            
            Taro.navigateTo({
                url: `/packageB/result/index?aroma=${query}`
            })
        } catch (error) {
            console.error('generatePerfumeFormula error:', error)
            Taro.showToast({ title: '生成失败，请稍后再试', icon: 'none' })
        } finally {
            setIsLoading(false)
        }
    }

    const isNameValid = name.trim().length > 0

    if (isLoading) {
        return (
            <View className="relative min-h-screen flex flex-col items-center justify-center px-6 py-12 bg-[#f7f5f1]">
                <View className="absolute inset-0" style={{ background: 'radial-gradient(circle at 20% 20%, #ffffff 0%, #f7f7f7 50%, #f1f1f1 100%)' }} />
                <View className="relative flex flex-col items-center gap-6">
                    <View className="px-5 flex flex-col text-black gap-2 my-12 text-center">
                        <Text className="text-2xl font-bold">
                            “正在生成你的气味人格…”
                        </Text>
                        <Text className="block text-sm  text-gray-700">
                            小偶正在解析你的习惯、偏好与节日信号。
                        </Text>
                    </View>
                    <View className="relative w-48 h-48 flex items-center justify-center">
                        {[0, 1, 2, 3, 4].map((i) => {
                            const shrink = i * 8
                            return (
                                <View
                                    key={i}
                                    className="absolute rounded-full border border-gray-500/70"
                                    style={{
                                        width: `${100 - shrink}%`,
                                        height: `${100 - shrink}%`,
                                        left: `${shrink / 2}%`,
                                        top: `${shrink / 2}%`,
                                        opacity: 0.7 - i * 0.1,
                                        animation: 'ping 2.8s ease-out infinite',
                                        animationDelay: `${i * 0.25}s`
                                    }}
                                />
                            )
                        })}
                        <Image src={avatarUrl} mode="aspectFill" className="w-44 h-44 rounded-full object-cover border border-black/10" />
                    </View>
                    <Text className="text-2xl font-semibold text-gray-900">{name}</Text>
                    <Text className="text-sm text-gray-600">香水卡片制作中...</Text>
                </View>
            </View>
        )
    }

    return (
        <SectionContainer subtitle='创建你的个人档案:' className="relative flex flex-col items-center px-6 py-12 min-h-screen " tag={4}>

            <View className="px-5 flex flex-col gap-2 my-12 text-center">
                <Text className="text-2xl font-bold">
                    “告诉我你的名字。”
                </Text>
                <Text className="block text-sm  text-gray-700">
                    定制气味即将生成…
                </Text>
            </View>

            <View className="flex-1 flex flex-col items-center justify-center w-full gap-6">
                {/* 内容区无卡片，保持轻量 */}
                {/* 头像上传 */}
                <View className={`w-full text-center max-w-md mb-6 transition-all duration-1000 ease-out delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                    <View
                        className="w-24 h-24 mx-auto rounded-full bg-white shadow-md border border-black/10 flex items-center justify-center overflow-hidden active:scale-95 transition-all"
                        onClick={() => {
                            Taro.chooseImage({
                                count: 1,
                                sizeType: ['compressed'],
                                sourceType: ['album', 'camera'],
                                success: async (res) => {
                                    const filePath = res.tempFilePaths[0]
                                    try {
                                        Taro.showLoading({ title: '上传中...' })
                                        const uploadRes = await Taro.uploadFile({
                                            url: BASE_URL_PROD + routes.ll.uploadImage.path,
                                            filePath,
                                            name: 'file',
                                            header: {
                                                'Wx-Token': `${Taro.getStorageSync('token')}`
                                            }
                                        })
                                        const uploadData = JSON.parse(uploadRes.data || "{}")
                                        if (uploadData.code === 200 && uploadData.data?.avatarUrl) {
                                            setAvatarUrl(uploadData.data.avatarUrl)
                                            Taro.showToast({ title: '上传成功', icon: 'success' })
                                        } else {
                                            throw new Error(uploadData.msg || '上传失败')
                                        }
                                    } catch (err) {
                                        console.error('头像上传失败:', err)
                                        Taro.showToast({ title: '头像上传失败', icon: 'none' })
                                    } finally {
                                        Taro.hideLoading()
                                    }
                                    Taro.vibrateShort()
                                },
                                fail: () => {
                                    Taro.showToast({ title: '头像选择失败', icon: 'none' })
                                }
                            })
                        }}
                    >
                        {avatarUrl ? (
                            <Image src={avatarUrl} mode="aspectFill" className="w-full h-full rounded-full object-cover" />
                        ) : (
                            <Text className="text-xs text-gray-600">上传头像</Text>
                        )}
                    </View>
                    <Text className="mt-2 text-center text-xs text-gray-500">点击选择一张头像</Text>
                </View>

                {/* 输入框 */}
                <View className={`w-full max-w-md mb-8 transition-all duration-1000 ease-out delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}>
                    <View className="relative">
                        <View className="absolute inset-0 rounded-3xl" style={{ background: 'linear-gradient(120deg, rgba(0,0,0,0.08), rgba(0,0,0,0.06))', filter: 'blur(8px)' }} />
                        <Input
                            className="relative text-center w-full h-12 px-4 py-2 text-sm rounded-3xl text-gray-900 placeholder:text-gray-400 focus:outline-none z-10 font-sans"
                            style={{
                                background: 'rgba(255,255,255,0.95)',
                                border: '1px solid rgba(0,0,0,0.1)',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
                            }}
                            placeholder="输入你的名字..."
                            value={name}
                            onInput={onNameChange}
                            maxlength={20}
                        />
                    </View>
                </View>

                {/* 默认名称快速选择 */}
                <View className={`w-full max-w-md mb-8 transition-all duration-1000 ease-out delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}>
                    <View className="flex flex-wrap gap-2.5 justify-center">
                        {randomNames.map((defaultName, index) => (
                            <View
                                key={index}
                                onClick={() => handleSelectName(defaultName)}
                                className={`px-3 py-1 rounded-md border transition-all duration-300 active:scale-95 ${name === defaultName
                                    ? 'bg-gray-100 text-black border-gray-500'
                                    : 'bg-[#EFEFEF] text-black border-gray-200'
                                    }`}
                                style={{
                                    animationDelay: `${0.6 + index * 0.05}s`
                                }}
                            >
                                <Text className="text-xs whitespace-nowrap">{defaultName}</Text>
                            </View>
                        ))}
                    </View>
                </View>
            </View>

            {/* 右箭头按钮 */}
            {/* 右箭头按钮 */}
            <View className={`w-full max-w-md flex justify-center transition-all duration-1000 ease-out delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}>
                <Button
                    className="w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 text-xl"
                    style={
                        isNameValid
                            ? { background: 'linear-gradient(140deg, #111, #333)', boxShadow: '0 14px 30px rgba(0,0,0,0.15)', color: '#fff' }
                            : { background: 'rgba(0,0,0,0.05)', color: '#b0b0b0' }
                    }
                    onClick={handleSubmit}
                    disabled={!isNameValid}
                >
                    <Image
                        src={arrowRightWhite}
                        className="w-8 h-8"
                    />
                </Button>
            </View>
        </SectionContainer>
    )
}
