import { View, Text, Button } from '@tarojs/components'
import { useState } from 'react'

interface ResultDisplayProps {
	resultData: any
	onRestart: () => void
	onComplete?: () => void
}

export default function ResultDisplay({ resultData, onRestart, onComplete }: ResultDisplayProps) {
	const [showDetails, setShowDetails] = useState(false)

	const { formula } = resultData || {}

	const handleSave = () => {
		// 保存配方到用户账户
		console.log('保存配方:', formula)
		// 这里可以调用API保存配方
	}

	const handleShare = () => {
		// 分享配方
		console.log('分享配方:', formula)
		// 这里可以调用分享API
	}

	const handleComplete = () => {
		if (onComplete) {
			onComplete()
		}
	}

	return (
		<View className="flex flex-col min-h-screen px-6 py-8">
			<View className="flex-1 max-w-md mx-auto w-full space-y-6">
				{/* 结果头部 */}
				<View className="text-center space-y-4">
					<Text className="text-4xl">🎉</Text>
					<Text className="text-2xl font-bold text-gray-800">恭喜您完成测试！</Text>
					<Text className="text-lg text-gray-600">您的专属香氛配方已生成</Text>
				</View>

				{/* 配方卡片 */}
				<View className="bg-white rounded-2xl p-6 shadow-lg space-y-6">
					{/* 配方头部 */}
					<View className="text-center space-y-2">
						<Text className="text-xl font-bold text-gray-800">{formula?.name}</Text>
						<Text className="text-sm text-gray-600">{formula?.description}</Text>
					</View>

					{/* 配方成分 */}
					<View className="space-y-4">
						<Text className="text-lg font-semibold text-gray-800">配方成分</Text>
						<View className="space-y-3">
							{formula?.ingredients?.map((ingredient: any, index: number) => (
								<View key={index} className="space-y-2">
									<View className="flex justify-between items-center">
										<Text className="text-sm font-medium text-gray-700">{ingredient.name}</Text>
										<Text className="text-sm font-semibold text-purple-600">{ingredient.percentage}%</Text>
									</View>
									<View className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
										<View 
											className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full transition-all duration-500" 
											style={{ width: `${ingredient.percentage}%` }}
										/>
									</View>
								</View>
							))}
						</View>
					</View>

					{/* 配方特点 */}
					<View className="space-y-3">
						<Text className="text-lg font-semibold text-gray-800">配方特点</Text>
						<View className="flex flex-wrap gap-2">
							{formula?.characteristics?.map((char: string, index: number) => (
								<View key={index} className="bg-purple-100 px-3 py-1 rounded-full">
									<Text className="text-sm font-medium text-purple-700">{char}</Text>
								</View>
							))}
						</View>
					</View>

					{/* 使用建议 */}
					<View className="space-y-2">
						<Text className="text-lg font-semibold text-gray-800">使用建议</Text>
						<Text className="text-sm text-gray-600 leading-relaxed">{formula?.recommendation}</Text>
					</View>
				</View>

				{/* 操作按钮 */}
				<View className="space-y-3">
					<Button className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300" onClick={handleSave}>
						保存配方
					</Button>
					<Button className="w-full py-4 bg-white border-2 border-purple-500 text-purple-600 rounded-2xl font-semibold hover:bg-purple-50 transition-all duration-300" onClick={handleShare}>
						分享结果
					</Button>
					<Button className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors" onClick={() => setShowDetails(!showDetails)}>
						{showDetails ? '收起详情' : '查看详情'}
					</Button>
				</View>

				{/* 详情部分 */}
				{showDetails && (
					<View className="bg-white rounded-2xl p-6 shadow-lg space-y-4">
						<Text className="text-lg font-semibold text-gray-800">测试详情</Text>
						<View className="bg-gray-50 rounded-xl p-4">
							<Text className="text-sm text-gray-600 leading-relaxed">
								您完成了5个章节的测试，共回答了15个问题。
								我们基于您的回答，为您定制了这款专属香氛配方。
							</Text>
						</View>
					</View>
				)}

				{/* 底部操作 */}
				<View className="flex space-x-3 pt-4">
					<Button className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors" onClick={onRestart}>
						重新测试
					</Button>
					<Button className="flex-1 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300" onClick={handleComplete}>
						完成
					</Button>
				</View>
			</View>
		</View>
	)
}
