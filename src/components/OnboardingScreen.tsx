import { View, Text } from "@tarojs/components";

interface OnboardingScreenProps {
    isLoading: boolean;
    onStart: () => void;
}

// 品牌Logo组件
function BrandLogo() {
    return (
        <View className="flex flex-col items-center mb-15">
            <View className="mb-6">
                <View
                    className="w-25 h-25 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-xl"
                    style={{
                        animation: 'logoGlow 3s ease-in-out infinite',
                        boxShadow: '0 0 30px rgba(255,255,255,0.1)'
                    }}
                >
                    <Text
                        className="text-5xl font-thin text-white/70 tracking-wider"
                        style={{
                            animation: 'textFadeIn 1.5s ease-out forwards',
                            opacity: 0
                        }}
                    >
                        O
                    </Text>
                </View>
            </View>
            <Text
                className="text-4xl font-thin text-white/60 tracking-widest mb-3 text-center"
                style={{
                    animation: 'slideInFromTop 1.2s ease-out 0.3s forwards',
                    opacity: 0,
                    transform: 'translateY(-30px)'
                }}
            >
                ODE
            </Text>
            <Text
                className="text-xs text-white/40 tracking-widest text-center font-extralight"
                style={{
                    animation: 'slideInFromTop 1s ease-out 0.6s forwards',
                    opacity: 0,
                    transform: 'translateY(-20px)'
                }}
            >
                AI 个性化香水定制
            </Text>
        </View>
    );
}

// 主标题组件
function MainTitle() {
    return (
        <View className="text-center mb-20">
            <View className="mb-8">
                <Text
                    className="block text-4xl font-light text-white/80 tracking-wide mb-3"
                    style={{
                        animation: 'slideInFromTop 1.5s ease-out 1s forwards',
                        opacity: 0,
                        transform: 'translateY(-40px)'
                    }}
                >
                    发现你的
                </Text>
                <Text
                    className="block text-6xl font-thin text-white/95 tracking-widest"
                    style={{
                        animation: 'fadeInScale 2s ease-out 1.8s forwards',
                        opacity: 0,
                        transform: 'scale(0.8)'
                    }}
                >
                    专属香气
                </Text>
            </View>
            <Text
                className="text-sm text-white/60 leading-relaxed max-w-80 mx-auto font-extralight tracking-wide"
                style={{
                    animation: 'fadeInUp 1.5s ease-out 3s forwards',
                    opacity: 0,
                    transform: 'translateY(30px)'
                }}
            >
                让AI为你量身定制，唤醒记忆中的美好瞬间
            </Text>
        </View>
    );
}

// 开始提示组件
function StartPrompt({ isLoading }: { isLoading: boolean }) {
    return (
        <View className="flex justify-center mb-15">
            {isLoading ? (
                <View
                    className="flex items-center gap-4"
                    style={{
                        animation: 'fadeInUp 1s ease-out 3.5s forwards',
                        opacity: 0,
                        transform: 'translateY(20px)'
                    }}
                >
                    <View className="w-6 h-6 border border-white/30 border-t-white/70 rounded-full animate-spin" />
                    <Text className="text-xs text-white/70 font-extralight tracking-wide">
                        AI 正在感知你的气味偏好...
                    </Text>
                </View>
            ) : (
                <View
                    className="text-center"
                    style={{
                        animation: 'fadeInUp 1s ease-out 3.5s forwards',
                        opacity: 0,
                        transform: 'translateY(20px)'
                    }}
                >
                    <Text className="text-sm text-white/50 font-extralight tracking-widest mb-2">
                        点击任意位置开始
                    </Text>
                    <View
                        className="w-16 h-px bg-white/30 mx-auto"
                        style={{
                            animation: 'pulse 2s ease-in-out infinite 4s'
                        }}
                    />
                </View>
            )}
        </View>
    );
}

// 底部信息组件
function BottomInfo() {
    return (
        <View
            className="text-center"
            style={{
                animation: 'fadeInUp 1s ease-out 4s forwards',
                opacity: 0,
                transform: 'translateY(20px)'
            }}
        >
            <Text className="text-xs text-white/40 mb-2 font-extralight tracking-wide">
                基于深度学习的个性化推荐算法
            </Text>
            <Text className="text-xs text-white/30 font-extralight tracking-wide">
                3分钟完成 · 99%用户满意度
            </Text>
        </View>
    );
}

export default function OnboardingScreen({ isLoading, onStart }: OnboardingScreenProps) {
    return (
        <View
            onClick={onStart}
            className="flex flex-col justify-between h-full px-10 pt-20 pb-15 box-border"
        >
            <BrandLogo />
            <MainTitle />
            <StartPrompt isLoading={isLoading} />
            <BottomInfo />
        </View>
    );
} 