import { View, Text } from '@tarojs/components'
import { useState, useEffect, useRef } from 'react'
import { Chapter1, Chapter2, Chapter3, Chapter4 /* , Chapter5 */ } from './chapters'
import { trackEvent } from '@/business/actions/api'
import { changeLightEffect } from '@/business/actions/api_ll'
import { ExperienceType } from '../index'

interface TestChaptersProps {
	experienceType?: ExperienceType | null
	testData?: any
	onComplete: (data: any) => void
	onAnswerRecord?: (questionId: string, question: string, answer: string, selectedOption: string) => void
}

export interface ChapterData {
	chapter1?: any
	chapter2?: any
	chapter3?: any
	chapter4?: any
	// chapte3r5?: any
}

export default function TestChapters({ experienceType, testData, onComplete, onAnswerRecord }: TestChaptersProps) {
	const [currentChapter, setCurrentChapter] = useState(1)
	const [chapterData, setChapterData] = useState<ChapterData>(testData || {})
	// 黑幕过渡相关状态 
	const [isTransitioning, setIsTransitioning] = useState(false)
	const [nextChapter, setNextChapter] = useState<number | null>(null)
	const [showNextChapterPanel, setShowNextChapterPanel] = useState(false)
	const [fadeOut, setFadeOut] = useState(false)
	const [fadeIn, setFadeIn] = useState(false)
	const [transitionKeyword, setTransitionKeyword] = useState<string>('')
	const [showKeywords, setShowKeywords] = useState(false)
	const [maskOpacity, setMaskOpacity] = useState(0)
	const [bottleScale, setBottleScale] = useState(0)

	// 使用useRef记录已经发送过日志的章节，避免重复发送
	const loggedChapters = useRef<Set<number>>(new Set())

	// 当currentChapter变化时，更新testData中的currentChapter信息
	useEffect(() => {
		if (testData) {
			testData.currentChapter = currentChapter
		}
	}, [currentChapter, testData])

	// 当章节切换时记录日志（确保每个章节只记录一次）
	useEffect(() => {
		// 如果这个章节已经记录过日志，则跳过
		if (loggedChapters.current.has(currentChapter)) {
			return
		}

		// 获取当前题目的详细信息
		const chapterNames = ['第一题', '第二题', '第三题', '第四题' /* , '第五题' */]
		const chapterTitles = [
			'今天的心情更像哪个\n季节?',
			'你理想中的香气更偏向：',
			'当你走进一片未知的花园时，你更愿意追随哪一条小径？',
			'凭直觉，选三个词'
			// , '选择你感受到的画面'
		]

		const currentChapterName = chapterNames[currentChapter - 1] || '未知题目'
		const currentChapterTitle = chapterTitles[currentChapter - 1] || '未知题目'

		// 记录日志
		trackEvent(`开始答题-${currentChapterName}`, {
			pagePath: '/pages/dev/index',
			eventProperties: {
				environment: process.env.NODE_ENV || 'unknown',
				platform: process.env.TARO_ENV || 'unknown',
				from_step: 'test-chapters',
				to_step: 'test-chapters',
				step_duration_ms: 0,
				step_start_time: new Date().toISOString(),
				step_end_time: new Date().toISOString(),

				// 题目信息
				chapter_number: currentChapter,
				chapter_name: currentChapterName,
				chapter_title: currentChapterTitle,
				total_chapters: 4, // 5

				// 测试进度
				completed_chapters: Object.keys(chapterData).filter(key => chapterData[key as keyof ChapterData] !== undefined).length,
				test_progress: `${Object.keys(chapterData).filter(key => chapterData[key as keyof ChapterData] !== undefined).length}/4` // /5
			}
		})

		// 标记这个章节已经记录过日志
		loggedChapters.current.add(currentChapter)

		console.log(`已记录第${currentChapter}题日志，已记录章节:`, Array.from(loggedChapters.current))
	}, [currentChapter]) // 只依赖currentChapter，移除其他依赖项

	// 生成过渡关键词的函数
	const generateTransitionKeywords = (fromChapter: number, toChapter: number) => {
		const keywordsMap: { [key: number]: string } = {
			1: '个性',
			2: '场景',
			3: '香调',
			4: '情感',
			5: '定制'
		}

		// 返回当前章节的关键词
		return keywordsMap[fromChapter] || '分析'
	}

	const startTransition = (target: number) => {
		if (isTransitioning) return

		// 生成过渡关键词
		const keyword = generateTransitionKeywords(currentChapter, target)
		setTransitionKeyword(keyword)

		setNextChapter(target)
		setIsTransitioning(true)

		// 第一阶段：淡出当前页面
		setFadeOut(true)

		// 第二阶段：开始蒙版动画
		setTimeout(() => {
			setMaskOpacity(1)
			setBottleScale(1)
		}, 150)

		// 在蒙版基本盖住画面后再挂载下一题面板，避免首次渲染导致的卡顿肉眼可见
		setTimeout(() => {
			setShowNextChapterPanel(true)
		}, 250)

		// 第三阶段：显示关键词
		setTimeout(() => {
			setShowKeywords(true)
		}, 400)

		// 第四阶段：开始淡出蒙版
		setTimeout(() => {
			setMaskOpacity(0)
			setBottleScale(0)
		}, 900)

		// 第五阶段：切换章节并开始淡入
		setTimeout(() => {
			setCurrentChapter(target)
			setFadeOut(false)
			setShowKeywords(false)
			setFadeIn(true)

			// 第六阶段：完成过渡
			setTimeout(() => {
				setIsTransitioning(false)
				setFadeIn(false)
				setNextChapter(null)
				setShowNextChapterPanel(false)
				setTransitionKeyword('')
			}, 400)
		}, 1200)
	}

	const handleChapterComplete = (chapterNumber: number, data: any) => {
		const newData = { ...chapterData }
		newData[`chapter${chapterNumber}` as keyof ChapterData] = data
		setChapterData(newData)

		if (chapterNumber < 4) { // 5
			startTransition(chapterNumber + 1)
		} else {
			// 所有章节完成
			onComplete(newData)
		}
	}

	const handleChapterBack = () => {
		if (currentChapter > 1 && !isTransitioning) {
			startTransition(currentChapter - 1)
		}
	}

	const renderChapterByIndex = (index: number) => {
		if (experienceType === 'onsite') {
			// changeLightEffect(index)
		}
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
			// case 5:
			// 	return <Chapter5 {...commonProps} />
			default:
				return <Chapter1 {...commonProps} />
		}
	}

	return (
		<View className="relative h-screen overflow-hidden">
			{/* 当前章节面板 */}
			<View className={`h-screen w-full transition-opacity duration-300 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
				{renderChapterByIndex(currentChapter)}
			</View>

			{/* 黑幕遮罩 */}
			{isTransitioning && (
				<View className="absolute inset-0 h-screen w-full z-50">
					{/* 香水瓶蒙版背景 */}
					<View
						className="absolute inset-0 bg-black transition-opacity duration-1000"
						style={{ opacity: maskOpacity }}
					/>

					{/* 香水瓶形状蒙版 */}
					<View className="absolute inset-0 flex items-center justify-center">
						<View
							className="relative transition-all duration-1000 ease-in-out"
							style={{
								width: '200px',
								height: '320px',
								transform: `scale(${bottleScale})`,
								opacity: maskOpacity
							}}
						>
							{/* 香水瓶瓶颈 */}
							<View
								className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-16 bg-black"
								style={{
									borderRadius: '8px 8px 0 0'
								}}
							/>

							{/* 香水瓶瓶身 */}
							<View
								className="absolute top-16 left-1/2 transform -translate-x-1/2 w-32 h-48 bg-black"
								style={{
									borderRadius: '16px 16px 8px 8px'
								}}
							/>

							{/* 香水瓶瓶底 */}
							<View
								className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-40 h-8 bg-black"
								style={{
									borderRadius: '0 0 20px 20px'
								}}
							/>
						</View>
					</View>

					{/* 过渡关键词显示 */}
					{showKeywords && (
						<View className="absolute inset-0 flex items-center justify-center">
							<View className="flex flex-col items-center">
								{transitionKeyword.split('').map((char, index) => (
									<Text
										key={index}
										className="text-white text-3xl font-medium animate-fade-in-up"
										style={{
											animationDelay: `${index * 100}ms`
										}}
									>
										{char}
									</Text>
								))}
							</View>
						</View>
					)}
				</View>
			)}

			{/* 即将进入的面板 */}
			{isTransitioning && nextChapter !== null && showNextChapterPanel && (
				<View
					className={`absolute inset-0 h-screen w-full transition-opacity duration-300 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}
				>
					{renderChapterByIndex(nextChapter)}
				</View>
			)}
		</View>
	)
}