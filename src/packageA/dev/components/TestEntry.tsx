import { View, Text, Image } from '@tarojs/components'
import { Button } from '@/components'
import { imgUrl } from '@/data/imgUrl'
import './TestEntry.css'
import { startQuestionnaire } from '@/business/actions/api_ll'
import Taro from '@tarojs/taro'

interface TestEntryProps {
	onStart: () => void
}

export default function TestEntry({ onStart }: TestEntryProps) {
	const handleStart = async () => {
		try {
			const res = await startQuestionnaire()
			if (res) {
				onStart()
			}else{
				Taro.showToast({
					title: '检测到有人正在使用该设备，请稍后再试',
					icon: 'none'
				})
			}

		} catch (error) {
			console.error('开始问卷失败:', error)
		}

	}

	return (
		<View className="h-screen text-white bg-[#623E9C] flex flex-col relative overflow-hidden">
			{/* 背景 */}
			<View className="absolute  mt-40 inset-0">
				<Image
					src={imgUrl.quizBg}
					mode="widthFix"
					className="absolute top-0 left-0 w-full bg-fade-in"
					style={{
						animationDelay: '0.1s'
					}}
				/>
			</View>

			{/* 主要内容区域 */}
			<View className="flex-1 flex flex-col justify-between relative z-10">
				{/* 标题区域 */}
				<View className="flex-col flex items-start px-6 py-16 gap-4">
					<View className="max-w-md mx-auto w-full fade-in-up" style={{
						animationDelay: '0s'
					}}>
						<Text className="block text-5xl font-bold tracking-tighter text-white mb-2 transform -rotate-2">
							不做大众味
						</Text>
						<Text className="block text-xl font-medium tracking-tighter text-white mb-2 transform -rotate-2">
							只要你的专属气息
						</Text>
					</View>
					{/* 补充说明区域 */}
					<View className="max-w-md flex flex-col gap-1 mx-auto w-full fade-in-up" style={{
						animationDelay: '0.3s'
					}}>
						<Text className="block text-base font-medium tracking-tighter text-white">
							· 几个直觉问题
						</Text>
						<Text className="block text-base font-medium tracking-tighter text-white">
							· AI读出你的香水密码
						</Text>
						<Text className="block text-base font-medium tracking-tighter text-white ">
							· 个性香调，即可生成
						</Text>
					</View>
				</View>

				{/* 底部按钮区域 */}
				<View className="px-6 py-10">
					<View className="max-w-md mx-auto w-full">
						{/* 按钮容器 */}
						<View className="relative fade-in-up" style={{
							animationDelay: '0.6s'
						}}>
							{/* 主按钮 */}
							<Button
								size="lg"
								className="bg-white text-[#623E9C] rounded-full"
								onClick={handleStart}
							>
								测出我的气味纬度
							</Button>
						</View>
						{/* 按钮下方文字 */}
						<View className="text-center text-sm text-white mt-4 fade-in" style={{
							animationDelay: '0.9s'
						}}>
							30秒，找到你的独一无二
						</View>
					</View>
				</View>
			</View>
		</View>
	)
}
