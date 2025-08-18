import { View, Text } from '@tarojs/components'
import { Button } from '@/components'
import { useState } from 'react'
import PromotionPage from './PromotionPage'

interface ResultDisplayProps {
	resultData: any
	customName?: string
	testResult?: any
	onComplete?: () => void
}

export default function ResultDisplay({ resultData, customName, onComplete }: ResultDisplayProps) {
	const { formula } = resultData || {}
	const [showPromotion, setShowPromotion] = useState(false)
	const [currentSlide, setCurrentSlide] = useState(0)
	const [touchStartY, setTouchStartY] = useState(0)
	const [touchEndY, setTouchEndY] = useState(0)
	const [isAnimating, setIsAnimating] = useState(false)

	const handleComplete = () => {
		setShowPromotion(true)
	}

	const handlePurchase = () => {
		if (onComplete) {
			onComplete()
		}
	}

	const handleBack = () => {
		setShowPromotion(false)
	}

	const handleNext = () => {
		if (currentSlide < 2 && !isAnimating) {
			setIsAnimating(true)
			setCurrentSlide(currentSlide + 1)
			setTimeout(() => setIsAnimating(false), 300)
		} else if (currentSlide === 2) {
			handleComplete()
		}
	}

	const handlePrev = () => {
		if (currentSlide > 0 && !isAnimating) {
			setIsAnimating(true)
			setCurrentSlide(currentSlide - 1)
			setTimeout(() => setIsAnimating(false), 300)
		}
	}

	// 触摸事件处理
	const handleTouchStart = (e: any) => {
		setTouchStartY(e.touches[0].clientY)
	}

	const handleTouchMove = (e: any) => {
		setTouchEndY(e.touches[0].clientY)
	}

	const handleTouchEnd = () => {
		if (!touchStartY || !touchEndY) return
		
		const distance = touchStartY - touchEndY
		const minDistance = 50 // 最小滑动距离

		if (Math.abs(distance) > minDistance) {
			if (distance > 0) {
				// 向上滑动，下一页
				handleNext()
			} else {
				// 向下滑动，上一页
				handlePrev()
			}
		}

		setTouchStartY(0)
		setTouchEndY(0)
	}

	// 如果显示促销页面，则渲染促销页面
	if (showPromotion) {
		return (
			<PromotionPage
				formulaData={formula}
				customName={customName}
				onPurchase={handlePurchase}
				onBack={handleBack}
			/>
		)
	}

	// 滑动内容配置
	const slides = [
		{
			title: "你的气味维度卡",
			content: (
				<View className="w-full max-w-sm">
					{/* 用户标题 */}
					<View className="mb-8 text-center">
						<Text className="text-sm text-gray-500 tracking-wide">@{customName || '你'}</Text>
						<Text className="text-2xl font-light text-gray-900 mt-2 block tracking-wide">你的气味维度卡</Text>
					</View>

					{/* 维度图表 */}
					<View className="flex justify-between items-end space-x-4">
						{/* 温暖度 */}
						<View className="flex flex-col items-center">
							<View className="w-10 h-16 bg-gray-200 rounded-t-sm flex items-end justify-center mb-3">
								<View className="w-full h-12 bg-gray-400 rounded-t-sm"></View>
							</View>
							<Text className="text-xs text-gray-600 tracking-wide">温暖度</Text>
							<Text className="text-xs text-gray-400 mt-1">72%</Text>
						</View>
						
						{/* 神秘感 */}
						<View className="flex flex-col items-center">
							<View className="w-10 h-16 bg-gray-200 rounded-t-sm flex items-end justify-center mb-3">
								<View className="w-full h-14 bg-gray-400 rounded-t-sm"></View>
							</View>
							<Text className="text-xs text-gray-600 tracking-wide">神秘感</Text>
							<Text className="text-xs text-gray-400 mt-1">78%</Text>
						</View>
						
						{/* 活力值 */}
						<View className="flex flex-col items-center">
							<View className="w-10 h-16 bg-gray-200 rounded-t-sm flex items-end justify-center mb-3">
								<View className="w-full h-16 bg-gray-400 rounded-t-sm"></View>
							</View>
							<Text className="text-xs text-gray-600 tracking-wide">活力值</Text>
							<Text className="text-xs text-gray-400 mt-1">85%</Text>
						</View>
						
						{/* 治愈力 */}
						<View className="flex flex-col items-center">
							<View className="w-10 h-16 bg-gray-200 rounded-t-sm flex items-end justify-center mb-3">
								<View className="w-full h-10 bg-gray-400 rounded-t-sm"></View>
							</View>
							<Text className="text-xs text-gray-600 tracking-wide">治愈力</Text>
							<Text className="text-xs text-gray-400 mt-1">69%</Text>
						</View>
					</View>
				</View>
			)
		},
		{
			title: "性格画像",
			content: (
				<View className="w-full max-w-sm">
					<Text className="text-xl font-light text-gray-900 mb-6 block text-center tracking-wide">性格画像</Text>
					<Text className="text-sm text-gray-600 leading-relaxed text-center">
						你是天生的理想主义者，内心丰富而敏感。追求和谐与真实，善于理解他人情感，在深度思考中寻找人生的意义。
					</Text>
					<Text className="text-xs text-gray-400 mt-4 text-center leading-relaxed">
						朋友们都说你很温暖很真实，因为你敢于活出内心的样子。
					</Text>
				</View>
			)
		},
		{
			title: "隐藏特质",
			content: (
				<View className="w-full max-w-sm">
					<Text className="text-xl font-light text-gray-900 mb-6 block text-center tracking-wide">隐藏特质</Text>
					<Text className="text-sm text-gray-600 leading-relaxed text-center mb-4">
						表面很温和很理性，其实内心极度敏感。你的理想主义是一种清醒，用美好对抗这个现实的世界。
					</Text>
					<View className="text-center">
						<Text className="text-xs text-gray-400 border-t border-gray-200 pt-4 inline-block">
							仅有5%的人拥有如此
						</Text>
					</View>
				</View>
			)
		}
	]

	return (
		<View 
			className="h-screen bg-white flex flex-col"
			onTouchStart={handleTouchStart}
			onTouchMove={handleTouchMove}
			onTouchEnd={handleTouchEnd}
		>
			{/* 主要内容区域 */}
			<View className="flex-1 flex items-center justify-center px-6">
				<View 
					className={`w-full max-w-md p-8 transition-all duration-300 ${
						isAnimating ? 'transform translate-y-4 opacity-80' : 'transform translate-y-0 opacity-100'
					}`}
				>
					{slides[currentSlide].content}
				</View>
			</View>

			{/* 滑动提示 */}
			<View className="flex justify-center items-center py-4">
				<Text className="text-xs text-gray-400 tracking-wide">
					{currentSlide === 0 ? '向上滑动继续' : currentSlide === 2 ? '准备体验你的专属香水' : '上下滑动切换'}
				</Text>
			</View>

			{/* 滑动指示器 */}
			<View className="flex justify-center items-center py-4 space-x-3">
				{slides.map((_, index) => (
					<View 
						key={index}
						className={`w-3 h-3 rounded-full transition-all duration-300 ${
							index === currentSlide ? 'bg-gray-900' : 'bg-gray-200'
						}`}
					/>
				))}
			</View>

			{/* 底部导航按钮 */}
			<View className="px-6 py-8 flex justify-between items-center">
				{/* 上一页按钮 */}
				{currentSlide > 0 && (
					<Button 
						className="px-6 py-3 bg-gray-200 text-gray-700 rounded-none font-light text-sm tracking-wide"
						onClick={handlePrev}
					>
						上一页
					</Button>
				)}
				
				{/* 占位符，保持布局平衡 */}
				{currentSlide === 0 && <View className="w-20" />}

				{/* 下一页按钮 */}
				<Button 
					className="px-8 py-3 bg-gray-900 text-white rounded-none font-light text-sm tracking-wide ml-auto"
					onClick={handleNext}
				>
					{currentSlide === slides.length - 1 ? '开始体验' : '下一页'}
				</Button>
			</View>
		</View>
	)
}
