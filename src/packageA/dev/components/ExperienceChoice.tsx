import { View, Text } from '@tarojs/components'
import { Button } from '@/components'

interface ExperienceChoiceProps {
	onSelect: (type: 'onsite' | 'online') => void
}

export function ExperienceChoice({ onSelect }: ExperienceChoiceProps) {
	
	return (
		<View className="h-screen bg-[#f7f7f5] flex flex-col items-center px-6">
			{/* 标题 */}
			<View className="flex-1 flex items-center justify-center">
				<Text className="block text-4xl font-bold text-black text-center">
					您是在现场体验还是线上体验？
				</Text>
			</View>

			{/* 按钮容器 */}
			<View className="flex flex-col gap-4 w-full max-w-xs mb-20">
				{/* 现场体验按钮 */}
				<Button
					variant="primary"
					size="lg"
					onClick={() => onSelect('onsite')}
				>
					现场体验
				</Button>

				{/* 线上体验按钮 */}
				<Button
					variant="outline"
					size="lg"
					onClick={() => onSelect('online')}
				>
					线上体验
				</Button>
			</View>
		</View>
	)
}

export default ExperienceChoice

