import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import { AppContainer } from '@/components/layout'
import { trackEvent } from '@/actions/api'

const imgs = [
    'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/111.png',
    'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/112.png',
]

export default function OnboardingPage() {
    const [showContent, setShowContent] = useState(false)

    useEffect(() => {
        setTimeout(() => {
            setShowContent(true)
        }, 300)
    }, [])
    // 直接体验
    const handleDirectExperience = () => {
        Taro.vibrateShort()

        trackEvent('选择直接体验', {
            pagePath: '/pages/onboarding/index',
            eventProperties: {
                choice: 'direct_experience'
            }
        })

        // 跳转到免费试香页面
        Taro.reLaunch({
            url: '/packageA/free-trial/index'
        })
    }

    // AI定制香水
    const handleAICustomize = () => {
        Taro.vibrateShort()

        trackEvent('选择AI定制', {
            pagePath: '/pages/onboarding/index',
            eventProperties: {
                choice: 'ai_customize'
            }
        })

        // 跳转到AI定制页面（问卷页面）
        Taro.reLaunch({
            url: '/pages/dev/index'
        })
    }


    return (
        <AppContainer
            showNavigation={false}
            showTabBar={false}
            className="h-screen"
        >
                {/* 装饰性渐变 - 左上角 */}
                <View className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-pink-200/30 via-pink-100/20 to-transparent rounded-full blur-2xl" />
                
                {/* 装饰性渐变 - 右上角 */}
                <View className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-pink-300/25 via-rose-200/15 to-transparent rounded-full blur-3xl" />

                {/* 标题区域 */}
                <View
                    className={`pt-20 px-8 transition-all duration-1000 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
                        }`}
                >
                    <Text className="text-4xl font-base text-text-primary block mb-2">偶的</Text>
                    <Text className="text-3xl font-light text-text-primary block">气味体验机</Text>

                    <View className="mt-6 pb-4 border-b border-border-secondary border-solid">
                        <Text className="text-sm text-text-secondary block">气味是会说话的，想说什么？</Text>
                    </View>
                </View>

                {/* 选项卡片区域 */}
                <View
                    className={`flex-1 px-6 pt-8 pb-24 transition-all duration-1000 delay-200 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                >
                    {/* 直接体验卡片 */}
                    <View
                        className="bg-white relative h-56 rounded-3xl overflow-hidden mb-6 shadow-md active:scale-98 transition-transform"
                        onClick={handleDirectExperience}
                    >
                        {/* 香水瓶图片区域 - 使用渐变背景模拟 */}
                        <View className="z-0 absolute top-0 right-0 bottom-0  flex items-center justify-center">
                            <Image src={imgs[0]} mode="heightFix" className="h-full object-cover" />
                        </View>
                        {/* 文字内容 */}
                        <View className="z-50 flex flex-col justify-between h-full w-full absolute top-0 left-0 p-6 ">
                            <View>
                                <Text className="text-2xl font-bold text-black block mb-2">直接体验</Text>
                                <Text className="text-sm text-gray-600 block mb-3">
                                    直接选择你心仪的香水。
                                </Text>
                            </View>

                            <View className="flex flex-row items-center justify-between">
                                <View>
                                    <Text className="text-xs text-gray-400 block">预计时间</Text>
                                    <Text className="text-lg font-bold text-black block">
                                        10<Text className="text-sm text-gray-500">秒</Text>
                                    </Text>
                                </View>
                                <View className="bg-black px-6 py-2 rounded-full">
                                    <Text className="text-white text-sm font-medium">去体验</Text>
                                </View>
                            </View>
                        </View>
                    </View>

                    {/* AI定制香水卡片 */}
                    <View
                        className="bg-white relative h-56 rounded-3xl overflow-hidden mb-6 shadow-md active:scale-98 transition-transform"
                        onClick={handleAICustomize}
                    >
                        {/* 香水瓶图片区域 - 使用渐变背景模拟 */}
                        <View className="z-0 absolute top-0 left-0 bottom-0  flex items-center justify-center">
                            <Image src={imgs[1]} mode="heightFix" className="h-full object-cover" />
                        </View>
                        {/* 文字内容 */}
                        <View className="z-50 flex flex-col justify-between h-full w-full absolute top-0 left-0 p-6 ">
                            <View className="w-full justify-end">
                                <Text className="text-2xl font-bold text-black block mb-2 text-right">AI定制</Text>
                                <Text className="text-sm text-gray-600 block mb-3 text-right">
                                    {`没有喜欢的气味？
回答一些问题
AI匹配你的气味组合`}
                                </Text>
                            </View>

                            <View className="flex flex-row items-center justify-between">
                                <View>
                                    <Text className="text-xs text-gray-400 block">预计时间</Text>
                                    <Text className="text-lg font-bold text-black block">
                                        10<Text className="text-sm text-gray-500">秒</Text>
                                    </Text>
                                </View>
                                <View className="bg-black px-6 py-2 rounded-full">
                                    <Text className="text-white text-sm font-medium">去体验</Text>
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
        </AppContainer >
    )
}

