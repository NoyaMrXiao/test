import { View, Text } from '@tarojs/components'
import { useState } from 'react'
import Chapter1 from './chapters/Chapter1'
import Chapter2 from './chapters/Chapter2'
import Chapter3 from './chapters/Chapter3'
import Chapter4 from './chapters/Chapter4'
import Chapter5 from './chapters/Chapter5'

interface TestChaptersProps {
	testData?: any
	onComplete: (data: any) => void
}

export interface ChapterData {
	chapter1?: any
	chapter2?: any
	chapter3?: any
	chapter4?: any
	chapter5?: any
}

export default function TestChapters({ testData, onComplete }: TestChaptersProps) {
	const [currentChapter, setCurrentChapter] = useState(1)
	const [chapterData, setChapterData] = useState<ChapterData>(testData || {})

	const chapterNames = [
		'个人偏好',
		'使用场景', 
		'香调喜好',
		'强度偏好',
		'个性特征'
	]

	const handleChapterComplete = (chapterNumber: number, data: any) => {
		const newData = { ...chapterData }
		newData[`chapter${chapterNumber}` as keyof ChapterData] = data
		setChapterData(newData)

		if (chapterNumber < 5) {
			setCurrentChapter(chapterNumber + 1)
		} else {
			// 所有章节完成
			onComplete(newData)
		}
	}

	const handleChapterBack = () => {
		if (currentChapter > 1) {
			setCurrentChapter(currentChapter - 1)
		}
	}

	const renderCurrentChapter = () => {
		const commonProps = {
			onComplete: (data: any) => handleChapterComplete(currentChapter, data),
			onBack: currentChapter > 1 ? handleChapterBack : undefined,
			data: chapterData[`chapter${currentChapter}` as keyof ChapterData]
		}

		switch (currentChapter) {
			case 1:
				return <Chapter1 {...commonProps} />
			case 2:
				return <Chapter2 {...commonProps} />
			case 3:
				return <Chapter3 {...commonProps} />
			case 4:
				return <Chapter4 {...commonProps} />
			case 5:
				return <Chapter5 {...commonProps} />
			default:
				return <Chapter1 {...commonProps} />
		}
	}

	return (
		<View className="flex flex-col min-h-screen">
			{/* 章节头部 */}
			<View className="bg-white shadow-sm px-6 py-4">
				<View className="max-w-md mx-auto space-y-3">
					<View className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
						<View 
							className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500 ease-out rounded-full" 
							style={{ width: `${(currentChapter / 5) * 100}%` }}
						/>
					</View>
					<Text className="text-center text-sm font-medium text-gray-600">
						{currentChapter} / 5
					</Text>
				</View>
			</View>

			{/* 章节标题 */}
			<View className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-6">
				<View className="max-w-md mx-auto">
					<Text className="text-center text-xl font-bold text-white">
						第{currentChapter}章：{chapterNames[currentChapter - 1]}
					</Text>
				</View>
			</View>

			{/* 章节内容 */}
			<View className="flex-1 px-6 py-6">
				<View className="max-w-md mx-auto">
					{renderCurrentChapter()}
				</View>
			</View>
		</View>
	)
}
