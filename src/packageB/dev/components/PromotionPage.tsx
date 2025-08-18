import { View, Text } from '@tarojs/components'
import { Button } from '@/components'

interface PromotionPageProps {
	formulaData: any
	customName?: string
	onPurchase: () => void
	onBack?: () => void
}

export default function PromotionPage({ formulaData, customName, onPurchase }: PromotionPageProps) {
	return (
		<View className="min-h-screen bg-white">
			{/* 主要内容 */}
			<View className="flex-1 px-6 py-8 space-y-8">
				{/* 产品名称 */}
				<View className="text-center">
					<Text className="text-3xl block font-light text-gray-900 mb-4 tracking-wide">
						{formulaData?.name || '破曉之森'}
					</Text>

					<View className="inline-block border-b border-gray-300 pb-1">
						<Text className="text-sm text-gray-500 tracking-widest uppercase">花香木质调</Text>
					</View>
				</View>

				{/* 香调理由说明 */}
				<View className="max-w-2xl mx-auto text-center">
					<Text className="text-base block font-light text-gray-700 mb-4 leading-relaxed">
						基于你的INFP性格特征，花香木质调完美契合你的理想主义特质。花香调体现你的浪漫情怀和敏感内心，木质调则展现你的深度思考和内在力量。
					</Text>
					<Text className="text-sm text-gray-500 leading-relaxed">
						这个配方能够让你在保持温柔的同时，散发出独特的魅力。
					</Text>
				</View>

				{/* 配方信息 */}
				<View className="max-w-3xl mx-auto">
					<Text className="text-lg font-light text-gray-900 mb-6 text-center tracking-wide">香调配方</Text>
					<View className="space-y-6">
						<View className="flex items-start space-x-6">
							<View className="w-12 flex-shrink-0">
								<Text className="text-sm text-gray-400 tracking-widest uppercase">前调</Text>
							</View>
							<View className="flex-1">
								<Text className="text-base block font-light text-gray-900 mb-1">玫瑰、茉莉、铃兰</Text>
								<Text className="text-sm text-gray-500 leading-relaxed">清新浪漫的花香，让你在初次相遇时留下深刻印象</Text>
							</View>
						</View>

						<View className="flex items-start space-x-6">
							<View className="w-12 flex-shrink-0">
								<Text className="text-sm text-gray-400 tracking-widest uppercase">中调</Text>
							</View>
							<View className="flex-1">
								<Text className="text-base block font-light text-gray-900 mb-1">鸢尾花、依兰</Text>
								<Text className="text-sm text-gray-500 leading-relaxed">温暖丰富的层次，展现你内心的深度与优雅</Text>
							</View>
						</View>

						<View className="flex items-start space-x-6">
							<View className="w-12 flex-shrink-0">
								<Text className="text-sm text-gray-400 tracking-widest uppercase">后调</Text>
							</View>
							<View className="flex-1">
								<Text className="text-base block font-light text-gray-900 mb-1">檀香、雪松</Text>
								<Text className="text-sm text-gray-500 leading-relaxed">沉稳深度的木质调，体现你的成熟与智慧</Text>
							</View>
						</View>
					</View>
				</View>
			</View>

			{/* 底部购买按钮 */}
			<View className="px-6 py-6 border-t border-gray-100">
				<Button
					onClick={onPurchase}
				>
					¥5.99 立即体验喷香
				</Button>
			</View>
		</View>
	)
}
