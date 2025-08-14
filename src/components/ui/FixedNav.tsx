import { chevronLeft, navHome } from "@/assets"
import { useNavBarInfo } from "@/usehooks"
import { Image, View } from "@tarojs/components"
import Taro from "@tarojs/taro"

export default function FixedNav() {
    const { statusBarHeight, navBarHeight, totalHeight } = useNavBarInfo()
    return (
        <View
            className={`fixed top-0 left-0 right-0 z-50 animate-fade-in-down`}
            style={{
                paddingTop: statusBarHeight + 'px',
                height: (totalHeight) + 'px',
                animationDelay: '0.2s'
            }}
        >
            <View
                className="flex items-center justify-start"
                style={{
                    height: `${navBarHeight}px`
                }}
            >
                <View className="absolute left-4 z-10 flex items-center">
                  <Image onClick={() => Taro.navigateBack()} src={chevronLeft} className="w-5 h-5 mr-2" />
                  <Image onClick={() => Taro.switchTab({ url: '/pages/index/index' })} src={navHome} className="w-5 h-5" />
                </View>
            </View>
        </View>
    )
}