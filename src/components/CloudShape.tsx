import { View, Text } from '@tarojs/components'

interface CloudShapeProps {
	width?: number
	height?: number
	color?: string
	className?: string
	children?: React.ReactNode
	textColor?: string
}

export default function CloudShape({ 
	width = 95, 
	height = 96, 
	color = '#F9B7FF',
	className = '',
	children,
	textColor = '#000000'
}: CloudShapeProps) {
	// 根据容器尺寸计算圆形大小，优先使用宽度
	const isFullWidth = className.includes('w-full')
	const isFullHeight = className.includes('h-full')
	const circleSize = isFullWidth ? '50%' : `${width * 0.5}px`
	
	return (
		<View 
			className={`relative ${className}`}
			style={{ 
				width: className.includes('w-full') ? '100%' : `${width}px`, 
				height: className.includes('h-full') ? '100%' : `${height}px`,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center'
			}}
		>
			{/* 顶部圆形 */}
			<View 
				className="absolute rounded-full"
				style={{
					width: circleSize,
					height: circleSize,
					backgroundColor: color,
					top: '0px',
					left: '50%',
					transform: 'translateX(-50%)'
				}}
			/>
			
			{/* 右侧圆形 */}
			<View 
				className="absolute rounded-full"
				style={{
					width: circleSize,
					height: circleSize,
					backgroundColor: color,
					top: '50%',
					right: '0px',
					transform: 'translateY(-50%)'
				}}
			/>
			
			{/* 底部圆形 */}
			<View 
				className="absolute rounded-full"
				style={{
					width: circleSize,
					height: circleSize,
					backgroundColor: color,
					bottom: '0px',
					left: '50%',
					transform: 'translateX(-50%)'
				}}
			/>
			
			{/* 左侧圆形 */}
			<View 
				className="absolute rounded-full"
				style={{
					width: circleSize,
					height: circleSize,
					backgroundColor: color,
					top: '50%',
					left: '0px',
					transform: 'translateY(-50%)'
				}}
			/>
			
			{/* 文字内容 */}
			{children && (
				<Text 
					className="text-sm font-medium relative z-10"
					style={{ color: textColor }}
				>
					{children}
				</Text>
			)}
		</View>
	)
}
