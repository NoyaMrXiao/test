import { View, Text, Button } from '@tarojs/components'
import { useState } from 'react'

interface TestEntryProps {
	onStart: () => void
}

export default function TestEntry({ onStart }: TestEntryProps) {
	const [isStarting, setIsStarting] = useState(false)

	const handleStart = () => {
		setIsStarting(true)
		setTimeout(() => {
			onStart()
		}, 300)
	}

	return (
		<View className="flex flex-col min-h-screen px-6 py-8">
			<View className="flex-1 max-w-md mx-auto w-full space-y-8">
				{/* 头部 */}
				<View className="text-center space-y-4">
					<Text className="text-3xl font-bold text-gray-800">个性化测试</Text>
					<Text className="text-lg text-gray-600">发现您的专属香氛</Text>
				</View>

				{/* 测试介绍 */}
				<View className="space-y-4">
					<View className="bg-white rounded-2xl p-6 shadow-lg">
						<View className="flex items-start space-x-4">
							<View className="text-2xl">🎯</View>
							<View className="flex-1">
								<Text className="text-lg font-semibold text-gray-800 mb-1">精准分析</Text>
								<Text className="text-sm text-gray-600">通过5个章节的测试，深入了解您的喜好</Text>
							</View>
						</View>
					</View>

					<View className="bg-white rounded-2xl p-6 shadow-lg">
						<View className="flex items-start space-x-4">
							<View className="text-2xl">⚡</View>
							<View className="flex-1">
								<Text className="text-lg font-semibold text-gray-800 mb-1">快速完成</Text>
								<Text className="text-sm text-gray-600">每个章节仅需2-3分钟，全程约15分钟</Text>
							</View>
						</View>
					</View>

					<View className="bg-white rounded-2xl p-6 shadow-lg">
						<View className="flex items-start space-x-4">
							<View className="text-2xl">🎁</View>
							<View className="flex-1">
								<Text className="text-lg font-semibold text-gray-800 mb-1">专属推荐</Text>
								<Text className="text-sm text-gray-600">基于测试结果，为您推荐最适合的香氛配方</Text>
							</View>
						</View>
					</View>
				</View>

				{/* 测试章节 */}
				<View className="bg-white rounded-2xl p-6 shadow-lg">
					<Text className="text-lg font-semibold text-gray-800 mb-4">测试章节</Text>
					<View className="space-y-3">
						{[
							{ number: 1, name: '个人偏好' },
							{ number: 2, name: '使用场景' },
							{ number: 3, name: '香调喜好' },
							{ number: 4, name: '强度偏好' },
							{ number: 5, name: '个性特征' }
						].map((chapter) => (
							<View key={chapter.number} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-xl">
								<View className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
									{chapter.number}
								</View>
								<Text className="text-gray-700 font-medium">{chapter.name}</Text>
							</View>
						))}
					</View>
				</View>

				{/* 操作区域 */}
				<View className="space-y-4">
					<Button 
						className={`w-full py-4 rounded-2xl font-semibold text-lg transition-all duration-300 ${
							isStarting 
								? 'bg-gray-400 text-white' 
								: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg hover:shadow-xl'
						}`}
						onClick={handleStart}
						disabled={isStarting}
					>
						{isStarting ? '准备中...' : '开始测试'}
					</Button>
					<Text className="text-center text-sm text-gray-500">请确保在安静环境中完成测试</Text>
				</View>
			</View>
		</View>
	)
}
