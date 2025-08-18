import { View, Text, Button, Image } from '@tarojs/components'
import { useState } from 'react'
import ChapterContain from './ChapterContain'
import { sliderDown } from '@/assets'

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

export default function Chapter2({ onComplete, data, onAnswerRecord }: Chapter2Props) {
	const [sliderValue, setSliderValue] = useState<number>(data || 0)
	const [isDragging, setIsDragging] = useState(false)
	const [swipeStartY, setSwipeStartY] = useState<number | null>(null)

	// 根据滑块值计算背景颜色 - 更鲜明的颜色变化
	const getBackgroundColor = () => {
		const leftColor = { r: 59, g: 130, b: 246 } // 更深的蓝色
		const rightColor = { r: 236, g: 72, b: 153 } // 更鲜艳的粉色
		
		const r = Math.round(leftColor.r + (rightColor.r - leftColor.r) * (sliderValue / 100))
		const g = Math.round(leftColor.g + (rightColor.g - leftColor.g) * (sliderValue / 100))
		const b = Math.round(leftColor.b + (rightColor.b - leftColor.b) * (sliderValue / 100))
		
		return `rgba(${r}, ${g}, ${b}, 0.25)`
	}

	const getBorderColor = () => {
		const leftColor = { r: 59, g: 130, b: 246 } // 更深的蓝色
		const rightColor = { r: 236, g: 72, b: 153 } // 更鲜艳的粉色
		
		const r = Math.round(leftColor.r + (rightColor.r - leftColor.r) * (sliderValue / 100))
		const g = Math.round(leftColor.g + (rightColor.g - leftColor.g) * (sliderValue / 100))
		const b = Math.round(leftColor.b + (rightColor.b - leftColor.b) * (sliderValue / 100))
		
		return `rgba(${r}, ${g}, ${b}, 0.6)`
	}

	const handleSliderChange = (value: number) => {
		setSliderValue(value)
	}

	const handleTouchStart = (e: any) => {
		setIsDragging(true)
		updateSliderValue(e)
	}

	const handleTouchMove = (e: any) => {
		if (isDragging) {
			updateSliderValue(e)
		}
	}

	const handleTouchEnd = () => {
		setIsDragging(false)
	}

	const handleSwipeStart = (e: any) => {
		const touch = e.touches?.[0] || e.detail
		if (touch) {
			setSwipeStartY(touch.clientY || touch.y)
		}
	}

	const handleSwipeMove = (e: any) => {
		if (swipeStartY !== null) {
			const touch = e.touches?.[0] || e.detail
			if (touch) {
				const currentY = touch.clientY || touch.y
				const deltaY = currentY - swipeStartY
				
				// 向上滑动超过50px时触发下一题
				if (deltaY < -50) {
					handleNextQuestion()
				}
			}
		}
	}

	const handleSwipeEnd = () => {
		setSwipeStartY(null)
	}

	const handleNextQuestion = () => {
		// 记录答题结果
		if (onAnswerRecord) {
			const answer = sliderValue <= 50 ? question.options.left : question.options.right
			const selectedOption = `滑块值: ${sliderValue}%`
			onAnswerRecord(
				`chapter2_${question.id}`,
				question.title,
				answer,
				selectedOption
			)
		}
		
		// 完成当前章节并进入下一题
		onComplete({ [question.id]: sliderValue })
	}

	const updateSliderValue = (e: any) => {
		const touch = e.touches?.[0] || e.detail
		if (touch) {
			const rect = e.currentTarget.getBoundingClientRect?.() || { left: 0, width: 300 }
			const clickX = (touch.clientX || touch.x) - rect.left
			// 考虑手柄半径，调整计算范围
			const handleRadius = 7 // 手柄半径（w-14 = 56px，半径 = 28px，但这里用7px作为计算偏移）
			const adjustedWidth = rect.width - handleRadius * 2
			const adjustedClickX = Math.max(handleRadius, Math.min(rect.width - handleRadius, clickX))
			const percentage = ((adjustedClickX - handleRadius) / adjustedWidth) * 100
			const newValue = Math.max(0, Math.min(100, percentage))
			handleSliderChange(newValue)
		}
	}

	return (
		<ChapterContain 
			className="relative overflow-hidden"
			onTouchStart={handleSwipeStart}
			onTouchMove={handleSwipeMove}
			onTouchEnd={handleSwipeEnd}
		>
			{/* 背景圆形 */}
			<View className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
				{/* 大圆 */}
				<View 
					className="absolute -top-20 -right-20 w-80 h-80 rounded-full blur-xl"
					style={{
						background: getBackgroundColor(),
						border: `1px solid ${getBorderColor()}`,
						backdropFilter: 'blur(20px)'
					}}
				/>
				{/* 中圆 */}
				<View 
					className="absolute top-1/3 -left-16 w-48 h-48 rounded-full blur-lg"
					style={{
						background: getBackgroundColor(),
						border: `1px solid ${getBorderColor()}`,
						backdropFilter: 'blur(15px)'
					}}
				/>
				{/* 小圆 */}
				<View 
					className="absolute bottom-1/4 right-1/4 w-32 h-32 rounded-full blur-md"
					style={{
						background: getBackgroundColor(),
						border: `1px solid ${getBorderColor()}`,
						backdropFilter: 'blur(10px)'
					}}
				/>
			</View>
			
			<View className="space-y-4 flex flex-col items-start relative" style={{ zIndex: 1 }}>
				<Text className="text-center text-sm font-medium text-black">
					2/5
				</Text>
				<Text className="text-center text-3xl font-bold text-black leading-relaxed">
					{question.title}
				</Text>
			</View>

			{/* 滑块组件 */}
			<View className="flex-1 flex flex-col justify-center items-center px-4 relative" style={{ zIndex: 1 }}>
				{/* 滑块轨道 */}
				<View className="relative w-full max-w-xs">
					{/* 滑块背景 - 液态玻璃效果 */}
					<View 
						className="w-full h-16 opacity-80 border-2 shadow-xl border-white border-solid rounded-full relative overflow-hidden"
						style={{
							background: `linear-gradient(135deg, ${getBackgroundColor()} 0%, rgba(196, 181, 253, 0.4) 50%, ${getBackgroundColor()} 100%)`,
							backdropFilter: 'blur(20px)',
							boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.3)'
						}}
					>
						{/* 液态效果装饰 */}
						<View 
							className="absolute inset-0 opacity-30"
							style={{
								background: 'radial-gradient(circle at 30% 50%, rgba(255, 255, 255, 0.4) 0%, transparent 50%), radial-gradient(circle at 70% 50%, rgba(255, 255, 255, 0.2) 0%, transparent 50%)'
							}}
						/>
						{/* 高光效果 */}
						<View 
							className="absolute top-0 left-0 w-full h-1/2 rounded-t-full opacity-20"
							style={{
								background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.3), transparent)'
							}}
						/>
					</View>
					
					{/* 滑块手柄 */}
					<View 
						className="absolute top-1/2 transform -translate-y-1/2 w-14 h-14 rounded-full"
						style={{ 
							left: `calc(${(sliderValue / 100) * 100}% - 7px)`, 
							transform: 'translateY(-50%)',
							background: isDragging 
								? 'linear-gradient(135deg, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.95) 100%)'
								: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.8) 100%)',
							backdropFilter: 'blur(15px)',
							border: '3px solid rgba(255, 255, 255, 0.5)',
							boxShadow: isDragging 
								? '0 8px 30px rgba(0, 0, 0, 0.3), inset 0 2px 0 rgba(255, 255, 255, 0.9), 0 0 20px rgba(255, 255, 255, 0.3)'
								: '0 6px 25px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.8), 0 0 15px rgba(255, 255, 255, 0.2)'
						}}
						onTouchStart={handleTouchStart}
						onTouchMove={handleTouchMove}
						onTouchEnd={handleTouchEnd}
					>
						{/* 手柄高光 */}
						<View 
							className="absolute top-2 left-2 w-4 h-4 rounded-full opacity-70"
							style={{
								background: 'radial-gradient(circle, rgba(255, 255, 255, 0.9) 0%, transparent 70%)'
							}}
						/>
						{/* 手柄内圈 */}
						<View 
							className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full opacity-30"
							style={{
								background: `radial-gradient(circle, ${getBorderColor()} 0%, transparent 70%)`
							}}
						/>
					</View>
					
					{/* 滑块轨道触摸区域 */}
					<View 
						className="absolute inset-0"
						onTouchStart={handleTouchStart}
						onTouchMove={handleTouchMove}
						onTouchEnd={handleTouchEnd}
					/>
				</View>

				{/* 滑块标签 */}
				<View className="flex justify-between w-full max-w-xs mt-2 px-2">
					<Text className="text-lg text-black font-medium">
						{question.options.left}
					</Text>
					<Text className="text-lg text-black font-medium">
						{question.options.right}
					</Text>
				</View>
			</View>

			{/* 导航提示 */}
			<View className="flex flex-col items-center pb-8 relative" style={{ zIndex: 1 }}>
				<Text className="text-base text-black">
					向上滑动继续
				</Text>
				<View className="flex flex-col items-center space-y-1 animate-bounce">
					<Text className="text-2xl text-black">↑</Text>
				</View> 
			</View>
		</ChapterContain>
	)
}
