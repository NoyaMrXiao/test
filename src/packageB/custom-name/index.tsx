import { View, Text, Image, Input } from '@tarojs/components'
import { useState, useEffect } from 'react'
import { Button } from '@/components'
import { arrowRightWhite, arrowRightGray } from '@/assets'
import { getRandomName } from '@/actions/api_ll'
import Taro from '@tarojs/taro'
import tarotBg from "@/assets/tarot-bg.svg";

interface CustomNameProps {
    onComplete: (data: { name: string; avatarUrl?: string; testData?: any }) => void
    testData?: any
}

// 默认名称列表
const DEFAULT_NAMES = [
    '天真的和感伤的小说家',
    '关于莉莉周的一切',
    '燃烧女子的肖像',
    '戴珍珠耳环的少女',
    '局外人',
    '查拉图斯特拉如是说',
]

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
        getRandomName().then(setRandomNames)
    }, [])

    // 加载中时 2s 后跳转到香味详情 id=7
    useEffect(() => {
        if (!isLoading) return
        const timer = setTimeout(() => {
            Taro.navigateTo({
                url: '/packageB/perfume-card/index'
            })
        }, 2000)
        return () => clearTimeout(timer)
    }, [isLoading])

    const onNameChange = (e: any) => {
        setName(e.detail.value)
    }

    // 快速选择默认名称
    const handleSelectName = (selectedName: string) => {
        setName(selectedName)
    }

    const handleSubmit = () => {
        if (name.trim()) {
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
            <View className="relative min-h-screen flex flex-col items-center justify-center px-6 py-12">
                <Image src={tarotBg} mode="aspectFill" className="absolute inset-0 w-full h-full" />
                <View className="absolute inset-0 bg-black/45" />
                <View className="relative flex flex-col items-center gap-6">
                    <View className="relative w-28 h-28">
                        <View className="absolute inset-0 rounded-full bg-[#D4AF37]/25 animate-ping" />
                        <View className="absolute inset-2 rounded-full bg-[#D4AF37]/20 animate-ping" style={{ animationDelay: '0.25s' }} />
                        <Image src={avatarUrl} className="w-full h-full rounded-full object-cover border border-[#D4AF37]/40" />
                    </View>
                    <Text className="text-2xl font-semibold" style={{ color: '#F6E7C5' }}>{name}</Text>
                    <Text className="text-sm" style={{ color: '#C9D7CC' }}>香水卡片制作中...</Text>
                </View>
            </View>
        )
    }

    return (
        <View className="relative min-h-screen">
            <Image src={tarotBg} mode="aspectFill" className="absolute inset-0 w-full h-full" />
            <View className="absolute inset-0 bg-black/45" />

        <View className="relative flex flex-col items-center px-6 py-12 min-h-screen box-border">
            <View className="flex-1 flex flex-col items-center justify-center w-full gap-6">
                {/* 内容区无卡片，保持轻量 */}
                {/* 头像上传 */}
                <View className={`w-full text-center max-w-md mb-6 transition-all duration-1000 ease-out delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                    <View
                        className="w-24 h-24 mx-auto rounded-full bg-white/10 backdrop-blur-sm border border-[#D4AF37]/40 flex items-center justify-center overflow-hidden active:scale-95 transition-all"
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
                            <Text className="text-xs" style={{ color: '#F6E7C5' }}>上传头像</Text>
                        )}
                    </View>
                    <Text className="mt-2 text-center text-xs" style={{ color: '#C9D7CC' }}>点击选择一张头像</Text>
                </View>

                {/* 输入框 */}
                <View className={`w-full max-w-md mb-8 transition-all duration-1000 ease-out delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}>
                    <View className="relative">
                        <View className="absolute inset-0 rounded-3xl" style={{ background: 'linear-gradient(120deg, rgba(212,175,55,0.3), rgba(15,76,58,0.25))', filter: 'blur(8px)' }} />
                        <Input
                            className="relative w-full h-12 px-4 py-2 text-sm rounded-3xl text-[#F6F2E6] placeholder-[#9AB7A1] focus:outline-none z-10 font-sans"
                            style={{
                                background: 'rgba(9,40,30,0.72)',
                                border: '1px solid rgba(212,175,55,0.3)'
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
                                className={`px-3 py-2 rounded-2xl backdrop-blur-sm border transition-all duration-300 active:scale-95 ${name === defaultName
                                    ? 'bg-[#D4AF37] text-[#0C1E16] border-transparent shadow-md'
                                    : 'bg-white/5 text-[#EDE6D3] border-white/20'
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
                                ? { background: 'linear-gradient(120deg, #D4AF37, #0F4C3A)', boxShadow: '0 14px 30px rgba(0,0,0,0.35)', color: '#0C1E16' }
                                : { background: 'rgba(255,255,255,0.08)', color: '#9AB7A1' }
                        }
                        onClick={handleSubmit}
                        disabled={!isNameValid}
                    >
                        ➜
                    </Button>
                </View>
            </View>
        </View>
    )
}
