import { View, Text, Button } from '@tarojs/components'
import { useState } from 'react'

interface Chapter2Props {
	onComplete: (data: any) => void
	onBack?: () => void
	data?: any
}

const question = {
	id: 1,
	title: '您最常使用香氛的场景是？',
	options: ['办公室工作', '约会社交', '运动健身', '居家休闲']
}

export default function Chapter2({ onComplete, onBack, data }: Chapter2Props) {
	const [selectedAnswer, setSelectedAnswer] = useState<number | null>(data || null)

	const handleAnswer = (optionIndex: number) => {
		setSelectedAnswer(optionIndex)
		// 直接完成章节
		onComplete({ [question.id]: optionIndex })
	}

	return (
		<View className="space-y-8">
			{/* 问题头部 */}
			<View className="space-y-4">
				<Text className="text-center text-sm font-medium text-purple-600 bg-purple-50 px-4 py-2 rounded-full inline-block mx-auto">
					问题 1 / 1
				</Text>
				<Text className="text-center text-xl font-bold text-gray-800 leading-relaxed">
					{question.title}
				</Text>
			</View>

			{/* 选项列表 */}
			<View className="space-y-4">
				{question.options.map((option, index) => (
					<Button
						key={index}
						className={`w-full p-4 rounded-2xl border-2 transition-all duration-300 text-left ${
							selectedAnswer === index
								? 'border-purple-500 bg-purple-50 shadow-lg'
								: 'border-gray-200 bg-white hover:border-purple-300 hover:shadow-md'
						}`}
						onClick={() => handleAnswer(index)}
					>
						<Text className={`text-lg font-medium ${
							selectedAnswer === index ? 'text-purple-700' : 'text-gray-700'
						}`}>
							{option}
						</Text>
					</Button>
				))}
			</View>

			{/* 返回按钮 */}
			{onBack && (
				<View className="flex justify-center pt-4">
					<Button 
						className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
						onClick={onBack}
					>
						返回
					</Button>
				</View>
			)}
		</View>
	)
}
