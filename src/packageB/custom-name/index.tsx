import { View, Text, Image, Input } from '@tarojs/components'
import { useState, useEffect } from 'react'
import { Button } from '@/components'
import { getRandomName } from '@/actions/api_ll'
import Taro from '@tarojs/taro'
import { SectionContainer } from "@/components";
import { trackEvent } from "@/actions/api";


interface CustomNameProps {
    onComplete: (data: { name: string; avatarUrl?: string; testData?: any }) => void
    testData?: any
}

export default function CustomName({ onComplete, testData }: CustomNameProps) {
    const [name, setName] = useState<string>('')
    const [isVisible, setIsVisible] = useState(false)
    const [randomNames, setRandomNames] = useState<string[]>([])
    const [avatarUrl, setAvatarUrl] = useState<string>('https://odefonts.oss-cn-shanghai.aliyuncs.com/static/avatar.webp')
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

    // 加载中时 2s 后跳转到香味详情 id=7
    useEffect(() => {
        if (!isLoading) return
        const timer = setTimeout(() => {
            Taro.navigateTo({
                url: '/packageB/result/index'
            })
        }, 2000)
        return () => clearTimeout(timer)
    }, [isLoading])

    const onNameChange = (e: any) => {
        const val = e.detail.value
        setName(val)
        trackEvent('custom_name_输入', { eventProperties: { value: val } })
    }

    // 快速选择默认名称
    const handleSelectName = (selectedName: string) => {
        setName(selectedName)
        trackEvent('custom_name_选择默认名称', { eventProperties: { name: selectedName } })
    }

    const handleSubmit = () => {
        if (name.trim()) {
            trackEvent('custom_name_提交', { eventProperties: { name: name.trim() } })
            // 存储自定义头像供香味卡使用
            Taro.setStorageSync('customAvatar', avatarUrl || 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/avatar.webp')
            setIsLoading(true)
            setTimeout(() => {
                // 传递姓名和测试数据
                onComplete({
                    name: name.trim(),
                    avatarUrl: avatarUrl || undefined,
                    testData: testData
                })
            }, 800)
        }
    }

    const isNameValid = name.trim().length > 0

    if (isLoading) {
        return (
            <View className="relative min-h-screen flex flex-col items-center justify-center px-6 py-12 bg-[#f7f5f1]">
                <View className="absolute inset-0" style={{ background: 'radial-gradient(circle at 20% 20%, #ffffff 0%, #f7f7f7 50%, #f1f1f1 100%)' }} />
                <View className="relative flex flex-col items-center gap-6">
                    <View className="relative w-28 h-28">
                        <View
                            className="absolute inset-0 rounded-full bg-yellow-50/80"
                            style={{ animation: 'ping 2.6s cubic-bezier(0,0,0.2,1) infinite' }}
                        />
                        <View
                            className="absolute inset-2 rounded-full bg-yellow-100/70"
                            style={{ animation: 'ping 2.2s cubic-bezier(0,0,0.2,1) infinite', animationDelay: '0.35s' }}
                        />
                        <View
                            className="absolute inset-4 rounded-full bg-yellow-200/60"
                            style={{ animation: 'ping 1.9s cubic-bezier(0,0,0.2,1) infinite', animationDelay: '0.7s' }}
                        />
                        <Image src={avatarUrl} className="w-full h-full rounded-full object-cover border border-black/10" />
                    </View>
                    <Text className="text-2xl font-semibold text-gray-900">{name}</Text>
                    <Text className="text-sm text-gray-600">香水卡片制作中...</Text>
                </View>
            </View>
        )
    }

    return (
        <SectionContainer className="relative flex flex-col items-center px-6 py-12 min-h-screen " tag={4}>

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
                                success: (res) => {
                                    const filePath = res.tempFilePaths[0]
                                    setAvatarUrl(filePath)
                                    Taro.vibrateShort()
                                },
                                fail: () => {
                                    Taro.showToast({ title: '头像选择失败', icon: 'none' })
                                }
                            })
                        }}
                    >
                        {avatarUrl ? (
                            <Image src={avatarUrl} className="w-full h-full rounded-full object-cover" />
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
                            className="relative w-full h-12 px-4 py-2 text-sm rounded-3xl text-gray-900 placeholder:text-gray-400 focus:outline-none z-10 font-sans"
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
                                className={`px-3 py-2 rounded-2xl border transition-all duration-300 active:scale-95 ${name === defaultName
                                    ? 'bg-black text-white border-black'
                                    : 'bg-white text-gray-700 border-gray-200'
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
                    ➜
                </Button>
            </View>
        </SectionContainer>
    )
}
