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
	// 动画相关状态
	const [isTransitioning, setIsTransitioning] = useState(false)
	const [transitionDirection, setTransitionDirection] = useState<'up' | 'down'>('up')
	const [nextChapter, setNextChapter] = useState<number | null>(null)
	const [enterActive, setEnterActive] = useState(false)

	const chapterNames = [
		'个人偏好',
		'使用场景', 
		'香调喜好',
		'强度偏好',
		'个性特征'
	]

	const startTransition = (direction: 'up' | 'down', target: number) => {
		if (isTransitioning) return
		setTransitionDirection(direction)
		setNextChapter(target)
		setIsTransitioning(true)
		// 下一帧启动进入动画
		setTimeout(() => setEnterActive(true), 20)
		// 动画结束后切换实际章节
		setTimeout(() => {
			setCurrentChapter(target)
			setIsTransitioning(false)
			setEnterActive(false)
			setNextChapter(null)
		}, 320)
	}

	const handleChapterComplete = (chapterNumber: number, data: any) => {
		const newData = { ...chapterData }
		newData[`chapter${chapterNumber}` as keyof ChapterData] = data
		setChapterData(newData)

		if (chapterNumber < 5) {
			startTransition('up', chapterNumber + 1)
		} else {
			// 所有章节完成
			onComplete(newData)
		}
	}

	const handleChapterBack = () => {
		if (currentChapter > 1 && !isTransitioning) {
			startTransition('down', currentChapter - 1)
		}
	}

	const renderChapterByIndex = (index: number) => {
		const commonProps = {
			onComplete: (data: any) => handleChapterComplete(index, data),
			onBack: index > 1 ? handleChapterBack : undefined,
			data: chapterData[`chapter${index}` as keyof ChapterData]
		}
		switch (index) {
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

	const renderPanelByIndex = (index: number) => {
		return (
			<View className="h-screen flex flex-col">
				{/* 章节头部 */}
				<View className="bg-white shadow-sm px-6 py-4">
					<View className="max-w-md mx-auto space-y-3">
						<View className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
							<View 
								className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500 ease-out rounded-full" 
								style={{ width: `${(index / 5) * 100}%` }}
							/>
						</View>
						<Text className="text-center text-sm font-medium text-gray-600">
							{index} / 5
						</Text>
					</View>
				</View>

				{/* 章节标题 */}
				<View className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-6">
					<View className="max-w-md mx-auto">
						<Text className="text-center text-xl font-bold text-white">
							第{index}章：{chapterNames[index - 1]}
						</Text>
					</View>
				</View>

				{/* 章节内容 */}
				<View className="flex-1 px-6 py-6">
					<View className="max-w-md mx-auto h-full">
						{renderChapterByIndex(index)}
					</View>
				</View>
			</View>
		)
	}

	return (
		<View className="relative h-screen overflow-hidden">
			{/* 当前面板（包含进度、标题与内容），整屏切换 */}
			<View
				className={
					`h-screen w-full transition-transform duration-300 ease-out transform ${
						isTransitioning
							? (transitionDirection === 'up' ? '-translate-y-full' : 'translate-y-full')
							: 'translate-y-0'
					}`
				}
			>
				{renderPanelByIndex(currentChapter)}
			</View>
			{/* 即将进入的面板 */}
			{isTransitioning && nextChapter !== null && (
				<View
					className={
						`absolute inset-0 h-screen w-full transition-transform duration-300 ease-out transform ${
							enterActive
								? 'translate-y-0'
								: (transitionDirection === 'up' ? 'translate-y-full' : '-translate-y-full')
						}`
					}
				>
					{renderPanelByIndex(nextChapter)}
				</View>
			)}
		</View>
	)
}
