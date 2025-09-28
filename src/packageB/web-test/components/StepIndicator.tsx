
import { View, Text } from '@tarojs/components'

const StepIndicator = (({ currentIndex }: { currentIndex: number }) => {
    return (
        <View className='font-bold text-base'>
            <Text>
                {currentIndex}/5
            </Text>
        </View>
    )
})

export default StepIndicator
