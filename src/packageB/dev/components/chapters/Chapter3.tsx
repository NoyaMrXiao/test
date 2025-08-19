import { View, Text, Image } from '@tarojs/components'
import { useState, useEffect } from 'react'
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
						className="absolute left-0 top-0 h-full w-1/2"
						onTap={() => handleAnswer(0)}
					/>
					
					{/* 右侧点击区域 */}
					<View 
						className="absolute right-0 top-0 h-full w-1/2"
						onTap={() => handleAnswer(1)}
					/>
				</View>
			)}

			{/* 进度指示器 */}
			<View className={`relative z-10 pt-8 pl-6 fade-in-up ${selectedAnswer === null ? 'opacity-100' : 'opacity-0'}`}>
				<Text className="text-sm font-medium text-white">
					3/5
				</Text>
			</View>

			{/* 故事文本 */}
			<View className="flex flex-col justify-center relative z-10 px-6">
				<View className={`text-center mb-16 fade-in-up ${selectedAnswer === null ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
					<Text className="text-white text-xl font-light leading-relaxed">
						当你走进一片未知的花园时
					</Text>
					<Text className="text-white text-xl font-light leading-relaxed block mt-3">
						你更愿意追随哪一条小径？
					</Text>
				</View>
			</View>

			{/* 点击提示 */}
			<View className={`absolute bottom-20 left-0 right-0 z-30 fade-in-up ${selectedAnswer === null ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
				<View className="flex justify-center items-center">
					<View className="flex flex-col items-center">
						<View className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-2">
							<Text className="text-white text-lg">👆</Text>
						</View>
						<Text className="text-white text-xs opacity-80">点击图片选择</Text>
					</View>
				</View>
			</View>

			{/* 底部指示器 */}
			<View className={`flex justify-center pb-4 relative z-10 fade-in-up ${selectedAnswer === null ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
				<View className="w-8 h-1 bg-white bg-opacity-60 rounded-full" />
			</View>
		</ChapterContain>
	)
}
