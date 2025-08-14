import { View } from '@tarojs/components'
import { useEffect, useState } from 'react'

interface ScanLoadingProps {
	onComplete: () => void
}

export default function ScanLoading({ onComplete }: ScanLoadingProps) {
	const [progress, setProgress] = useState(0)
	const [currentPhase, setCurrentPhase] = useState(0)
	
	// 极简阶段配置
	const phases = [
		{ duration: 2000, color: '#3b82f6' }, // 蓝色
		{ duration: 2000, color: '#10b981' }, // 绿色
		{ duration: 2000, color: '#f59e0b' }, // 橙色
		{ duration: 1000, color: '#8b5cf6' }  // 紫色
	]

	useEffect(() => {
		let progressTimer: NodeJS.Timeout
		
		const startPhase = (phaseIndex: number) => {
			if (phaseIndex >= phases.length) {
				setTimeout(() => {
					onComplete()
				}, 500)
				return
			}
			
			setCurrentPhase(phaseIndex)
			
			// 阶段进度动画
			const phaseProgress = setInterval(() => {
				setProgress(prev => {
					const targetProgress = ((phaseIndex + 1) / phases.length) * 100
					const increment = (targetProgress - prev) / 20
					
					if (prev >= targetProgress) {
						clearInterval(phaseProgress)
						setTimeout(() => startPhase(phaseIndex + 1), 200)
						return targetProgress
					}
					
					return Math.min(prev + increment, targetProgress)
				})
			}, 100)
			
			progressTimer = phaseProgress
		}
		
		// 开始第一个阶段
		startPhase(0)
		
		return () => {
			clearInterval(progressTimer)
		}
	}, [onComplete])

	return (
		<View className="min-h-screen bg-white flex items-center justify-center">
			<View className="w-32 space-y-8">
				{/* 中心圆环 */}
				<View className="relative w-32 h-32">
					{/* 背景圆环 */}
					<View className="absolute inset-0 border-2 border-gray-100 rounded-full" />
					
					{/* 进度圆环 */}
					<View 
						className="absolute inset-0 border-2 border-transparent rounded-full"
						style={{
							borderTopColor: phases[currentPhase]?.color,
							transform: `rotate(${(progress / 100) * 360 - 90}deg)`,
							transition: 'transform 0.3s ease-out'
						}}
					/>
					
					{/* 中心点 */}
					<View className="absolute inset-0 flex items-center justify-center">
						<View 
							className="w-3 h-3 rounded-full"
							style={{ backgroundColor: phases[currentPhase]?.color }}
						/>
					</View>
				</View>
				
				{/* 极简进度指示 */}
				<View className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
					<View 
						className="h-full rounded-full transition-all duration-300 ease-out"
						style={{ 
							width: `${progress}%`,
							backgroundColor: phases[currentPhase]?.color
						}}
					/>
				</View>
			</View>
		</View>
	)
}
