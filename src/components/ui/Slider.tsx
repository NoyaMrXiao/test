import { View, Text } from '@tarojs/components'
import { useState, useMemo, useEffect } from 'react'

interface SliderProps {
	value: number
	onChange: (value: number) => void
	onComplete?: (value: number) => void
	min?: number
	max?: number
	step?: number
	disabled?: boolean
	showLabels?: boolean
	leftLabel?: string
	rightLabel?: string
	className?: string
	colors?: {
		background: string
		border: string
	}
	showValue?: boolean
}

export default function Slider({
	value,
	onChange,
	onComplete,
	min = 0,
	max = 100,
	step = 1,
	disabled = false,
	showLabels = true,
	leftLabel = '',
	rightLabel = '',
	className = '',
	colors,
	showValue = false
}: SliderProps) {
	const [sliderPosition, setSliderPosition] = useState<number>(0)
	const [isDragging, setIsDragging] = useState(false)

	// 计算颜色
	const sliderColors = useMemo(() => {
		if (colors) return colors
		
		// 默认颜色配置
		const ratio = (value - min) / (max - min)
		const leftColor = { r: 37, g: 99, b: 235 } // 深蓝色
		const rightColor = { r: 219, g: 39, b: 119 } // 玫红色
		
		const r = Math.round(leftColor.r + (rightColor.r - leftColor.r) * ratio)
		const g = Math.round(leftColor.g + (rightColor.g - leftColor.g) * ratio)
		const b = Math.round(leftColor.b + (rightColor.b - leftColor.b) * ratio)
		
		return {
			background: `rgba(${r}, ${g}, ${b}, 0.3)`,
			border: `rgba(${r}, ${g}, ${b}, 0.8)`
		}
	}, [value, min, max, colors])

	// 初始化滑块位置
	useEffect(() => {
		const containerWidth = 300 // 滑块容器的宽度
		const ratio = (value - min) / (max - min)
		const initialPosition = ratio * containerWidth
		setSliderPosition(initialPosition)
	}, [value, min, max])

	// 触摸处理 - 确保手指与滑块中心完全对齐
	const handleTouch = (e: any) => {
		if (disabled) return
		
		e.preventDefault?.()
		e.stopPropagation?.()
		
		const touch = e.touches?.[0] || e.detail
		if (!touch) return
		
		// 获取触摸容器的位置信息
		const touchContainer = e.currentTarget
		const rect = touchContainer.getBoundingClientRect?.() || { left: 0, width: 300 }
		
		// 计算触摸位置相对于容器的坐标
		const touchX = (touch.clientX || touch.x) - rect.left
		
		// 确保触摸位置在有效范围内
		const clampedTouchX = Math.max(0, Math.min(rect.width, touchX))
		
		// 计算新值
		const ratio = clampedTouchX / rect.width
		const newValue = min + ratio * (max - min)
		const steppedValue = Math.round(newValue / step) * step
		const finalValue = Math.max(min, Math.min(max, steppedValue))
		
		// 设置滑块值和位置 - 直接使用触摸位置，确保手指与滑块中心对齐
		onChange(finalValue)
		setSliderPosition(clampedTouchX)
		
		// 调试信息（开发时可以启用）
		if (process.env.NODE_ENV === 'development') {
			console.log('滑块触摸位置:', {
				rawTouchX: Math.round(touchX),
				clampedTouchX: Math.round(clampedTouchX),
				sliderWidth: Math.round(rect.width),
				ratio: Math.round(ratio * 1000) / 1000,
				newValue: Math.round(newValue * 1000) / 1000,
				finalValue: Math.round(finalValue * 1000) / 1000,
				sliderPosition: Math.round(clampedTouchX),
				rect: {
					left: Math.round(rect.left),
					width: Math.round(rect.width)
				},
				clientX: touch.clientX || touch.x,
				containerLeft: rect.left,
				handleLeft: `${clampedTouchX}px`,
				expectedCenter: `${clampedTouchX}px`,
				touchEvent: e.type,
				// 添加更多调试信息
				touchType: e.touches ? 'touch' : 'mouse',
				touchCount: e.touches?.length || 0
			})
		}
	}

	// 触摸结束处理
	const handleTouchEnd = () => {
		if (isDragging && onComplete) {
			onComplete(value)
		}
		setIsDragging(false)
	}

	return (
		<View className={`relative w-full max-w-xs ${className}`}>
			{/* 滑块轨道 */}
			<View 
				className={`w-full h-10 border-3 shadow-2xl border-black border-solid rounded-full relative ${
					disabled ? 'opacity-50' : ''
				}`}
				style={{
					background: `linear-gradient(135deg, ${sliderColors.background} 0%, rgba(196, 181, 253, 0.6) 50%, ${sliderColors.background} 100%)`,
					backdropFilter: 'blur(20px)',
					boxShadow: '0 15px 50px rgba(0, 0, 0, 0.3), inset 0 2px 0 rgba(255, 255, 255, 0.4), 0 0 20px rgba(255, 255, 255, 0.1)'
				}}
				onTouchStart={(e) => {
					if (!disabled) {
						setIsDragging(true)
						handleTouch(e)
					}
				}}
				onTouchMove={(e) => {
					if (!disabled && isDragging) {
						handleTouch(e)
					}
				}}
				onTouchEnd={disabled ? undefined : handleTouchEnd}
			>
				{/* 轨道装饰效果 */}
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
				className="absolute top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full z-50 pointer-events-none"
				style={{ 
					left: `${sliderPosition}px`, 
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
			>
				{/* 手柄装饰 */}
				<View 
					className="absolute top-1.5 left-1.5 w-3 h-3 rounded-full opacity-70"
					style={{
						background: 'radial-gradient(circle, rgba(255, 255, 255, 0.9) 0%, transparent 70%)'
					}}
				/>
				<View 
					className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full opacity-30"
					style={{
						background: `radial-gradient(circle, ${sliderColors.border} 0%, transparent 70%)`
					}}
				/>
			</View>

			{/* 标签 */}
			{showLabels && (
				<View className="flex justify-between w-full max-w-xs mt-2 px-2">
					<Text className="text-lg text-black font-medium">{leftLabel}</Text>
					<Text className="text-lg text-black font-medium">{rightLabel}</Text>
				</View>
			)}

			{/* 显示当前值 */}
			{showValue && (
				<View className="flex justify-center mt-2">
					<Text className="text-sm text-black font-medium">
						{value}
					</Text>
				</View>
			)}
		</View>
	)
}
