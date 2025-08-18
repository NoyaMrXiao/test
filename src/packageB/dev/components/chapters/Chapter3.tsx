import { View, Text, Button, Image } from '@tarojs/components'
import { useState } from 'react'
import ChapterContain from './ChapterContain'
import { chapter1Img } from '@/data/imgUrl'

interface Chapter3Props {
	onComplete: (data: any) => void
	data?: any
	onAnswerRecord?: (questionId: string, question: string, answer: string, selectedOption: string) => void
}

const question = {
	id: 3,
	title: '来到了湖边,你看到一只天鹅你认为它:',
	options: ['孤独', '自由']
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
		
		// 直接完成章节
		onComplete({ [question.id]: optionIndex })
	}

	return (
		<ChapterContain className="relative overflow-hidden">
			{/* 背景图片 - 天鹅湖 */}
			<View className="absolute inset-0">
				<Image
					src={chapter1Img.chapter3}
					className="w-full h-full object-cover"
					mode="aspectFill"
				/>
				{/* 遮罩层 */}
				<View className="absolute inset-0 bg-black bg-opacity-40" />
			</View>

			{/* 进度指示器 */}
			<View className="relative z-10 pt-8 pl-6">
				<Text className="text-sm font-medium text-white">
					3/5
				</Text>
			</View>

			{/* 故事文本 */}
			<View className="flex flex-col justify-center relative z-10 px-6">
				<View className="text-center mb-16">
					<Text className="text-white text-3xl font-light leading-relaxed">
						来到了湖边
					</Text>
					<Text className="text-white text-3xl font-light leading-relaxed block mt-3">
						你看到一只天鹅
					</Text>
					<Text className="text-white text-2xl font-medium leading-relaxed block mt-6">
						你认为它...
					</Text>
				</View>
			</View>


			{/* 选项区域 */}
			<View className="relative mt-auto z-10 px-6 pb-16">
				{/* 选项按钮 */}
				<View className="flex gap-4">
					{question.options.map((option, index) => (
						<Button
							key={index}
							className={`w-full py-4 rounded-2xl transition-all duration-300 text-center relative overflow-hidden`}
							style={{
								background: selectedAnswer === index 
									? 'rgba(255, 255, 255, 0.3)'
									: 'rgba(255, 255, 255, 0.18)',
								border: '1px solid rgba(255, 255, 255, 0.4)',
								backdropFilter: 'blur(15px)',
								boxShadow: selectedAnswer === index
									? '0 12px 40px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.5)'
									: '0 6px 20px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.3)'
							}}
							onClick={() => handleAnswer(index)}
						>
							{/* 玻璃高光效果 */}
							<View 
								className="absolute top-0 left-0 w-full h-1/2 rounded-t-2xl opacity-40"
								style={{
									background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.5), transparent)'
								}}
							/>
							<Text className={`text-xl font-semibold relative z-10 ${selectedAnswer === index ? 'text-white' : 'text-white'}`}>
								{option}
							</Text>
						</Button>
					))}
				</View>
			</View>

			{/* 底部指示器 */}
			<View className="flex justify-center pb-4 relative z-10">
				<View className="w-8 h-1 bg-white bg-opacity-60 rounded-full" />
			</View>
		</ChapterContain>
	)
}
