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
	options: [
		{
			text: '花瓣飘落、温柔迷人的氛围',
			image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/%E5%88%86%E4%BA%AB%E5%B0%81%E9%9D%A2/1.png'
		},
		{
			text: '光影洒落、清新明亮的草木意象',
			image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/%E5%88%86%E4%BA%AB%E5%B0%81%E9%9D%A2/2.png'
		}
	]
}

export default function Chapter3({ onComplete, data, onAnswerRecord }: Chapter3Props) {
	const [selectedAnswer, setSelectedAnswer] = useState<number | null>(data !== undefined ? data : null)

	const handleAnswer = (optionIndex: number) => {
		setSelectedAnswer(optionIndex)
		
		// 记录答题结果
		if (onAnswerRecord) {
			const selectedOption = question.options[optionIndex].text
			onAnswerRecord(
				`chapter3_${question.id}`,
				question.title,
				selectedOption,
				selectedOption
			)
		}
		
		// 延迟后直接跳转到下一题
		setTimeout(() => {
			onComplete({ [question.id]: optionIndex })
		}, 600)
	}

	return (
		<ChapterContain className="relative overflow-hidden">
			{/* 标题 */}
			<View className="space-y-4 flex flex-col items-start px-6 relative" style={{ zIndex: 1 }}>
				<Text className="text-center text-sm font-medium text-black">3/4</Text>
				<Text className="text-left text-2xl font-bold text-black leading-relaxed">
					{question.title}
				</Text>
			</View>

			{/* 选项列表 - 左右布局 */}
			<View className="flex-1 flex flex-row justify-center items-center px-4 gap-4 relative" style={{ zIndex: 1 }}>
				{question.options.map((option, index) => (
					<View
						key={index}
						className={`flex-1 rounded-2xl overflow-hidden transition-all ${
							selectedAnswer === index 
								? 'ring-4 ring-purple-500 shadow-2xl scale-105' 
								: 'shadow-lg'
						}`}
						onTap={() => handleAnswer(index)}
					>
						{/* 图片 */}
						<View className="relative" style={{ height: '400px' }}>
							<Image
								src={option.image}
								className="w-full h-full"
								mode="aspectFill"
							/>
							{/* 遮罩层 */}
							<View className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
							
							{/* 选中标记 */}
							{selectedAnswer === index && (
								<View className="absolute top-4 right-4 bg-purple-500 rounded-full w-10 h-10 flex items-center justify-center">
									<Text className="text-white text-xl">✓</Text>
								</View>
							)}
							
							{/* 描述文字覆盖在图片上 */}
							<View className="absolute bottom-0 left-0 right-0 p-4">
								<Text className={`text-sm font-medium text-white text-center leading-relaxed ${
									selectedAnswer === index ? 'font-bold' : ''
								}`}>
									{option.text}
								</Text>
							</View>
						</View>
					</View>
				))}
			</View>

			{/* 提示文字 */}
			<View className="flex flex-col items-center pb-8 px-6 relative" style={{ zIndex: 1 }}>
				<Text className="text-sm text-gray-600 text-center">点击图片做出选择</Text>
			</View>
		</ChapterContain>
	)
}
