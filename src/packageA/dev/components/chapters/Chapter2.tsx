import { View, Text } from '@tarojs/components'
import { useState, useMemo } from 'react'
import ChapterContain from './ChapterContain'
import { Slider } from '@tarojs/components'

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
	const [swipeStartY, setSwipeStartY] = useState<number | null>(null)
	const [hasCompleted, setHasCompleted] = useState(false)

	// 使用 useMemo 缓存颜色计算结果
	const colors = useMemo(() => {
		const ratio = sliderValue / 100
		const r = Math.round(COLORS.left.r + (COLORS.right.r - COLORS.left.r) * ratio)
		const g = Math.round(COLORS.left.g + (COLORS.right.g - COLORS.left.g) * ratio)
		const b = Math.round(COLORS.left.b + (COLORS.right.b - COLORS.left.b) * ratio)
		
		return {
			background: `rgba(${r}, ${g}, ${b}, 0.3)`,
			border: `rgba(${r}, ${g}, ${b}, 0.8)`,
			activeColor: `rgb(${r}, ${g}, ${b})`
		}
	}, [sliderValue])

	// Slider拖动中实时更新（这个会在拖动过程中持续触发）
	const handleSliderChanging = (e: any) => {
		setSliderValue(e.detail.value)
	}

	// Slider拖动完成
	const handleSliderChange = (e: any) => {
		setSliderValue(e.detail.value)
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

	// 点击左侧文字，滑块跳转到0
	const handleLeftClick = () => {
		setSliderValue(0)
	}

	// 点击右侧文字，滑块跳转到100
	const handleRightClick = () => {
		setSliderValue(100)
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
					className="absolute -top-20 -right-20 w-80 h-80 rounded-full blur-3xl"
					style={{
						background: colors.background,
						border: `1px solid ${colors.border}`,
						backdropFilter: 'blur(40px)'
					}}
				/>
				<View 
					className="absolute top-1/3 -left-16 w-48 h-48 rounded-full blur-2xl"
					style={{
						background: colors.background,
						border: `1px solid ${colors.border}`,
						backdropFilter: 'blur(30px)'
					}}
				/>
				<View 
					className="absolute bottom-1/4 right-1/4 w-32 h-32 rounded-full blur-xl"
					style={{
						background: colors.background,
						border: `1px solid ${colors.border}`,
						backdropFilter: 'blur(20px)'
					}}
				/>
			</View>
			
			{/* 标题 */}
			<View className="space-y-4 flex flex-col items-start relative" style={{ zIndex: 1 }}>
				<Text className="text-center text-sm font-medium text-black">2/4</Text>
				<Text className="text-left text-3xl font-bold text-black leading-relaxed">
					{question.title}
				</Text>
			</View>

			{/* 滑块组件 */}
			<View className="flex-1 flex flex-col justify-center items-center px-8 relative" style={{ zIndex: 1 }}>
				<View className="w-full flex justify-center items-center">
					{/* 使用Taro Slider组件 
					    - blockSize: 滑柄大小（滑块按钮的尺寸，单位rpx）
					    - 注意：微信小程序Slider组件的滑轨厚度是固定的(2px)，无法通过属性或样式修改
					    - 如需自定义滑轨厚度，需要自己实现一个自定义Slider组件
					*/}
					<Slider
						value={sliderValue}
						min={0}
						max={100}
						step={1}
						showValue={false}
						activeColor={colors.activeColor}
						backgroundColor="rgba(196, 181, 253, 0.4)"
						blockSize={28}
						blockColor="#FFFFFF"
						onChanging={handleSliderChanging}
						onChange={handleSliderChange}
						className="w-full h-2"
					/>
				</View>

				{/* 标签 */}
				<View className="flex justify-between w-full max-w-xs mt-8">
					<Text 
						className="text-lg text-black font-medium cursor-pointer active:opacity-70"
						onClick={handleLeftClick}
					>
						{question.options.left}
					</Text>
					<Text 
						className="text-lg text-black font-medium cursor-pointer active:opacity-70"
						onClick={handleRightClick}
					>
						{question.options.right}
					</Text>
				</View>
			</View>

			{/* 导航提示 */}
			<View className="flex flex-col items-center pb-8 relative" style={{ zIndex: 1 }}>
				<Text className="text-base text-black">向上滑动继续</Text>
				<View className="flex flex-col items-center space-y-1 animate-bounce">
					<Text className="text-2xl text-black">↑</Text>
				</View> 
			</View>
		</ChapterContain>
	)
}
