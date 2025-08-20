import { View, Text } from '@tarojs/components'
import { useState, useMemo, useEffect } from 'react'
import ChapterContain from './ChapterContain'

interface Chapter2Props {
	onComplete: (data: any) => void
	data?: any	
	onAnswerRecord?: (questionId: string, question: string, answer: string, selectedOption: string) => void
}

const question = {
	id: 2,
	title: '你理想中的香气更偏向：',
	options: {
		left: '内敛柔和',
		right: '浓烈张扬'
	}
}

// 颜色配置
const COLORS = {
	left: { r: 37, g: 99, b: 235 }, // 深蓝色
	right: { r: 219, g: 39, b: 119 } // 玫红色
}

export default function Chapter2({ onComplete, data, onAnswerRecord }: Chapter2Props) {
	const [sliderValue, setSliderValue] = useState<number>(data !== undefined ? data : 50)
	const [isDragging, setIsDragging] = useState(false)
	const [swipeStartY, setSwipeStartY] = useState<number | null>(null)
	const [hasCompleted, setHasCompleted] = useState(false)
	const [isVisible, setIsVisible] = useState(false)

	// 页面载入时触发动画
	useEffect(() => {
		const timer = setTimeout(() => {
			setIsVisible(true)
		}, 200) // 延迟200ms开始动画

		return () => clearTimeout(timer)
	}, [])

	// 使用 useMemo 缓存颜色计算结果
	const colors = useMemo(() => {
		const ratio = sliderValue / 100
		const r = Math.round(COLORS.left.r + (COLORS.right.r - COLORS.left.r) * ratio)
		const g = Math.round(COLORS.left.g + (COLORS.right.g - COLORS.left.g) * ratio)
		const b = Math.round(COLORS.left.b + (COLORS.right.b - COLORS.left.b) * ratio)
		
		return {
			background: `rgba(${r}, ${g}, ${b}, 0.3)`,
			border: `rgba(${r}, ${g}, ${b}, 0.8)`
		}
	}, [sliderValue])

	// 简化的触摸处理
	const handleTouch = (e: any) => {
		e.preventDefault?.()
		e.stopPropagation?.()
		
		const touch = e.touches?.[0] || e.detail
		if (!touch) return
		
		const rect = e.currentTarget.getBoundingClientRect?.() || { left: 0, width: 300 }
		const clickX = (touch.clientX || touch.x) - rect.left
		
		// 直接计算百分比，不考虑任何偏移
		const percentage = (clickX / rect.width) * 100
		const newValue = Math.max(0, Math.min(100, percentage))
		
		setSliderValue(newValue)
	}

	// 简化的滑动处理
	const handleSwipe = (e: any) => {
		const touch = e.touches?.[0] || e.detail
		if (!touch) return
		
		const currentY = touch.clientY || touch.y
		
		if (swipeStartY === null) {
			setSwipeStartY(currentY)
			return
		}
		
		const deltaY = currentY - swipeStartY
		if (deltaY < -50) {
			handleNextQuestion()
		}
	}

	const handleSwipeEnd = () => {
		setSwipeStartY(null)
	}

	const handleNextQuestion = () => {
		// 防止重复调用
		if (hasCompleted) return
		
		setHasCompleted(true)
		
		if (onAnswerRecord) {
			const answer = sliderValue <= 50 ? question.options.left : question.options.right
			onAnswerRecord(
				`chapter2_${question.id}`,
				question.title,
				answer,
				`滑块值: ${sliderValue}%`
			)
		}
		onComplete({ [question.id]: sliderValue })
	}

	return (
		<ChapterContain 
			className="relative overflow-hidden"
			onTouchStart={handleSwipe}
			onTouchMove={handleSwipe}
			onTouchEnd={handleSwipeEnd}
		>
			{/* 背景圆形 */}
			<View className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
				<View 
					className={`absolute -top-20 -right-20 w-80 h-80 rounded-full blur-3xl transition-all duration-1000 ease-out ${
						isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
					}`}
					style={{
						background: colors.background,
						border: `1px solid ${colors.border}`,
						backdropFilter: 'blur(40px)'
					}}
				/>
				<View 
					className={`absolute top-1/3 -left-16 w-48 h-48 rounded-full blur-2xl transition-all duration-1000 ease-out ${
						isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
					}`}
					style={{
						background: colors.background,
						border: `1px solid ${colors.border}`,
						backdropFilter: 'blur(30px)'
					}}
				/>
				<View 
					className={`absolute bottom-1/4 right-1/4 w-32 h-32 rounded-full blur-xl transition-all duration-1000 ease-out ${
						isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
					}`}
					style={{
						background: colors.background,
						border: `1px solid ${colors.border}`,
						backdropFilter: 'blur(20px)'
					}}
				/>
			</View>
			
			{/* 标题 */}
			<View 
				className={`space-y-4 flex flex-col items-start relative transition-all duration-1000 ease-out ${
					isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
				}`} 
				style={{ zIndex: 1 }}
			>
				<Text className="text-center text-sm font-medium text-black">2/5</Text>
				<Text className="text-center text-3xl font-bold text-black leading-relaxed">
					{question.title}
				</Text>
			</View>

			{/* 滑块组件 */}
			<View 
				className={`flex-1 flex flex-col justify-center items-center px-4 relative transition-all duration-1000 ease-out ${
					isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
				}`} 
				style={{ zIndex: 1 }}
			>
				<View className="relative w-full max-w-xs">
					{/* 滑块轨道 */}
					<View 
						className={`w-full h-10 border-3 shadow-2xl border-black border-solid rounded-full relative overflow-hidden transition-all duration-1000 ease-out ${
							isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
						}`}
						style={{
							background: `linear-gradient(135deg, ${colors.background} 0%, rgba(196, 181, 253, 0.6) 50%, ${colors.background} 100%)`,
							backdropFilter: 'blur(20px)',
							boxShadow: '0 15px 50px rgba(0, 0, 0, 0.3), inset 0 2px 0 rgba(255, 255, 255, 0.4), 0 0 20px rgba(255, 255, 255, 0.1)'
						}}
					>
						<View 
							className="absolute inset-0 opacity-50"
							style={{
								background: 'radial-gradient(circle at 30% 50%, rgba(0, 0, 0, 0.6) 0%, transparent 50%), radial-gradient(circle at 70% 50%, rgba(0, 0, 0, 0.4) 0%, transparent 50%)'
							}}
						/>
						<View 
							className="absolute top-0 left-0 w-full h-1/2 rounded-t-full opacity-40"
							style={{
								background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.5), transparent)'
							}}
						/>
						<View 
							className="absolute top-1/2 left-0 w-full h-0.5 transform -translate-y-1/2 opacity-60"
							style={{
								background: 'linear-gradient(to right, transparent 0%, rgba(255, 255, 255, 0.8) 50%, transparent 100%)'
							}}
						/>
					</View>
					
					{/* 滑块手柄 */}
					<View 
						className={`absolute top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full z-20 transition-all duration-1000 ease-out ${
							isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
						}`}
						style={{ 
							left: `${(sliderValue / 100) * 100}%`, 
							transform: 'translate(-50%, -50%)',
							background: isDragging 
								? 'linear-gradient(135deg, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.95) 100%)'
								: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.8) 100%)',
							backdropFilter: 'blur(15px)',
							border: '4px solid rgba(255, 255, 255, 0.6)',
							boxShadow: isDragging 
								? '0 10px 35px rgba(0, 0, 0, 0.4), inset 0 2px 0 rgba(255, 255, 255, 0.9), 0 0 25px rgba(255, 255, 255, 0.4)'
								: '0 8px 30px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.8), 0 0 20px rgba(255, 255, 255, 0.3)'
						}}
						onTouchStart={(e) => {
							setIsDragging(true)
							handleTouch(e)
						}}
						onTouchMove={handleTouch}
						onTouchEnd={() => setIsDragging(false)}
					>
						<View 
							className="absolute top-1.5 left-1.5 w-3 h-3 rounded-full opacity-70"
							style={{
								background: 'radial-gradient(circle, rgba(255, 255, 255, 0.9) 0%, transparent 70%)'
							}}
						/>
						<View 
							className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full opacity-30"
							style={{
								background: `radial-gradient(circle, ${colors.border} 0%, transparent 70%)`
							}}
						/>
					</View>
					
					{/* 触摸区域 */}
					<View 
						className="absolute inset-0 z-10 pointer-events-auto"
						onTouchStart={handleTouch}
						onTouchMove={handleTouch}
						onTouchEnd={() => {}}
					/>
				</View>

				{/* 标签 */}
				<View 
					className={`flex justify-between w-full max-w-xs mt-2 px-2 transition-all duration-1000 ease-out ${
						isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
					}`} 
				>
					<Text className="text-lg text-black font-medium">{question.options.left}</Text>
					<Text className="text-lg text-black font-medium">{question.options.right}</Text>
				</View>
			</View>

			{/* 导航提示 */}
			<View 
				className={`flex flex-col items-center pb-8 relative transition-all duration-1000 ease-out ${
					isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
				}`} 
				style={{ zIndex: 1 }}
			>
				<Text className="text-base text-black">向上滑动继续</Text>
				<View className="flex flex-col items-center space-y-1 animate-bounce">
					<Text className="text-2xl text-black">↑</Text>
				</View> 
			</View>
		</ChapterContain>
	)
}
