import { View, Text, Image } from '@tarojs/components'
import { useState } from 'react'
import ChapterContain from './ChapterContain'

interface Chapter3Props {
	onComplete: (data: any) => void
	data?: any
	onAnswerRecord?: (questionId: string, question: string, answer: string, selectedOption: string) => void
}

const question = {
	id: 3,
	title: '当你走进一片未知的花园时，你更愿意追随哪一条小径？',
	options: ['光影洒落、清新明亮的草木意象', '花瓣飘落、温柔迷人的氛围']
}

export default function Chapter3({ onComplete, data, onAnswerRecord }: Chapter3Props) {
	const [selectedAnswer, setSelectedAnswer] = useState<number | null>(data || null)

	const handleAnswer = (optionIndex: number) => {
		setSelectedAnswer(optionIndex)
		
		// 记录答题结果
		if (onAnswerRecord) {
			const selectedOption = question.options[optionIndex]
			onAnswerRecord(
				`chapter3_${question.id}`,
				question.title,
				selectedOption,
				selectedOption
			)
		}
		
		// 延迟完成章节，让用户看到选中效果和背景铺满动画
		setTimeout(() => {
			onComplete({ [question.id]: optionIndex })
		}, 1500)
	}

	return (
		<ChapterContain className="relative overflow-hidden">
			{/* 背景图片层 */}
			<View className="absolute inset-0">
				{/* 左侧背景图片 */}
				<View 
					className="absolute left-0 top-0 h-full"
					style={{ 
						width: selectedAnswer === 0 ? '100%' : selectedAnswer === 1 ? '0%' : '50%',
						transition: 'width 0.8s ease-out'
					}}
				>
					<Image
						src="https://odefonts.oss-cn-shanghai.aliyuncs.com/static/%E5%88%86%E4%BA%AB%E5%B0%81%E9%9D%A2/1.png"
						className="w-full h-full object-cover"
						mode="aspectFill"
					/>
				</View>
				
				{/* 右侧背景图片 */}
				<View 
					className="absolute top-0 h-full"
					style={{ 
						width: selectedAnswer === 1 ? '100%' : selectedAnswer === 0 ? '0%' : '50%',
						left: selectedAnswer === 1 ? '0%' : selectedAnswer === 0 ? '100%' : '50%',
						transition: 'width 0.8s ease-out, left 0.8s ease-out'
					}}
				>
					<Image
						src="https://odefonts.oss-cn-shanghai.aliyuncs.com/static/%E5%88%86%E4%BA%AB%E5%B0%81%E9%9D%A2/2.png"
						className="w-full h-full object-cover"
						mode="aspectFill"
					/>
				</View>
				
				{/* 遮罩层 */}
				<View className="absolute inset-0 bg-black bg-opacity-30" />
			</View>

			{/* 点击区域层 */}
			{selectedAnswer === null && (
				<View className="absolute inset-0 z-40">
					{/* 左侧点击区域 */}
					<View 
						className="absolute left-0 top-0 h-full w-1/2 flex items-center justify-center"
						onTap={() => handleAnswer(0)}
					>
						{/* 左侧点击提示 */}
						<View className="bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-full border border-white border-opacity-30">
							<Text className="text-white text-sm font-medium">点击左侧图片</Text>
						</View>
					</View>
					
					{/* 右侧点击区域 */}
					<View 
						className="absolute right-0 top-0 h-full w-1/2 flex items-center justify-center"
						onTap={() => handleAnswer(1)}
					>
						{/* 右侧点击提示 */}
						<View className="bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-full border border-white border-opacity-30">
							<Text className="text-white text-sm font-medium">点击右侧图片</Text>
						</View>
					</View>
				</View>
			)}

			{/* 进度指示器 */}
			<View className={`relative z-10 pt-8 pl-6 ${selectedAnswer === null ? 'opacity-100' : 'opacity-0'}`}>
				<Text className="text-sm font-medium text-white">
					3/5
				</Text>
			</View>

			{/* 故事文本 */}
			<View className="flex flex-col justify-center relative z-10 px-6">
				<View className={`text-center mb-16 ${selectedAnswer === null ? 'opacity-100' : 'opacity-0'}`}>
					<Text className="text-white text-2xl font-medium leading-relaxed drop-shadow-lg">
						当你走进一片未知的花园时
					</Text>
					<Text className="text-white text-2xl font-medium leading-relaxed block mt-3 drop-shadow-lg">
						你更愿意追随哪一条小径？
					</Text>
					
					{/* 操作提示 */}
					<View className="mt-6 bg-white bg-opacity-20 backdrop-blur-sm px-6 py-3 rounded-full border border-white border-opacity-30 inline-block mx-auto">
						<Text className="text-white text-sm font-medium">
							💡 点击下方图片做出选择
						</Text>
					</View>
				</View>
			</View>

			{/* 点击提示 */}
			<View className={`absolute bottom-20 left-0 right-0 z-30 ${selectedAnswer === null ? 'opacity-100' : 'opacity-0'}`}>
				<View className="flex justify-center items-center">
					<View className="flex flex-col items-center">
						{/* 增强的点击图标 */}
						<View className="w-12 h-12 bg-white bg-opacity-90 rounded-full flex items-center justify-center mb-3 shadow-lg animate-bounce">
							<Text className="text-gray-800 text-xl">👆</Text>
						</View>
						
						{/* 更明显的提示文字 */}
						<View className="bg-white bg-opacity-90 px-4 py-2 rounded-full shadow-lg">
							<Text className="text-gray-800 text-sm font-medium">点击图片选择</Text>
						</View>
						
						{/* 额外的视觉提示 */}
						<View className="mt-3 flex items-center gap-2">
							<View className="w-2 h-2 bg-white bg-opacity-80 rounded-full animate-pulse"></View>
							<View className="w-2 h-2 bg-white bg-opacity-80 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></View>
							<View className="w-2 h-2 bg-white bg-opacity-80 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></View>
						</View>
					</View>
				</View>
			</View>

			{/* 底部指示器 */}
			<View className={`flex justify-center pb-4 relative z-10 ${selectedAnswer === null ? 'opacity-100' : 'opacity-0'}`}>
				<View className="w-8 h-1 bg-white bg-opacity-60 rounded-full" />
			</View>
		</ChapterContain>
	)
}
