import { View } from '@tarojs/components'
import { useState } from 'react'
import { ScanLoading, TestEntry, TestChapters, ResultLoading, CustomName, ResultDisplay } from './components'

export type StepType = 'scan-loading' | 'test-entry' | 'test-chapters' | 'result-loading' | 'custom-name' | 'result-display'

export default function Dev() {
	// 状态管理
	const [currentStep, setCurrentStep] = useState<StepType>('custom-name')
	const [testData, setTestData] = useState<any>(null)
	const [resultData, setResultData] = useState<any>(null)
	const [customName, setCustomName] = useState<string>('')

	const handleTestComplete = () => {
		console.log('测试流程完成')
		// 这里可以添加完成后的逻辑，比如跳转到其他页面
	}

	const handleStepChange = (step: StepType, data?: any) => {
		setCurrentStep(step)

		if (data) {
			if (step === 'test-chapters') {
				setTestData(data)
			} else if (step === 'custom-name') {
				setCustomName(data)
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
						onComplete={(data) => handleStepChange('custom-name', data)}
					/>
				)
			case 'result-loading':
				return (
					<ResultLoading
						testData={testData}
						onComplete={(data) => handleStepChange('result-display', data)}
					/>
				)
			case 'custom-name':
				return (
					<CustomName
						onComplete={(name) => handleStepChange('result-loading', name)}
					/>
				)
			case 'result-display':
				return (
					<ResultDisplay
						resultData={resultData}
						customName={customName}
						// onRestart={() => handleStepChange('scan-loading')}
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