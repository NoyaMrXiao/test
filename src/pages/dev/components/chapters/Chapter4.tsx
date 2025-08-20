import { View, Text } from '@tarojs/components'
import { useState, useEffect } from 'react'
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
	subtitle: '让我为你写一首诗',
	words: [
		'花园', '街灯', '夏日', '星空',
		'丝绒', '钟楼', '旷野',
		'荧幕', '群鸟', '雪原', '晨雾',
		'草原', '海洋', '云端',
		'锦缎', '白马', '战鼓', '极光'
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
	const [showResult, setShowResult] = useState(false)
	const [resultVisible, setResultVisible] = useState(false)
	const [showPoem, setShowPoem] = useState(false)
	const [displayedPoem, setDisplayedPoem] = useState('')
	const [currentCharIndex, setCurrentCharIndex] = useState(0)

	// 打印机效果
	useEffect(() => {
		if (showPoem && selectedWords.length === 3) {
			const fullPoem = `在${selectedWords[0]}的深处，\n${selectedWords[1]}照亮了夜晚，\n${selectedWords[2]}诉说着永恒的故事。`

			if (currentCharIndex < fullPoem.length) {
				const timer = setTimeout(() => {
					setDisplayedPoem(fullPoem.slice(0, currentCharIndex + 1))
					setCurrentCharIndex(prev => prev + 1)
				}, 100) // 每100ms显示一个字符

				return () => clearTimeout(timer)
			}
		}
	}, [showPoem, currentCharIndex, selectedWords])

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

			// 显示结果页面
			setShowResult(true)
			setResultVisible(true)

			// 开始诗歌动画
			setShowPoem(true)
			setCurrentCharIndex(0)
			setDisplayedPoem('')
		}
	}

	// 处理点击屏幕进行下一步
	const handleScreenClick = () => {
		if (showPoem && currentCharIndex >= (selectedWords.length === 3 ? `在${selectedWords[0]}的深处，\n${selectedWords[1]}照亮了夜晚，\n${selectedWords[2]}诉说着永恒的故事。`.length : 0)) {
			onComplete({ [question.id]: selectedWords })
		}
	}

	// 结果展示组件
	const ResultDisplay = () => (
		<View className={`absolute inset-0 bg-white z-50 flex flex-col items-center justify-center fade-in ${resultVisible ? 'opacity-100' : 'opacity-0'}`} onClick={handleScreenClick}>
			{/* 标题动画 */}
			<View className={`text-center mb-8 fade-in-up ${resultVisible ? 'opacity-100' : 'opacity-0'}`}>
				<Text className="text-2xl block font-bold text-gray-800 mb-2">
					为你写的诗
				</Text>
				<Text className="text-base text-gray-600">
					基于你的选择创作
				</Text>
			</View>

			{/* 内容区域 */}
			<View className="flex flex-col items-center justify-center mb-8 w-full">
				<View className={`text-center fade-in-up ${showPoem ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
					<Text className="text-lg text-gray-800 leading-relaxed text-center whitespace-pre-line">
						{displayedPoem}
						{/* 打印机光标效果 */}
						{currentCharIndex < (selectedWords.length === 3 ? `在${selectedWords[0]}的深处，\n${selectedWords[1]}照亮了夜晚，\n${selectedWords[2]}诉说着永恒的故事。`.length : 0) && (
							<Text className="text-purple-600 animate-pulse">|</Text>
						)}
					</Text>
				</View>
			</View>

			{/* 点击提示 - 只在诗歌完全显示后出现 */}
			{showPoem && currentCharIndex >= (selectedWords.length === 3 ? `在${selectedWords[0]}的深处，\n${selectedWords[1]}照亮了夜晚，\n${selectedWords[2]}诉说着永恒的故事。`.length : 0) && (
				<View className={`mt-8 fade-in-up ${resultVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.5s' }}>
					<Text className="text-sm text-purple-600 text-center">
						点击屏幕继续
					</Text>
					<View className="flex justify-center mt-2">
						<View className="w-1 h-1 bg-purple-400 rounded-full animate-pulse" />
					</View>
				</View>
			)}
		</View>
	)

	return (
		<ChapterContain className="bg-white relative overflow-hidden">
			{/* 结果展示 */}
			{showResult ? <ResultDisplay /> : (
				<>
					{/* 进度指示器 */}
					<View className="flex flex-col items-start relative fade-in-up" style={{ zIndex: 1 }}>
						<Text className="text-center text-sm font-medium text-black">
							4/5
						</Text>
						<Text className="text-4xl font-bold text-black leading-relaxed">
							{question.title}
						</Text>
						<Text className="text-base text-gray-600 block mt-2">
							{question.subtitle}
						</Text>
					</View>

					{/* 词汇选择区域 */}
					<View className="flex-1 px-4 fade-in-up" style={{ animationDelay: '0.2s' }}>
						<View className="flex flex-col gap-2 flex-1">
							<View className="flex flex-col gap-1 mt-10 flex-1">
								{/* 第一行：4个 */}
								<View className="flex justify-center gap-2">
									{question.words.slice(0, 4).map((word, index) => (
										<View
											key={index}
											className="text-center relative cursor-pointer w-20 h-20 fade-in-up"
											style={{
												animationDelay: `${0.3 + index * 0.1}s`,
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
											className="text-center relative cursor-pointer w-20 h-20 fade-in-up"
											style={{
												animationDelay: `${0.7 + index * 0.1}s`,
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
											className="text-center relative cursor-pointer w-20 h-20 fade-in-up"
											style={{
												animationDelay: `${1.0 + index * 0.1}s`,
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
											className="text-center relative cursor-pointer w-20 h-20 fade-in-up"
											style={{
												animationDelay: `${1.4 + index * 0.1}s`,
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
					<View className="px-4 pb-6 fade-in-up mt-auto" style={{ animationDelay: '0.4s' }}>
						<Button
							onClick={handleComplete}
							disabled={selectedWords.length !== 3}
							className={`transition-all duration-300 ${selectedWords.length === 3 ? 'scale-105 shadow-lg' : ''}`}
						>
							选好了 ({selectedWords.length}/3)
						</Button>
					</View>
				</>
			)}

		</ChapterContain>
	)
}
