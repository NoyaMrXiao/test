import { View } from '@tarojs/components'
import { useState } from 'react'
import { ScanLoading, TestEntry, TestChapters, ResultLoading, CustomName, ResultDisplay } from './components'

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

export default function Dev() {
	// 状态管理
	const [currentStep, setCurrentStep] = useState<StepType>('scan-loading')
	const [testData, setTestData] = useState<any>(null)
	const [resultData, setResultData] = useState<any>(null)
	const [customName, setCustomName] = useState<string>('')
	
	// 答题结果记录
	const [testResult, setTestResult] = useState<TestResult>({
		answers: [],
		startTime: Date.now(),
		totalQuestions: 0,
		completedQuestions: 0
	})

	const handleTestComplete = () => {
		console.log('测试流程完成')
		console.log('完整答题记录:', testResult)
		// 这里可以添加完成后的逻辑，比如跳转到其他页面
	}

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
				// 如果data包含题目信息，初始化测试
				if (data.totalQuestions) {
					startTest(data.totalQuestions)
				}
			} else if (step === 'custom-name') {
				setCustomName(data)
				// 记录用户姓名
				recordUserName(data)
			} else if (step === 'result-loading') {
				// 处理从custom-name传递过来的姓名数据
				setCustomName(data)
				recordUserName(data)
			} else if (step === 'result-display') {
				setResultData(data)
				// 测试完成，记录结束时间
				completeTest()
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
						onComplete={(data) => handleStepChange('result-display', data)}
					/>
				)
			case 'custom-name':
				return (
					<CustomName
						onComplete={(name) => {
							// 跳转到结果加载页面，传递姓名数据
							handleStepChange('result-loading', name)
						}}
					/>
				)
			case 'result-display':
				return (
					<ResultDisplay
						resultData={resultData}
						customName={customName}
						testResult={testResult}
						onComplete={handleTestComplete}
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