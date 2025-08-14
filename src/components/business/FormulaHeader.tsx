import { View, Text, Image } from '@tarojs/components'
import { BackButton } from '../ui/BackButton'

interface FormulaHeaderProps {
	name: string
	code: string
	description: string
	imageUrl: string
	/** 
	 * 文本渐变样式
	 * - blue: 蓝绿渐变 (45度)
	 * - blue-green: 蓝绿渐变 (135度) - 默认
	 * - premium: 高级三色渐变
	 * - rainbow: 彩虹渐变
	 * - sunset: 日落渐变
	 */
	textGradient?: 'blue' | 'blue-green' | 'premium' | 'rainbow' | 'sunset'
}

export function FormulaHeader({ name, code, description, imageUrl, textGradient = 'blue-green' }: FormulaHeaderProps) {
	const gradientClasses = {
		'blue': 'text-gradient-blue',
		'blue-green': 'text-gradient-blue-green',
		'premium': 'text-gradient-premium',
		'rainbow': 'text-gradient-rainbow',
		'sunset': 'text-gradient-sunset'
	}
	return (
		<View className="relative">
			{/* Banner图片与标题信息一体化 */}
			<View className="relative overflow-hidden h-72">
				<Image
					src={imageUrl}
					className="w-full h-full object-cover"
					mode="aspectFill"
				/>
				{/* 优化的柔焦蒙层 - 上深下浅渐变 */}
				<View className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-black/10" />
				{/* 底部加强遮罩确保文字可读性 */}
				<View className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/60 to-transparent" />
				
				{/* 嵌入的标题信息 */}
				<View className="absolute bottom-0 left-0 right-0 p-5">
					{/* 编号和香调标签化 */}
					<View className="flex flex-wrap items-center justify-center gap-2 mb-3">
						<View className="bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/30">
							<Text className="text-xs text-white font-mono">{code}</Text>
						</View>
						<View className="bg-blue-500/20 backdrop-blur-sm px-3 py-1.5 rounded-full border border-blue-300/30">
							<Text className="text-xs text-white font-medium">{description.split('·')[0].trim()}</Text>
						</View>
						{/* 限定徽章 */}
						{description.includes('限定') && (
							<View className="bg-gradient-to-r from-orange-400 to-red-400 px-3 py-1.5 rounded-full shadow-lg">
								<Text className="text-xs text-white font-bold">春日限定</Text>
							</View>
						)}
					</View>
					
					{/* 放大的香氛名称 */}
					<Text className={`text-3xl w-full flex justify-center font-bold mb-10 drop-shadow-lg ${gradientClasses[textGradient]}`}>
						{name}
					</Text>
				</View>
			</View>
		</View>
	)
} 