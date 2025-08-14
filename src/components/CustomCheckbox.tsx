import { View, Text } from '@tarojs/components'
import { useState } from 'react'

interface CustomCheckboxProps {
	checked?: boolean
	onChange?: (checked: boolean) => void
	disabled?: boolean
	size?: 'sm' | 'md' | 'lg'
	color?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'custom'
	customColor?: string
	label?: string
	className?: string
	labelClassName?: string
}

export default function CustomCheckbox({
	checked = false,
	onChange,
	disabled = false,
	size = 'md',
	color = 'primary',
	customColor,
	label,
	className = '',
	labelClassName = ''
}: CustomCheckboxProps) {
	const [isChecked, setIsChecked] = useState(checked)

	const handleToggle = () => {
		if (disabled) return
		
		const newChecked = !isChecked
		setIsChecked(newChecked)
		onChange?.(newChecked)
	}

	// 尺寸配置
	const sizeConfig = {
		sm: {
			checkbox: 'w-4 h-4',
			icon: 'w-2 h-2',
			label: 'text-sm'
		},
		md: {
			checkbox: 'w-5 h-5',
			icon: 'w-3 h-3',
			label: 'text-base'
		},
		lg: {
			checkbox: 'w-6 h-6',
			icon: 'w-4 h-4',
			label: 'text-lg'
		}
	}

	// 颜色配置
	const colorConfig = {
		primary: {
			border: 'border-accent-blue',
			bg: 'bg-accent-blue',
			hover: 'hover:bg-accent-blue-60',
			disabled: 'border-gray-300 bg-gray-100'
		},
		secondary: {
			border: 'border-gray-400',
			bg: 'bg-gray-500',
			hover: 'hover:bg-gray-600',
			disabled: 'border-gray-300 bg-gray-100'
		},
		success: {
			border: 'border-accent-green',
			bg: 'bg-accent-green',
			hover: 'hover:bg-accent-green-60',
			disabled: 'border-gray-300 bg-gray-100'
		},
		warning: {
			border: 'border-yellow-400',
			bg: 'bg-yellow-500',
			hover: 'hover:bg-yellow-600',
			disabled: 'border-gray-300 bg-gray-100'
		},
		danger: {
			border: 'border-red-400',
			bg: 'bg-red-500',
			hover: 'hover:bg-red-600',
			disabled: 'border-gray-300 bg-gray-100'
		},
		custom: {
			border: 'border-current',
			bg: 'bg-current',
			hover: 'hover:opacity-80',
			disabled: 'border-gray-300 bg-gray-100'
		}
	}

	const currentSize = sizeConfig[size]
	const currentColor = colorConfig[color]

	// 自定义颜色样式
	const customStyle = color === 'custom' && customColor ? {
		'--custom-color': customColor,
		borderColor: customColor,
		backgroundColor: isChecked ? customColor : 'transparent'
	} as React.CSSProperties : {}

	const checkboxClasses = [
		'flex items-center justify-center rounded border-2 transition-all duration-200',
		currentSize.checkbox,
		color === 'custom' ? '' : (disabled ? currentColor.disabled : isChecked ? currentColor.bg : currentColor.border),
		color === 'custom' ? '' : (!disabled && !isChecked && currentColor.hover),
		className
	].join(' ')

	const labelClasses = [
		'ml-2 select-none',
		currentSize.label,
		disabled ? 'text-gray-400' : 'text-gray-700',
		labelClassName
	].join(' ')

	return (
		<View className="flex items-center">
			<View
				className={checkboxClasses}
				style={customStyle}
				onClick={handleToggle}
			>
				{isChecked && (
					<View className={`${currentSize.icon} text-white`}>
						{/* 对勾图标 */}
						<View className="relative w-full h-full">
							<View className="absolute top-1/2 left-1/2 w-3/4 h-0.5 bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2 rotate-45"></View>
							<View className="absolute top-1/2 left-1/2 w-1/2 h-0.5 bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2 -rotate-45"></View>
						</View>
					</View>
				)}
			</View>
			{label && (
				<Text className={labelClasses} onClick={handleToggle}>
					{label}
				</Text>
			)}
		</View>
	)
} 