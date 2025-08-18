import { View, Text, Button, Image } from '@tarojs/components'
import { useState } from 'react'
import { chapter1Img } from '@/data/imgUrl'
import ChapterContain from './ChapterContain'

interface Chapter1Props {
	onComplete: (data: any) => void
	data?: any
	onAnswerRecord?: (questionId: string, question: string, answer: string, selectedOption: string) => void
}

const question = {
	id: 1,
	title: '今天的心情更像哪个季节?',
	options: [
		{
			name: '春',
			description: '万物复苏,唤醒感官',
			image: chapter1Img.chun
		},
		{
			name: '夏',
			description: '明亮热烈,阳光洒落肌肤',
			image: chapter1Img.xia
		},
		{
			name: '秋',
			description: '风吹落叶般静谧温柔',
			image: chapter1Img.qiu
		},
		{
			name: '冬',
			description: '初雪覆盖天地',
			image: chapter1Img.dong
		}
	]
}

export default function Chapter1({ onComplete, data, onAnswerRecord }: Chapter1Props) {
	const [selectedAnswer, setSelectedAnswer] = useState<number | null>(data || null)

	const handleAnswer = (optionIndex: number) => {
		setSelectedAnswer(optionIndex)
		
		// 记录答题结果
		if (onAnswerRecord) {
			const selectedOption = question.options[optionIndex]
			onAnswerRecord(
				`chapter1_${question.id}`,
				question.title,
				selectedOption.name,
				selectedOption.description
			)
		}
		
		// 直接完成章节
		onComplete({ [question.id]: optionIndex })
	}

	return (
		<ChapterContain className="">
			{/* 问题头部 */}
			<View className="space-y-4 flex flex-col items-start">
				<Text className="text-center text-sm font-medium text-black">
					1/5
				</Text>
				<Text className="text-center text-2xl font-bold text-black leading-relaxed">
					{question.title}
				</Text>
			</View>

			{/* 季节选项卡片网格 */}
			<View className="grid grid-cols-2 gap-4">
				{question.options.map((option, index) => (
					<View
						key={index}
						className={`relative h-48 rounded-t-full overflow-hidden transition-all duration-300`}
						onClick={() => handleAnswer(index)}
					>
						{/* 背景图片 */}
						<Image
							src={option.image}
							className="absolute inset-0 w-full h-full object-cover blur-sm"
							mode="aspectFill"
						/>

						{/* 遮罩层 */}
						<View className="absolute inset-0 bg-black bg-opacity-30" />

						{/* 内容容器 */}
						<View className="absolute inset-0 flex flex-col justify-between p-2">
							{/* 季节名称 - 居中 */}
							<View className="flex-1 flex items-center justify-center">
								<Text className="text-4xl font-bold text-white">
									{option.name}
								</Text>
							</View>
							
							{/* 描述文本 - 底部 */}
							<Text className="text-xs text-center text-white leading-relaxed">
								{option.description}
							</Text>
						</View>
					</View>
				))}
			</View>
		</ChapterContain>
	)
}
