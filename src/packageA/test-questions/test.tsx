import React, { useState, useRef, useEffect } from 'react'
import { View, Text, Button, Input, Swiper, SwiperItem, Image } from '@tarojs/components'
import {
	TestResult,
} from './components'
import {
	questionFlowManager,
	type QuestionData
} from './data/pageData'
import { bottle } from '@/assets'

const AniPage: React.FC = () => {
	const [showResult, setShowResult] = useState(false)
	const [showOnboarding, setShowOnboarding] = useState(true)
	const [onboardingPhase, setOnboardingPhase] = useState<'enter' | 'idle' | 'exit'>('enter')
	const [userInput, setUserInput] = useState('')
	const [selectedOption, setSelectedOption] = useState<number | null>(null)
	const [animateSelected, setAnimateSelected] = useState(false)
	const [swiperCurrent, setSwiperCurrent] = useState(0)
	const [showOptions, setShowOptions] = useState(true)
	const [customAnswer, setCustomAnswer] = useState('')

	// 使用ref来保存选中的选项，确保在setTimeout中能正确访问
	const selectedOptionRef = useRef<number | null>(null)
	const swiperRef = useRef<any>(null)

	// 获取当前可用的问题列表（只包含已经确定的问题）
	const getAvailableQuestions = (): QuestionData[] => {
		// 获取问题流程管理器内部的questions数组
		return (questionFlowManager as any).questions || []
	}

	const availableQuestions = getAvailableQuestions()

	// 监听问题流程管理器的状态变化
	useEffect(() => {
		console.log('当前问题:', questionFlowManager.getCurrentQuestion())
		console.log('当前索引:', questionFlowManager.getCurrentIndex())
		console.log('问题总数:', questionFlowManager.getTotalQuestions())
	}, [])

	// 同步swiper当前索引与问题管理器索引
	useEffect(() => {
		const managerIndex = questionFlowManager.getCurrentIndex()
		if (managerIndex !== swiperCurrent) {
			setSwiperCurrent(managerIndex)
		}
	}, [availableQuestions.length, swiperCurrent])

	// Onboarding进入动画
	useEffect(() => {
		if (showOnboarding) {
			setOnboardingPhase('enter')
			setTimeout(() => {
				setOnboardingPhase('idle')
			}, 1000)
		}
	}, [showOnboarding])

	const handleOnboardingClick = () => {
		setOnboardingPhase('exit')
		setTimeout(() => {
			setShowOnboarding(false)
		}, 800)
	}

	const handleOptionSelect = (optionIndex: number) => {
		console.log('选项被点击:', optionIndex)
		// 记录选择的选项
		setSelectedOption(optionIndex)
		selectedOptionRef.current = optionIndex

		// 隐藏选项列表
		setShowOptions(false)

		// 显示选中选项的放大动画
		setTimeout(() => {
			setAnimateSelected(true)
		}, 200) // 短暂延迟让选项消失动画完成

		// 延迟自动跳转到下一题
		setTimeout(() => {
			console.log('开始自动跳转到下一题, 选中的选项:', selectedOptionRef.current)
			handleNextQuestion()
		}, 2000) // 2秒后自动跳转，给用户更多时间看到选择效果
	}

	const handleCustomAnswerSubmit = () => {
		const trimmedInput = userInput.trim()
		console.log('handleCustomAnswerSubmit 被调用')
		console.log('userInput:', userInput)
		console.log('customAnswer:', customAnswer)
		console.log('trimmedInput:', trimmedInput)
		
		if (!trimmedInput) {
			console.log('输入为空，不提交')
			return
		}

		console.log('提交自定义答案:', trimmedInput)
		// 将自定义答案设置为选中项（使用-1作为标识）
		setSelectedOption(-1)
		selectedOptionRef.current = -1

		// 隐藏选项列表
		setShowOptions(false)

		// 显示选中答案的放大动画
		setTimeout(() => {
			console.log('开始显示放大动画')
			setAnimateSelected(true)
		}, 200)

		// 延迟自动跳转到下一题
		setTimeout(() => {
			console.log('开始自动跳转到下一题, 自定义答案:', trimmedInput)
			handleNextQuestion()
		}, 2000)
	}

	const handleNextQuestion = () => {
		const currentSelectedOption = selectedOptionRef.current
		console.log('handleNextQuestion 被调用, selectedOption:', currentSelectedOption)
		if (currentSelectedOption === null) {
			console.log('selectedOption 为 null，返回')
			return
		}

		// 使用问题流程管理器处理用户选择
		// 如果是自定义答案（-1），使用0作为默认选择传递给管理器，实际答案在customAnswer中
		const choiceForManager = currentSelectedOption === -1 ? 0 : currentSelectedOption
		questionFlowManager.handleUserChoice(choiceForManager)

		// 如果是自定义答案，记录到用户输入中
		if (currentSelectedOption === -1) {
			console.log('记录自定义答案:', userInput)
			// 这里可以将自定义答案添加到用户选择记录中
		}

		// 检查是否完成
		if (questionFlowManager.isCompleted()) {
			console.log('测试完成，显示结果')
			setShowResult(true)
			return
		}

		// 获取新的当前索引，然后通过swiper切换
		const newCurrentIndex = questionFlowManager.getCurrentIndex()
		console.log('新的当前索引:', newCurrentIndex)
		setSwiperCurrent(newCurrentIndex)

		// 重置选择状态
		setTimeout(() => {
			setSelectedOption(null)
			selectedOptionRef.current = null
			setAnimateSelected(false)
			setShowOptions(true) // 重新显示选项
			setCustomAnswer('') // 重置自定义答案
			setUserInput('') // 重置用户输入
		}, 300) // 短暂延迟以显示切换效果
	}

	const handleRestart = () => {
		setShowResult(false)
		setShowOnboarding(true)
		questionFlowManager.reset()
		setUserInput('')
		setSelectedOption(null)
		selectedOptionRef.current = null
		setAnimateSelected(false)
		setSwiperCurrent(0)
		setShowOptions(true)
		setCustomAnswer('')
	}

	const handleFinish = () => {
		// 这里可以添加跳转到其他页面的逻辑
		console.log('测试完成，用户偏好:', questionFlowManager.getUserChoices())
		console.log('用户输入:', userInput)
		console.log('跳转到香水配方生成页面')
	}

	// Onboarding页面
	if (showOnboarding) {
		return (
			<View
				className="w-screen h-screen bg-black flex items-center justify-center relative cursor-pointer"
				onClick={handleOnboardingClick}
			>
				{/* 背景 */}
				<View className="absolute inset-0 bg-black" />

				{/* 主要内容 - 极简设计 */}
				<View className={`relative z-10 text-center px-8 transition-all duration-800 ease-out ${onboardingPhase === 'enter' ? 'opacity-0 transform translate-y-8' :
						onboardingPhase === 'exit' ? 'opacity-0 transform -translate-y-8 scale-95' :
							'opacity-100 transform translate-y-0 scale-100'
					}`}>
					{/* 主标题 */}
					<View className="mb-16">
						<Text className="text-white/90 text-5xl font-extralight tracking-widest">
							香水
						</Text>
					</View>

					{/* 副标题 */}
					<View className="mb-24">
						<Text className="text-white/40 text-lg font-light tracking-widest">
							偏好测试
						</Text>
					</View>

					{/* 极简提示 */}
					<View className="opacity-60">
						<Text className="text-white/30 text-sm font-light tracking-widest">
							点击开始
						</Text>
					</View>
				</View>

				{/* 微妙的背景纹理 */}
				<View className="absolute inset-0 opacity-5">
					<View className="absolute top-1/4 left-1/4 w-32 h-32 border border-white/10" />
					<View className="absolute bottom-1/4 right-1/4 w-24 h-24 border border-white/10" />
				</View>
			</View>
		)
	}

	if (showResult) {
		return (
			<View className="w-screen h-screen bg-black flex items-center justify-center">
				<TestResult
					preferences={questionFlowManager.getUserChoices()}
					totalQuestions={questionFlowManager.getTotalQuestions()}
					onRestart={handleRestart}
					onFinish={handleFinish}
				/>
			</View>
		)
	}

	const totalQuestions = questionFlowManager.getTotalQuestions()

	return (
		<View className="w-screen h-screen bg-black overflow-hidden relative">
			{/* 背景渐变效果 */}
			<View className="absolute inset-0 bg-gradient-to-b from-black via-black/98 to-black/95" />

			{/* 微妙的背景纹理 */}
			<View className="absolute inset-0 opacity-3">
				<View className="absolute top-1/3 left-1/4 w-48 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
				<View className="absolute bottom-1/3 right-1/4 w-32 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
			</View>

			{/* 页面编号 - 极简设计 */}
			<View className="absolute top-12 left-8 z-20">
				<Text className="text-white/40 text-sm font-light tracking-widest">
					{String(swiperCurrent + 1).padStart(2, '0')} / {String(totalQuestions).padStart(2, '0')}
				</Text>
			</View>

			{/* Swiper容器 - 问题和选项一起滑动 */}
			<View className="absolute top-32 left-0 right-0 bottom-32 z-10">
				<Swiper
					ref={swiperRef}
					className="w-full h-full"
					current={swiperCurrent}
					duration={500}
					vertical
					easingFunction="easeInOutCubic"
					skipHiddenItemLayout={true}
					onChange={(e) => {
						console.log('Swiper onChange:', e.detail.current)
						setSwiperCurrent(e.detail.current)
					}}
				>
					{availableQuestions.map((question, questionIndex) => (
						<SwiperItem key={`question-${questionIndex}`}>
							<View className="px-8 h-full flex flex-col">
								{/* 问题区域 */}
								<View className="mb-8">
									<View className="relative">
										{/* 问题背景光效 */}
										<View className="absolute -inset-4 bg-gradient-to-r from-white/5 via-transparent to-white/5 rounded-lg blur-sm" />
										<Text className="text-white/90 text-3xl font-light leading-relaxed tracking-wide relative z-10">
											{question.question}
										</Text>
									</View>
								</View>

								{/* 选项区域 */}
								<View className="flex-1">
									{/* 选项列表 - 只在当前问题且显示选项时渲染 */}
									{questionIndex === swiperCurrent && showOptions && (
										<View className="space-y-3 mb-8 transition-all duration-500 ease-out">
											{question.options.map((option, optionIndex) => (
												<View key={optionIndex} className="relative group">
													{/* 选项背景光效 */}
													<View className="absolute inset-0 bg-gradient-to-r from-white/3 via-transparent to-white/3 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
													<Button
														onClick={() => handleOptionSelect(optionIndex)}
														className="w-full p-4 bg-transparent border border-white/20 rounded-sm transition-all duration-500 ease-out hover:border-white/40 hover:bg-white/5 active:scale-98 relative z-10"
													>
														<Text className="text-white/80 text-base font-light tracking-wide text-left group-hover:text-white/90 transition-colors duration-300">
															{option}
														</Text>
													</Button>
												</View>
											))}
										</View>
									)}

									{/* 选中的选项放大显示 */}
									{questionIndex === swiperCurrent && !showOptions && selectedOption !== null && (
										<View className="flex items-center justify-center mb-8 h-64">
											<View className={`
												relative bg-gradient-to-r from-white/15 via-white/20 to-white/15 
												border border-white/40 px-8 py-6 text-center rounded-xl shadow-2xl
												transition-all duration-800 ease-out
												${animateSelected ? 'scale-110 opacity-100 rotate-1' : 'scale-95 opacity-80'}
											`}>
												{/* 选中选项的强光效 */}
												<View className="absolute inset-0 bg-gradient-to-r from-white/15 via-transparent to-white/15 rounded-xl blur-lg" />
												<View className="absolute inset-0 bg-gradient-to-t from-white/5 via-transparent to-white/10 rounded-xl" />

												{/* 选项文字 - 区分预设选项和自定义答案 */}
												<Text className="text-white/95 text-xl font-light leading-relaxed relative z-10 tracking-wide">
													{selectedOption === -1 ? userInput : question.options[selectedOption]}
												</Text>

												{/* 自定义答案标识 */}
												{selectedOption === -1 && (
													<Text className="text-white/60 text-sm font-light mt-2 relative z-10">
														自定义答案
													</Text>
												)}

												{/* 装饰性元素 */}
												<View className="absolute -top-2 -right-2 w-4 h-4 bg-white/20 rounded-full animate-pulse" />
												<View className="absolute -bottom-2 -left-2 w-3 h-3 bg-white/15 rounded-full animate-pulse delay-300" />
											</View>
										</View>
									)}

									{/* 文本输入框 - 只在当前问题且显示选项时显示 */}
									{questionIndex === swiperCurrent && showOptions && (
										<View className="space-y-3 mt-8">
											<Text className="text-white/50 text-sm font-light tracking-widest">
												其他想法（可选）
											</Text>
											<View className="relative flex flex-row gap-3">
												{/* 输入框背景光效 */}
												<View className="absolute inset-0 bg-gradient-to-r from-white/3 via-transparent to-white/3 rounded-sm opacity-0 focus-within:opacity-100 transition-opacity duration-300" />
												<Input
													value={userInput}
													onInput={(e) => {
														const value = e.detail.value
														setUserInput(value)
														setCustomAnswer(value)
													}}
													placeholder="请输入您的想法..."
													placeholderClass="text-white/20"
													className="flex-1 p-4 bg-transparent border border-white/20 text-white/70 text-sm font-light tracking-wide rounded-sm transition-all duration-300 focus:border-white/40 focus:text-white/90 relative z-10"
												/>
												{/* 确认按钮 */}
												{userInput.trim() && (
													<View 
														onClick={handleCustomAnswerSubmit}
														className="flex items-center justify-center p-3 bg-gradient-to-r from-white/10 to-white/15 border border-white/30 rounded-sm transition-all duration-300 hover:from-white/15 hover:to-white/20 hover:border-white/40 active:scale-95 relative z-10 cursor-pointer"
													>
														<Image src={bottle} className="w-6 h-6" />
													</View>
												)}
											</View>
										</View>
									)}
								</View>
							</View>
						</SwiperItem>
					))}
				</Swiper>
			</View>

			{/* 底部进度指示器 - 极简设计 */}
			<View className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-row gap-4 z-20">
				{Array.from({ length: totalQuestions }, (_, i) => (
					<View
						key={i}
						className={`
							w-2 h-2 transition-all duration-500 ease-in-out rounded-full
							${i === swiperCurrent ? 'bg-white/90 scale-125 shadow-lg' : 'bg-white/20 scale-100'}
						`}
					/>
				))}
			</View>
		</View>
	)
}

export default AniPage
