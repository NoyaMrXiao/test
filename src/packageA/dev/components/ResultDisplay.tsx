import { View, Text } from '@tarojs/components'
import { Button } from '@/components'
import { useState, useEffect } from 'react'
import React from 'react'
import PromotionPage from './PromotionPage'
import './ResultDisplay.css'
import { IResultData } from '../index'
import { trackEvent } from '@/business/actions/api'

interface ResultDisplayProps {
	resultData: IResultData
	customName?: string
}

export default function ResultDisplay({ resultData, customName }: ResultDisplayProps) {
	const [showPromotion, setShowPromotion] = useState(false)
	const [touchStartY, setTouchStartY] = useState(0)
	const [touchEndY, setTouchEndY] = useState(0)
	const [isAnimating, setIsAnimating] = useState(false)
	const [isLoaded, setIsLoaded] = useState(false)

	// 页面加载动画
	useEffect(() => {
		trackEvent('进入到结果页')
		const timer = setTimeout(() => {
			setIsLoaded(true)
		}, 100)
		return () => clearTimeout(timer)
	}, [])

	const handleComplete = () => {
		setShowPromotion(true)
	}

	const handleBack = () => {
		setShowPromotion(false)
	}

	const handleNext = () => {
		if (!isAnimating) {
			setIsAnimating(true)
			setTimeout(() => {
				handleComplete()
				setIsAnimating(false)
			}, 300)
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
				// 向上滑动，跳转到促销页面
				handleNext()
			}
		}

		setTouchStartY(0)
		setTouchEndY(0)
	}

	// 如果显示促销页面，则渲染促销页面
	if (showPromotion) {
		return (
			<PromotionPage
				resultData={resultData}
				customName={customName}
				onBack={handleBack}
			/>
		)
	}

	return (
		<View
			className="h-full flex-1 bg-bg-primary flex flex-col overflow-hidden"
			onTouchStart={handleTouchStart}
			onTouchMove={handleTouchMove}
			onTouchEnd={handleTouchEnd}
		>
			{/* 主要内容区域 */}
			<View className="flex-1 flex items-center justify-center px-6">
				<View
					className={`w-full max-w-md p-8 transition-all duration-500 ease-out ${isAnimating ? 'transform translate-y-4 opacity-80 scale-95' : 'transform translate-y-0 opacity-100 scale-100'
						} ${isLoaded ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
						}`}
				>
					{/* 合并的气味维度卡和性格画像 */}
					<View className="w-full max-w-sm">
						{/* 用户标题 */}
						<View className="mb-8 text-center animate-fade-in-delay-1">
							<Text className="text-sm text-gray-500 tracking-wide animate-text-glow">@{customName || '你'}</Text>
							<Text className="text-2xl font-light text-gray-900 mt-2 block tracking-wide animate-fade-in-delay-2">你的气味维度卡</Text>
						</View>

						{/* 维度图表 */}
						<View className="flex justify-between items-end space-x-4 mb-8 animate-fade-in-delay-3">
							{/* 温暖度 */}
							<View className="flex flex-col items-center group cursor-pointer transition-transform duration-300 hover:scale-110">
								<View className="w-10 h-16 bg-gray-200 rounded-t-sm flex items-end justify-center mb-3 overflow-hidden relative">
									<View
										className="w-full bg-gradient-to-t from-yellow-500 to-yellow-400 rounded-t-sm transition-all duration-1000 ease-out animate-bar-fill"
										style={{
											'--target-height': `${resultData.warmth}%`,
											height: `${resultData.warmth}%`
										} as React.CSSProperties}
									></View>
									<View className="absolute inset-0 bg-gradient-to-t from-transparent to-white opacity-30"></View>
								</View>
								<Text className="text-xs text-gray-800 tracking-wide group-hover:text-orange-700 transition-colors duration-300 font-medium">温暖度</Text>
								<Text className="text-xs text-gray-700 mt-1 group-hover:text-orange-600 transition-colors duration-300 font-semibold">{resultData.warmth}</Text>
							</View>

							{/* 神秘感 */}
							<View className="flex flex-col items-center group cursor-pointer transition-transform duration-300 hover:scale-110">
								<View className="w-10 h-16 bg-gray-200 rounded-t-sm flex items-end justify-center mb-3 overflow-hidden relative">
									<View
										className="w-full bg-gradient-to-t from-purple-400 to-purple-300 rounded-t-sm transition-all duration-1000 ease-out animate-bar-fill-delay-1"
										style={{
											'--target-height': `${resultData.mystery}%`,
											height: `${resultData.mystery}%`
										} as React.CSSProperties}
									></View>
									<View className="absolute inset-0 bg-gradient-to-t from-transparent to-white opacity-20"></View>
								</View>
								<Text className="text-xs text-gray-600 tracking-wide group-hover:text-purple-600 transition-colors duration-300">神秘感</Text>
								<Text className="text-xs text-gray-400 mt-1 group-hover:text-purple-500 transition-colors duration-300">{resultData.mystery}</Text>
							</View>

							{/* 活力值 */}
							<View className="flex flex-col items-center group cursor-pointer transition-transform duration-300 hover:scale-110">
								<View className="w-10 h-16 bg-gray-200 rounded-t-sm flex items-end justify-center mb-3 overflow-hidden relative">
									<View
										className="w-full bg-gradient-to-t from-green-400 to-green-300 rounded-t-sm transition-all duration-1000 ease-out animate-bar-fill-delay-2"
										style={{
											'--target-height': `${resultData.vitality}%`,
											height: `${resultData.vitality}%`
										} as React.CSSProperties}
									></View>
									<View className="absolute inset-0 bg-gradient-to-t from-transparent to-white opacity-20"></View>
								</View>
								<Text className="text-xs text-gray-600 tracking-wide group-hover:text-green-600 transition-colors duration-300">活力值</Text>
								<Text className="text-xs text-gray-400 mt-1 group-hover:text-green-500 transition-colors duration-300">{resultData.vitality}</Text>
							</View>

							{/* 治愈力 */}
							<View className="flex flex-col items-center group cursor-pointer transition-transform duration-300 hover:scale-110">
								<View className="w-10 h-16 bg-gray-200 rounded-t-sm flex items-end justify-center mb-3 overflow-hidden relative">
									<View
										className="w-full bg-gradient-to-t from-blue-400 to-blue-300 rounded-t-sm transition-all duration-1000 ease-out animate-bar-fill-delay-3"
										style={{
											'--target-height': `${resultData.healing}%`,
											height: `${resultData.healing}%`
										} as React.CSSProperties}
									></View>
									<View className="absolute inset-0 bg-gradient-to-t from-transparent to-white opacity-20"></View>
								</View>
								<Text className="text-xs text-gray-600 tracking-wide group-hover:text-blue-600 transition-colors duration-300">治愈力</Text>
								<Text className="text-xs text-gray-400 mt-1 group-hover:text-blue-500 transition-colors duration-300">{resultData.healing}</Text>
							</View>
						</View>

						{/* 分隔线 */}
						<View className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-8 animate-fade-in-delay-4"></View>

						{/* 性格画像 */}
						<View className="text-center animate-fade-in-delay-5">
							<Text className="text-xl font-light text-gray-900 mb-6 block tracking-wide animate-text-shimmer">性格画像</Text>
							<Text className="text-sm block text-gray-600 leading-relaxed text-center animate-fade-in-delay-6">
								{resultData.personality}
							</Text>
							<Text className="text-xs text-gray-400 mt-4 text-center leading-relaxed animate-fade-in-delay-7">
								{resultData.personalityDescription}
							</Text>
						</View>
					</View>
				</View>
			</View>

			{/* 滑动提示 */}
			<View className="flex justify-center items-center py-4 animate-fade-in-delay-8">
				<View className="flex flex-col items-center">
					<Text className="text-xs text-gray-400 tracking-wide animate-bounce-subtle">
						向上滑动体验你的专属香水
					</Text>
					<View className="flex flex-col items-center space-y-1 animate-bounce">
						<Text className="text-2xl text-black">↑</Text>
					</View>
				</View>
			</View>

			{/* 底部导航按钮 */}
			<View className="px-6 py-8 flex justify-center items-center animate-fade-in-delay-9">
				<Button
					className="px-8 py-3 bg-gray-900 text-white rounded-full font-light text-sm tracking-wide transition-all duration-300 hover:bg-gray-800 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
					onClick={handleNext}
				>
					开始体验
				</Button>
			</View>
		</View>
	)
}
