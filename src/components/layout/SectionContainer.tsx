import { View, Text } from '@tarojs/components'
import { cn } from '@/actions/util'
import { useNavBarInfo } from '@/hooks/useSystemInfo'

const SectionContainer = ({
    tag,
    children,
    backgroundColor = 'bg-white',
    className = '',
    subtitle = '选择你的节日幸运签:',
}) => {
    const { statusBarHeight, navBarHeight, menuButtonTop, totalHeight, menuButtonBottom } = useNavBarInfo()

    return (
        <View
            className={cn('min-h-screen bg-white', className)}
        >
            <>
                <View
                    className={cn("fixed top-0 left-0 right-0", backgroundColor)}
                >
                    {/* 状态栏占位 - 使用真实的状态栏高度 */}
                    <View style={{ height: `${statusBarHeight}px` }}></View>

                    {/* 导航栏内容 - 使用计算出的导航栏高度 */}
                    <View
                        className="relative flex items-center px-4"
                        style={{ height: `${navBarHeight}px` }}
                    >
                        {/* 左侧返回按钮 */}
                        <View
                            style={{
                                fontFamily: 'FZXIANGSU12'
                            }}
                            className="absolute left-4 z-10">
                            <View
                                className=" text-left text-sm rounded-full active:bg-white/10 transition-colors"
                            >
                                <Text className='block '>Step
                                    <Text className='text-lg italic font-bold text-black'>
                                        {tag}/4
                                    </Text>
                                </Text>
                                <Text>{subtitle}</Text>
                            </View>
                        </View>
                    </View>
                </View>
                <View
                    style={{ height: `${totalHeight}px` }}
                    className=""></View>
            </>
            <View style={{ fontFamily: 'Songti' }} className=''>
                {children}
            </View>
        </View>
    )
}

export default SectionContainer 
