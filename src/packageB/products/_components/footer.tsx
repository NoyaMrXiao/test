import { View, Text, Button } from "@tarojs/components"
import { useProductIndicator, ProductIndex } from "../../../hooks/useProgress"

interface FooterProps {
    currentProductIndex?: ProductIndex
    description: string
    price: number
    originalPrice: number
    onPurchase: () => void
}

const Footer = ({ currentProductIndex = 0, description, price, originalPrice, onPurchase }: FooterProps) => {
    const { getIndicatorLeft } = useProductIndicator(currentProductIndex)
    return (
        <View
        className="w-full z-20 pt-12">
            <View className="flex w-full justify-center">
                <Text
                    style={{
                        letterSpacing: '0.4px',
                        lineHeight: '22px'
                    }}
                    className="text-white/70 text-xs font-normal">
                    {description}
                </Text>
            </View>

            {/* 指示条 */}
            <View className="relative mt-7 w-full">
                {/* 背景条 - 分成三份 */}
                <View style={{ height: "1px" }} className="bg-[#D9D9D9]/30" />
                {/* 当前商品指示条 */}
                <View
                    style={{ height: "1px" }}
                    className={`absolute top-0 bg-[#D9D9D9] w-1/3 ${getIndicatorLeft()}`}
                />
            </View>
            <View className="w-full mt-7 flex items-center">
                <View className="flex-1">
                    <Text className="text-white block text-xl font-bold">
                        ¥ {price / 100}
                    </Text>
                    <Text className="text-white/40 text-sm font-normal">
                        原价 ¥{originalPrice / 100}
                    </Text>
                </View>

                <Button 
                onClick={onPurchase}
                className="px-12 text-base font-bold py-3 rounded-sm bg-white">
                    立即体验
                </Button>
            </View>
        </View>

    )
}

export default Footer