import { View } from '@tarojs/components'
import { useState } from 'react'
import { ScanLoading, TestEntry, TestChapters, ResultLoading, CustomName, ResultDisplay } from './components'
import Taro from '@tarojs/taro'

export type StepType = 'scan-loading' | 'test-entry' | 'test-chapters' | 'result-loading' | 'custom-name' | 'result-display'

// 答题结果类型定义
export interface AnswerResult {
	questionId: string
	question: string
	answer: string
	selectedOption: string
	timestamp: number
}

// 测试数据接口
export interface TestResult {
	answers: AnswerResult[]
	startTime: number
	endTime?: number
	totalQuestions: number
	completedQuestions: number
	userName?: string
}

export interface IFormula {
	name: string
	nameEn: string
	type: string
	lastingTime: string
	description: string
	image: string
	topNotes: string
	topNotesDescription: string
	middleNotes: string
	middleNotesDescription: string
	baseNotes: string
	baseNotesDescription: string
}

export interface IResultData {
	id: string
	warmth: number
	mystery: number
	vitality: number
	healing: number
	personality: string
	personalityDescription: string
	formula: IFormula
	remainingUses?: number
	usageCount?: number
}

export default function Dev() {
	// 状态管理
	const [currentStep, setCurrentStep] = useState<StepType>('scan-loading')
	const [testData, setTestData] = useState<any>(null)
	const [customName, setCustomName] = useState<string>('')
	
	// 答题结果记录
	const [testResult, setTestResult] = useState<TestResult>({
		answers: [],
		startTime: Date.now(),
		totalQuestions: 0,
		completedQuestions: 0
	})

	
	// 记录单个答案
	const recordAnswer = (questionId: string, question: string, answer: string, selectedOption: string) => {
		const newAnswer: AnswerResult = {
			questionId,
			question,
			answer,
			selectedOption,
			timestamp: Date.now()
		}
		
		setTestResult(prev => ({
			...prev,
			answers: [...prev.answers, newAnswer],
			completedQuestions: prev.completedQuestions + 1
		}))
		
		console.log('记录答案:', newAnswer)
	}

	// 开始测试
	const startTest = (totalQuestions: number) => {
		setTestResult(prev => ({
			...prev,
			startTime: Date.now(),
			totalQuestions,
			completedQuestions: 0,
			answers: []
		}))
		console.log('开始测试，总题数:', totalQuestions)
	}

	// 完成测试
	const completeTest = () => {
		setTestResult(prev => ({
			...prev,
			endTime: Date.now()
		}))
		console.log('测试完成，总用时:', Date.now() - testResult.startTime, 'ms')
	}

	// 记录用户姓名
	const recordUserName = (name: string) => {
		setTestResult(prev => ({
			...prev,
			userName: name
		}))
		console.log('记录用户姓名:', name)
	}

	const handleStepChange = (step: StepType, data?: any) => {
		setCurrentStep(step)

		if (data) {
			if (step === 'test-chapters') {
				setTestData(data)
				console.log('📊 设置测试数据:', data)
				// 如果data包含题目信息，初始化测试
				if (data.totalQuestions) {
					startTest(data.totalQuestions)
				}
			} else if (step === 'custom-name') {
				setCustomName(data)
				// 记录用户姓名
				recordUserName(data)
				console.log('👤 设置用户姓名:', data)
			} else if (step === 'result-loading') {
				// 处理从custom-name传递过来的姓名数据
				setCustomName(data)
				recordUserName(data)
				console.log('🔄 跳转到结果加载页面，用户姓名:', data)
				console.log('🔍 当前testData状态:', testData)
			} else if (step === 'result-display') {
				// 处理API返回的结果数据
				if (data && typeof data === 'object') {
					// 确保数据格式正确
					completeTest()
					
					// 跳转到配方详情页面
					console.log('🎯 准备跳转到配方详情页面',data)
					// 这里可以使用Taro.navigateTo跳转到新页面
					// 或者使用其他导航方式
					Taro.navigateTo({
						url: '/packageA/formula-detail/index?recipeId=' + data.recipeId
					})
				} else {
					console.warn('API返回的数据格式不正确:', data)
					// 测试完成，记录结束时间
					completeTest()
					
					// 跳转到配方详情页面
					console.log('🎯 准备跳转到配方详情页面（使用默认数据）')
				}
			}
		}
	}

	const renderCurrentStep = () => {
		switch (currentStep) {
			case 'scan-loading':
				return <ScanLoading onComplete={() => handleStepChange('test-entry')} />
			case 'test-entry':
				return <TestEntry onStart={() => handleStepChange('test-chapters')} />
			case 'test-chapters':
				return (
					<TestChapters
						testData={testData}
						onComplete={(data) => handleStepChange('custom-name', data)}
						onAnswerRecord={recordAnswer}
					/>
				)
			case 'result-loading':
				return (
					<ResultLoading
						testData={testData}
						userName={customName}
						onComplete={(data) => {
							// 直接处理结果数据，不再跳转到result-display步骤
							console.log('🎯 ResultLoading完成，准备跳转到配方详情页面')
							handleStepChange('result-display', data)
						}}
					/>
				)
			case 'custom-name':
				return (
					<CustomName
						testData={testData}
						onComplete={(data) => {
							// 处理返回的数据结构
							const { name, testData: returnedTestData } = data
							console.log('📝 CustomName完成，姓名:', name, '测试数据:', returnedTestData)
							
							// 如果返回了测试数据，更新状态
							if (returnedTestData) {
								setTestData(returnedTestData)
								console.log('🔄 更新测试数据:', returnedTestData)
							} else {
								// 如果没有返回测试数据，检查是否有testResult数据
								console.log('⚠️  没有返回测试数据，检查testResult:', testResult)
								if (testResult.answers && testResult.answers.length > 0) {
									// 从testResult构建testData
									const constructedTestData = {
										answers: testResult.answers,
										startTime: testResult.startTime,
										endTime: Date.now(),
										totalQuestions: testResult.totalQuestions,
										completedQuestions: testResult.completedQuestions,
										userName: name
									}
									console.log('🔧 从testResult构建测试数据:', constructedTestData)
									setTestData(constructedTestData)
								}
							}
							
							// 跳转到结果加载页面，传递姓名数据
							handleStepChange('result-loading', name)
						}}
					/>
				)
			default:
				return <ScanLoading onComplete={() => handleStepChange('test-entry')} />
		}
	}

	return (
		<View className="dev-page min-h-screen relative bg-white">
			{/* 主要内容区域 */}
			{renderCurrentStep()}
		</View>
	)
}