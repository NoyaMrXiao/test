import { View, Text } from "@tarojs/components";

interface LoadingOverlayProps {
    isLoading: boolean;
}

export default function LoadingOverlay({ isLoading }: LoadingOverlayProps) {
    if (!isLoading) return null;
    
    return (
        <View className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
            <View className="text-center">
                <View className="w-12 h-12 border border-white/30 border-t-white/70 rounded-full animate-spin mx-auto mb-6" />
                <Text className="text-white/80 font-light tracking-wide">
                    AI 正在分析你的偏好...
                </Text>
            </View>
        </View>
    );
} 