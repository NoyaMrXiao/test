import { View, Text } from '@tarojs/components'
import { useEffect, useState } from 'react'
import './ScanLoading.css'

interface ScanLoadingProps {
	onComplete: () => void
}

export default function ScanLoading({ onComplete }: ScanLoadingProps) {
	const [progress, setProgress] = useState(0)
	
	useEffect(() => {
		const totalDuration = 1800 // 1.8秒总时长
		const interval = 50 // 每50ms更新一次
		const steps = totalDuration / interval
		const progressIncrement = 100 / steps
		
		let currentStep = 0
		const timer = setInterval(() => {
			currentStep++
			const newProgress = Math.min(currentStep * progressIncrement, 100)
			setProgress(newProgress)
			
			if (newProgress >= 100) {
				clearInterval(timer)
				setTimeout(() => {
					onComplete()
				}, 200) // 200ms延迟后完成
			}
		}, interval)
		
		return () => {
			clearInterval(timer)
		}
	}, [onComplete])

	return (
		<View className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center relative overflow-hidden">
			{/* 背景装饰 */}
			<View className="absolute inset-0">
				<View className="floating-bubble bubble-1" />
				<View className="floating-bubble bubble-2" />
				<View className="floating-bubble bubble-3" />
				<View className="floating-bubble bubble-4" />
			</View>
			
			{/* 主要内容 */}
			<View className="relative z-10 flex flex-col items-center space-y-8">
				{/* 香水瓶形状的加载器 */}
				<View className="perfume-bottle-loader">
					<View className="bottle-neck" />
					<View className="bottle-body">
						<View className="liquid-fill" style={{ height: `${progress}%` }} />
						<View className="liquid-surface" />
					</View>
					<View className="bottle-base" />
				</View>
				
				{/* 进度条 */}
				<View className="w-64 h-1 bg-white bg-opacity-20 rounded-full overflow-hidden">
					<View 
						className="h-full bg-white rounded-full transition-all duration-100 ease-out"
						style={{ width: `${progress}%` }}
					/>
				</View>
				
				{/* 百分比显示 */}
				<View className="text-center">
					<Text className="text-white text-opacity-80 text-sm">
						{Math.round(progress)}%
					</Text>
				</View>
			</View>
		</View>
	)
}
