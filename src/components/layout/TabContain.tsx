import { useTabHeight } from "@/usehooks"
import { View } from "@tarojs/components"

export function TabContain({ children }: { children: React.ReactNode }) {
    const tabHeight = useTabHeight()
    return (
        <View className="flex flex-col">
            {children}
            <View style={{ height: `${tabHeight}px` }} />
        </View>
    )
}   