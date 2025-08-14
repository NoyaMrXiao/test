import React, { useEffect, useState } from 'react'
import { View, Text, Image } from '@tarojs/components'
import { useLoad, navigateTo } from '@tarojs/taro'
import { AppContainer } from '../../components/layout'
import { useTypewriter } from '../../hooks/useTypewriter'
import { imgUrl } from '../../data/imgUrl'
import { logo } from '../../assets'

// 自定义动画样式
const customStyles = `
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes fadeInScale {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes breathe {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.05);
    }
  }
  
  @keyframes float {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-10px);
    }
  }
  
  @keyframes pulse {
    0%, 100% {
      opacity: 0.6;
    }
    50% {
      opacity: 1;
    }
  }
  
  .animate-fade-in-up {
    animation: fadeInUp 0.8s ease-out forwards;
  }
  
  .animate-fade-in-scale {
    animation: fadeInScale 0.8s ease-out forwards;
  }
  
  .animate-breathe {
    animation: breathe 3s ease-in-out infinite;
  }
  
  .animate-float {
    animation: float 3s ease-in-out infinite;
  }
  
  .animate-pulse {
    animation: pulse 2s ease-in-out infinite;
  }
`

export default function Onboarding() {
    const [progress, setProgress] = useState(0)
    const [showContent, setShowContent] = useState(false)
    const [showGreeting, setShowGreeting] = useState(false)
    const [showLogo, setShowLogo] = useState(false)
    const [showDecorations, setShowDecorations] = useState(false)

    const title = useTypewriter({
        texts: ['ODE AI 香氛师'],
        speed: 80,
        loop: false
    })

    useLoad(() => {
        console.log('引导页面加载')

        // 启动进度条动画
        const progressInterval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(progressInterval)
                    return 100
                }
                return prev + 1.5 // 降低速度，让动画更平滑
            })
        }, 30)

        // 显示Logo动画
        setTimeout(() => {
            setShowLogo(true)
        }, 300)

        // 显示装饰元素
        setTimeout(() => {
            setShowDecorations(true)
        }, 600)

        // 显示内容动画
        setTimeout(() => {
            setShowContent(true)
        }, 800)

        // IP打招呼动画
        setTimeout(() => {
            setShowGreeting(true)
        }, 2000)

        // 4秒后跳转到AI对话页面，确保动画完整播放
        setTimeout(() => {
            navigateTo({
                url: '/pages/ai-chat/index'
            })
        }, 6000)

        return () => {
            clearInterval(progressInterval)
        }
    })

    return (
        <AppContainer
            backgroundColor="#ffffff"
            className="relative overflow-hidden h-screen flex flex-col"
        >
            <style>{customStyles}</style>
            {/* 顶部轻微渐变装饰 */}
            <View className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-blue-50 to-transparent" />

            {/* 装饰元素 - 添加入场动画 */}
            <View className={`absolute top-16 right-12 w-20 h-20 bg-accent-blue-20 rounded-full transition-all duration-1200 ease-out ${showDecorations ? 'opacity-60 scale-100' : 'opacity-0 scale-0'}`}
                style={{ transitionDelay: '0.1s' }}>
                <View className="w-full h-full rounded-full animate-pulse" />
            </View>
            <View className={`absolute top-32 left-8 w-16 h-16 bg-accent-green-20 rounded-full transition-all duration-1200 ease-out ${showDecorations ? 'opacity-50 scale-100' : 'opacity-0 scale-0'}`}
                style={{ transitionDelay: '0.4s' }}>
                <View className="w-full h-full rounded-full animate-float" />
            </View>
            <View className={`absolute bottom-32 right-8 w-12 h-12 bg-accent-blue-30 rounded-full transition-all duration-1200 ease-out ${showDecorations ? 'opacity-40 scale-100' : 'opacity-0 scale-0'}`}
                style={{ transitionDelay: '0.7s' }}>
                <View className="w-full h-full rounded-full animate-pulse" />
            </View>
            
            {/* 额外的装饰元素 */}
            <View className={`absolute top-48 right-1/4 w-8 h-8 bg-accent-green-30 rounded-full transition-all duration-1000 ease-out ${showDecorations ? 'opacity-30 scale-100' : 'opacity-0 scale-0'}`}
                style={{ transitionDelay: '0.9s' }}>
                <View className="w-full h-full rounded-full animate-float" />
            </View>
            <View className={`absolute bottom-48 left-1/4 w-6 h-6 bg-accent-blue-20 rounded-full transition-all duration-1000 ease-out ${showDecorations ? 'opacity-25 scale-100' : 'opacity-0 scale-0'}`}
                style={{ transitionDelay: '1.1s' }}>
                <View className="w-full h-full rounded-full animate-pulse" />
            </View>

            {/* 品牌标识区域 */}
            <View className={`absolute top-12 left-1/2 transform -translate-x-1/2 transition-all duration-1200 ease-out ${showLogo ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-6 scale-95'}`}
                style={{ transitionDelay: '0.2s' }}>
                <View className="flex items-center justify-center">
                    <Image src={logo} className="w-16 h-12 object-contain opacity-80 drop-shadow-sm" />
                </View>
            </View>

            {/* 主要内容区域 - 真正的全局居中 */}
            <View className="flex-1 flex items-center justify-center px-8 min-h-screen">
                {/* 整体内容容器 - 作为一个整体居中 */}
                <View className="flex flex-col items-center justify-center text-center w-full max-w-sm mx-auto">
                    {/* IP形象区域 */}
                    <View className={`transition-all duration-1200 ease-out ${showContent ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-90'}`}
                        style={{ transitionDelay: '0.3s' }}>
                        {/* IP形象容器 */}
                        <View className="relative">
                            <View className="w-40 h-40 flex items-center justify-center mx-auto animate-breathe">
                                <Image src={imgUrl.xiangXiaoShi} className="w-full h-full object-contain drop-shadow-2xl" />
                            </View>
                            
                            {/* 打招呼区域 - 包含名称和气泡 */}
                            <View className={`absolute -top-6 -right-6 transition-all duration-800 ease-out ${showGreeting ? 'opacity-100 scale-100 translate-y-0 rotate-0' : 'opacity-0 scale-0 translate-y-4 rotate-12'}`}
                                style={{ transitionDelay: '0.5s' }}>
                                <View className="relative">
                                    {/* 气泡背景 */}
                                    <View className="bg-accent-blue text-white px-4 py-3 rounded-2xl rounded-br-sm shadow-lg">
                                        <View className="flex flex-col items-center">
                                            <Text className="text-xs font-medium text-white mb-1">我是香小师</Text>
                                            <Text className="text-xs font-medium text-white">嗨！👋</Text>
                                        </View>
                                    </View>
                                    {/* 气泡尾巴 */}
                                    <View className="absolute bottom-0 right-2 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-accent-blue transform translate-y-1"></View>
                                </View>
                            </View>
                        </View>
                    </View>

                    {/* 标语区域 - 重新设计 */}
                    <View className="flex flex-col items-center justify-center text-center w-full">
                        {/* 主标语第一行 */}
                        <View className={`mb-4 transition-all duration-1200 ease-out ${showContent ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-90'}`}
                            style={{ transitionDelay: '0.4s' }}>
                            <Text className="text-3xl font-bold text-bg-secondary tracking-wider">
                                用偶的
                            </Text>
                        </View>

                        {/* 连接装饰 */}
                        <View className={`mb-4 transition-all duration-1000 ease-out ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}
                            style={{ transitionDelay: '0.7s' }}>
                            <View className="w-16 h-0.5 bg-gradient-to-r from-accent-blue via-accent-green to-accent-blue rounded-full mx-auto animate-pulse" />
                        </View>

                        {/* 主标语第二行 */}
                        <View className={`mb-6 transition-all duration-1200 ease-out ${showContent ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-90'}`}
                            style={{ transitionDelay: '0.9s' }}>
                            <Text className="text-xl font-medium text-text-secondary leading-relaxed mb-2">
                                发现你的
                            </Text>
                            <Text className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-accent-green to-accent-blue tracking-wide">
                                今日香氛
                            </Text>
                        </View>

                        {/* 副标题描述 */}
                        <View className={`mb-8 transition-all duration-1200 ease-out ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                            style={{ transitionDelay: '1.2s' }}>
                            <Text className="text-base block text-bg-secondary leading-relaxed text-center px-4 font-medium">
                                AI 为你精心推荐
                            </Text>
                            <Text className="text-sm text-text-secondary leading-relaxed text-center px-4 mt-2">
                                每一天都是独特的香气之旅
                            </Text>
                        </View>

                        {/* 装饰性点缀 */}
                        <View className={`flex items-center justify-center space-x-2 transition-all duration-1000 ease-out ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}
                            style={{ transitionDelay: '1.5s' }}>
                            <View className="w-2 h-2 bg-accent-blue rounded-full animate-bounce" />
                            <View className="w-2 h-2 bg-accent-green rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                            <View className="w-2 h-2 bg-accent-blue rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                        </View>
                    </View>

                </View>
            </View>

            {/* 底部轻微装饰 */}
            <View className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-slate-100/50 to-transparent" />
        </AppContainer>
    )
} 