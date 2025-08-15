import { View } from '@tarojs/components'
import { useState } from 'react'
import { ScanLoading, TestEntry, TestChapters, ResultLoading, ResultDisplay } from './components'

export type StepType = 'scan-loading' | 'test-entry' | 'test-chapters' | 'result-loading' | 'result-display'

export default function Dev() {
	// 状态管理
	const [currentStep, setCurrentStep] = useState<StepType>('test-entry')
	const [testData, setTestData] = useState<any>(null)
	const [resultData, setResultData] = useState<any>(null)

	const handleTestComplete = () => {
		console.log('测试流程完成')
		// 这里可以添加完成后的逻辑，比如跳转到其他页面
	}

	const handleStepChange = (step: StepType, data?: any) => {
		setCurrentStep(step)
		
		if (data) {
			if (step === 'test-chapters') {
				setTestData(data)
			} else if (step === 'result-display') {
				setResultData(data)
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
						onComplete={(data) => handleStepChange('result-loading', data)}
					/>
				)
			case 'result-loading':
				return (
					<ResultLoading
						testData={testData}
						onComplete={(data) => handleStepChange('result-display', data)}
					/>
				)
			case 'result-display':
				return (
					<ResultDisplay
						resultData={resultData}
						// onRestart={() => handleStepChange('scan-loading')}
						onComplete={handleTestComplete}
					/>
				)
			default:
				return <ScanLoading onComplete={() => handleStepChange('test-entry')} />
		}
	}

	return (
		<View className="dev-page min-h-screen relative">
			{/* 主要内容区域 */}
			<View className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
				{renderCurrentStep()}
			</View>
		</View>
	)
}