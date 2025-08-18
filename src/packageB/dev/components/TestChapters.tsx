import { View, Text } from '@tarojs/components'
import { useState } from 'react'
import { Chapter1, Chapter2, Chapter3, Chapter4, Chapter5 } from './chapters'

interface TestChaptersProps {
	testData?: any
	onComplete: (data: any) => void
	onAnswerRecord?: (questionId: string, question: string, answer: string, selectedOption: string) => void
}

export interface ChapterData {
	chapter1?: any
	chapter2?: any
	chapter3?: any
	chapter4?: any
	chapter5?: any
}

export default function TestChapters({ testData, onComplete, onAnswerRecord }: TestChaptersProps) {
	const [currentChapter, setCurrentChapter] = useState(1)
	const [chapterData, setChapterData] = useState<ChapterData>(testData || {})
	// 动画相关状态 
	const [isTransitioning, setIsTransitioning] = useState(false)
	const [transitionDirection, setTransitionDirection] = useState<'up' | 'down'>('up')
	const [nextChapter, setNextChapter] = useState<number | null>(null)
	const [enterActive, setEnterActive] = useState(false)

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
			data: chapterData[`chapter${index}` as keyof ChapterData],
			onAnswerRecord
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

	return (
		<View className="relative h-screen overflow-hidden">
			{/* 当前章节面板 */}
			<View className="h-screen w-full">
				{renderChapterByIndex(currentChapter)}
			</View>

			{/* 即将进入的面板 */}
			{isTransitioning && nextChapter !== null && (
				<View
					className={
						`absolute inset-0 h-screen w-full transition-transform duration-300 ease-out transform ${enterActive
							? 'translate-y-0'
							: (transitionDirection === 'up' ? 'translate-y-full' : '-translate-y-full')
						}`
					}
				>
					{renderChapterByIndex(nextChapter)}
				</View>
			)}
		</View>
	)
}
