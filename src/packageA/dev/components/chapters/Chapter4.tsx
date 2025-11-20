import { View, Text } from '@tarojs/components'
import { useState } from 'react'
import ChapterContain from './ChapterContain'
import { Button } from '@/components'
import CloudShape from '@/components/CloudShape'

interface Chapter4Props {
	onComplete: (data: any) => void
	data?: any
	onAnswerRecord?: (questionId: string, question: string, answer: string, selectedOption: string) => void
}

const question = {
	id: 4,
	title: '凭直觉，选三个词',
	words: [
		'寒星', '纱帘', '盛夏', '风铃',
		'丝绒', '月光', '橄榄', '松间',
		'荧幕', '群鸟', '雪原', '晨雾',
		'雨林', '竹林', '云端',
		'壁炉', '羽毛', '雾岛', '茶室'
	]
}


// 为每个词汇定义不同的颜色
const wordColors = [
	// 第一行：4个 - 温暖色调
	'#FFB3BA', '#FFDFBA', '#FFFFBA', '#BAFFC9',
	// 第二行：3个 - 柔和色调
	'#BAE1FF', '#FFB3D9', '#E8BAFF',
	// 第三行：4个 - 清新色调
	'#B3FFB3', '#FFE4B3', '#B3E6FF', '#F0B3FF',
	// 第四行：3个 - 深沉色调
	'#D4B3FF', '#B3D4FF', '#FFB3B3'
]
 
export default function Chapter4({ onComplete, data, onAnswerRecord }: Chapter4Props) {
	const [selectedWords, setSelectedWords] = useState<string[]>(data || [])

	const handleWordSelect = (word: string) => {
		if (selectedWords.includes(word)) {
			// 如果已选中，则取消选择
			setSelectedWords(selectedWords.filter(w => w !== word))
		} else if (selectedWords.length < 3) {
			// 如果未选中且未满3个，则添加
			setSelectedWords([...selectedWords, word])
		}
		// 如果已满3个且点击的是新词，则忽略
	}

	const handleComplete = () => {
		if (selectedWords.length === 3) {
			// 记录答题结果
			if (onAnswerRecord) {
				onAnswerRecord(
					`chapter4_${question.id}`,
					question.title,
					selectedWords.join(', '),
					`选择了3个词汇: ${selectedWords.join(', ')}`
				)
			}

			// 直接完成章节
			onComplete({ [question.id]: selectedWords })
		}
	}

	return (
		<ChapterContain className="bg-white relative overflow-hidden">
			{/* 进度指示器 */}
			<View className="flex flex-col items-start relative" style={{ zIndex: 1 }}>
				<Text className="text-center text-sm font-medium text-black">
					4/4
				</Text>
				<Text className="text-3xl font-bold text-black leading-relaxed">
					{question.title}
				</Text>
			</View>

			{/* 词汇选择区域 */}
			<View className="flex-1 px-4">
				<View className="flex flex-col gap-2 flex-1">
					<View className="flex flex-col gap-1 mt-10 flex-1">
						{/* 第一行：4个 */}
						<View className="flex justify-center gap-2">
							{question.words.slice(0, 4).map((word, index) => (
								<View
									key={index}
									className="text-center relative cursor-pointer w-20 h-20"
									style={{
										transform: selectedWords.includes(word) ? 'scale(1.1)' : 'scale(1)',
										transition: 'transform 0.3s ease-out'
									}}
									onClick={() => handleWordSelect(word)}
								>
									<CloudShape
										width={80}
										height={80}
										textColor={selectedWords.includes(word) ? '#7C3AED' : '#374151'}
										color={selectedWords.includes(word) ? wordColors[index] : '#E2E8F0'}
										className="w-full h-full transition-all duration-300"
									>
										{word}
									</CloudShape>
								</View>
							))}
						</View>

						{/* 第二行：3个 */}
						<View className="flex justify-center gap-2">
							{question.words.slice(4, 7).map((word, index) => (
								<View
									key={index + 4}
									className="text-center relative cursor-pointer w-20 h-20"
									style={{
										transform: selectedWords.includes(word) ? 'scale(1.1)' : 'scale(1)',
										transition: 'transform 0.3s ease-out'
									}}
									onClick={() => handleWordSelect(word)}
								>
									<CloudShape
										width={80}
										height={80}
										textColor={selectedWords.includes(word) ? '#7C3AED' : '#374151'}
										color={selectedWords.includes(word) ? wordColors[index + 4] : '#E2E8F0'}
										className="w-full h-full transition-all duration-300"
									>
										{word}
									</CloudShape>
								</View>
							))}
						</View>

						{/* 第三行：4个 */}
						<View className="flex justify-center gap-2">
							{question.words.slice(7, 11).map((word, index) => (
								<View
									key={index + 7}
									className="text-center relative cursor-pointer w-20 h-20"
									style={{
										transform: selectedWords.includes(word) ? 'scale(1.1)' : 'scale(1)',
										transition: 'transform 0.3s ease-out'
									}}
									onClick={() => handleWordSelect(word)}
								>
									<CloudShape
										width={80}
										height={80}
										textColor={selectedWords.includes(word) ? '#7C3AED' : '#374151'}
										color={selectedWords.includes(word) ? wordColors[index + 7] : '#E2E8F0'}
										className="w-full h-full transition-all duration-300"
									>
										{word}
									</CloudShape>
								</View>
							))}
						</View>

						{/* 第四行：3个 */}
						<View className="flex justify-center gap-2">
							{question.words.slice(11, 14).map((word, index) => (
								<View
									key={index + 11}
									className="text-center relative cursor-pointer w-20 h-20"
									style={{
										transform: selectedWords.includes(word) ? 'scale(1.1)' : 'scale(1)',
										transition: 'transform 0.3s ease-out'
									}}
									onClick={() => handleWordSelect(word)}
								>
									<CloudShape
										width={80}
										height={80}
										textColor={selectedWords.includes(word) ? '#7C3AED' : '#374151'}
										color={selectedWords.includes(word) ? wordColors[index + 11] : '#E2E8F0'}
										className="w-full h-full transition-all duration-300"
									>
										{word}
									</CloudShape>
								</View>
							))}
						</View>
					</View>
				</View>
			</View>

			{/* 确认按钮 */}
			<View className="px-4 pb-6 mt-auto">
				<Button
					onClick={handleComplete}
					disabled={selectedWords.length !== 3}
					className={`transition-all duration-300 ${selectedWords.length === 3 ? 'scale-105 shadow-lg' : ''}`}
				>
					选好了 ({selectedWords.length}/3)
				</Button>
			</View>
		</ChapterContain>
	)
}
