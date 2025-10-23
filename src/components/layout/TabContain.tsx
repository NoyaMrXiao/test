import { useTabHeight } from "@/usehooks"
import { View } from "@tarojs/components"
import { cn } from "@/actions/util"

export function TabContain({ children, className }: { children: React.ReactNode, className?: string }) {
    const tabHeight = useTabHeight()
    return (
        <View className={cn("flex flex-col w-full", className)}>
            <View className="w-full flex-1 h-full">{children}</View>
            <View style={{ height: `${tabHeight}px` }} />
        </View>
    )
}