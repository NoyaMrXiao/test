import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'
import { Button } from '@/components'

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
		<View className="h-screen relative overflow-hidden">
			{/* 流动背景 */}
			<View className="absolute inset-0">
				<View className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-400 via-pink-400 to-rose-400 rounded-full blur-3xl opacity-30 animate-pulse" />
				<View className="absolute top-1/4 right-0 w-80 h-80 bg-gradient-to-bl from-blue-400 via-cyan-400 to-teal-400 rounded-full blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }} />
				<View className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-gradient-to-tr from-yellow-400 via-orange-400 to-red-400 rounded-full blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }} />
			</View>

			{/* 主要内容区域 */}
			<View className="relative z-10 flex-1 px-6 py-16">
				<View className="max-w-md mx-auto w-full">
					{/* 反叛式标题布局 */}
					<View className="mb-16">
						<Text className="block text-6xl font-black tracking-tighter text-gray-900 mb-2 transform -rotate-2">
							定制
						</Text>
						<Text className="block text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-2 transform rotate-1">
							我的专属
						</Text>
						<Text className="block text-7xl font-black tracking-tighter text-gray-900 transform -rotate-1">
							香氛
						</Text>
					</View>

					{/* 副标题 - 倾斜设计 */}
					<Text className="block text-xl text-gray-600 mb-12 leading-relaxed transform rotate-1 font-medium">
						AI 定制你的专属香水
					</Text>

					{/* 特性标签 - 不规则排列 */}
					<View className="space-y-4 mb-16">
						<View className="flex items-center space-x-3 bg-white/80 rounded-2xl px-6 py-4 border border-white/40  transform rotate-1">
							<Text className="text-2xl">⚡</Text>
							<Text className="text-lg font-semibold text-gray-800">30s快速测试</Text>
						</View>
						<View className="flex items-center space-x-3 bg-white/80 rounded-2xl px-6 py-4 border border-white/40  transform -rotate-1 ml-8">
							<Text className="text-2xl">🎯</Text>
							<Text className="text-lg font-semibold text-gray-800">线下快速体验喷香</Text>
						</View>
					</View>
				</View>
			</View>

			{/* 底部按钮区域 */}
			<View className="relative z-10 px-6 py-10 bg-white/60 backdrop-blur-md border-t border-white/30">
				<View className="max-w-md mx-auto w-full">
					{/* 按钮容器 - 添加相对定位用于浮动元素 */}
					<View className="relative">
						{/* 主按钮 */}
						<Button
							className={`relative w-full h-16 rounded-3xl font-black text-xl tracking-wide transition-all duration-500 shadow-2xl transform hover:scale-105 active:scale-95 border-2 border-white/20 ${isStarting
									? 'bg-gray-300 text-gray-700 shadow-none border-gray-300'
									: 'bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white shadow-[0_10px_30px_rgba(168,85,247,0.3)] hover:shadow-[0_15px_40px_rgba(168,85,247,0.5)] hover:from-purple-500 hover:via-pink-500 hover:to-rose-500 active:from-purple-700 active:via-pink-700 active:to-rose-700'
								}`}
							onClick={handleStart}
							disabled={isStarting}
						>
							{isStarting ? '启动中…' : '🚀 开始定制'}
						</Button>

						{/* 按钮下方的脉冲指示器 */}
						{!isStarting && (
							<View className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse opacity-70" />
						)}
					</View>

				</View>
			</View>
		</View>
	)
}
