import React from 'react'
import { View, Text, Button } from '@tarojs/components'

interface TestResultProps {
	preferences: number[]
	totalQuestions: number
	onRestart: () => void
	onFinish: () => void
}

const TestResult: React.FC<TestResultProps> = ({
	preferences,
	totalQuestions,
	onRestart,
	onFinish,
}) => {
	// 根据用户偏好生成香水配方描述
	const generateFormulaDescription = () => {
		// 这里可以根据preferences数组生成具体的香水配方
		// 暂时返回一个示例描述
		return '根据您的偏好，我们为您推荐一款清新淡雅的香水配方'
	}

	return (
		<View className="w-full max-w-md mx-auto px-8 space-y-16">
			{/* 标题 */}
			<View className="text-center space-y-4">
				<Text className="text-white/90 text-2xl font-light tracking-wider">
					测试完成
				</Text>
			</View>

			{/* 结果描述 */}
			<View className="text-center space-y-8">
				<View className="space-y-4">
					<Text className="text-white/60 text-sm font-light tracking-wider">
						您的香水偏好
					</Text>
					<Text className="text-white/90 text-lg font-light leading-relaxed tracking-wide">
						{generateFormulaDescription()}
					</Text>
				</View>
				
				<View className="w-full bg-white/10 h-px">
					<View 
						className="bg-white/60 h-px transition-all duration-1000 ease-out"
						style={{ width: '100%' }}
					/>
				</View>
				
				<Text className="text-white/60 text-sm font-light tracking-wider">
					已完成 {preferences.length} 个偏好测试
				</Text>
			</View>

			{/* 操作按钮 */}
			<View className="space-y-4">
				<Button
					onClick={onFinish}
					className="w-full bg-white/10 border border-white/30 py-4 transition-all duration-300 ease-out hover:bg-white/15 active:scale-98"
				>
					<Text className="text-white/90 text-base font-light tracking-wider">
						生成香水配方
					</Text>
				</Button>
				
				<Button
					onClick={onRestart}
					className="w-full bg-white/10 border border-white/30 py-4 transition-all duration-300 ease-out hover:bg-white/15 active:scale-98"
				>
					<Text className="text-white/90 text-base font-light tracking-wider">
						重新测试
					</Text>
				</Button>
			</View>
		</View>
	)
}

export default TestResult 