import { View, Text } from '@tarojs/components'
import { Button } from '@/components'
import { useState, useEffect } from 'react'

interface PromotionPageProps {
	formulaData: any
	customName?: string
	onPurchase: () => void
	onBack?: () => void
}

export default function PromotionPage({ formulaData, customName, onPurchase, onBack }: PromotionPageProps) {
	const [isVisible, setIsVisible] = useState(false)
	const [showContent, setShowContent] = useState(false)
	const [showFormula, setShowFormula] = useState(false)
	const [showButtons, setShowButtons] = useState(false)

	useEffect(() => {
		// 页面加载时的动画序列
		setIsVisible(true)
		
		const timer1 = setTimeout(() => {
			setShowContent(true)
		}, 300)
		
		const timer2 = setTimeout(() => {
			setShowFormula(true)
		}, 600)
		
		const timer3 = setTimeout(() => {
			setShowButtons(true)
		}, 900)

		return () => {
			clearTimeout(timer1)
			clearTimeout(timer2)
			clearTimeout(timer3)
		}
	}, [])

	return (
		<View className={`h-screen bg-white flex flex-col transition-all duration-1000 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
			{/* 主要内容区域 */}
			<View className="flex-1 flex items-center justify-center px-6">
				<View className={`w-full max-w-md p-8 transition-all duration-700 ease-out ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
					{/* 产品名称 */}
					<View className="text-center mb-8">
						<Text className={`text-2xl block font-light text-gray-900 mb-4 tracking-wide transition-all duration-800 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
							{formulaData?.name || '破曉之森'}
						</Text>

						<View className={`inline-block border-b border-gray-300 pb-1 transition-all duration-600 ease-out delay-400 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}>
							<Text className="text-sm text-gray-500 tracking-widest uppercase">花香木质调</Text>
						</View>
					</View>

					{/* 香调理由说明 */}
					<View className={`text-center mb-8 transition-all duration-800 ease-out delay-200 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
						<Text className="text-sm block text-gray-600 leading-relaxed text-center mb-4">
							基于你的INFP性格特征，花香木质调完美契合你的理想主义特质。花香调体现你的浪漫情怀和敏感内心，木质调则展现你的深度思考和内在力量。
						</Text>
						<Text className="text-xs text-gray-400 leading-relaxed text-center">
							这个配方能够让你在保持温柔的同时，散发出独特的魅力。
						</Text>
					</View>

					{/* 配方信息 */}
					<View className={`mb-8 transition-all duration-700 ease-out ${showFormula ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
						<Text className="text-xl font-light text-gray-900 mb-6 text-center tracking-wide">香调配方</Text>
						<View className="space-y-4">
							<View className={`flex items-start space-x-4 transition-all duration-600 ease-out delay-600 ${showFormula ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'}`}>
								<View className="w-12 flex-shrink-0">
									<Text className="text-xs text-gray-400 tracking-widest uppercase">前调</Text>
								</View>
								<View className="flex-1">
									<Text className="text-sm block font-light text-gray-900 mb-1">玫瑰、茉莉、铃兰</Text>
									<Text className="text-xs text-gray-500 leading-relaxed">清新浪漫的花香，让你在初次相遇时留下深刻印象</Text>
								</View>
							</View>

							<View className={`flex items-start space-x-4 transition-all duration-600 ease-out delay-800 ${showFormula ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'}`}>
								<View className="w-12 flex-shrink-0">
									<Text className="text-xs text-gray-400 tracking-widest uppercase">中调</Text>
								</View>
								<View className="flex-1">
									<Text className="text-sm block font-light text-gray-900 mb-1">鸢尾花、依兰</Text>
									<Text className="text-xs text-gray-500 leading-relaxed">温暖丰富的层次，展现你内心的深度与优雅</Text>
								</View>
							</View>

							<View className={`flex items-start space-x-4 transition-all duration-600 ease-out delay-1000 ${showFormula ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'}`}>
								<View className="w-12 flex-shrink-0">
									<Text className="text-xs text-gray-400 tracking-widest uppercase">后调</Text>
								</View>
								<View className="flex-1">
									<Text className="text-sm block font-light text-gray-900 mb-1">檀香、雪松</Text>
									<Text className="text-xs text-gray-500 leading-relaxed">沉稳深度的木质调，体现你的成熟与智慧</Text>
								</View>
							</View>
						</View>
					</View>
				</View>
			</View>

			{/* 底部操作区域 */}
			<View className={`px-6 py-8 flex flex-col items-center space-y-4 transition-all duration-700 ease-out ${showButtons ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
				{/* 购买按钮 */}
				<Button 
					className="px-8 py-3 bg-gray-900 text-white rounded-none font-light text-sm tracking-wide transform transition-all duration-300 hover:scale-105 hover:bg-gray-800 active:scale-95"
					onClick={onPurchase}
				>
					¥5.99 立即体验喷香
				</Button>
				
				{/* 查看上一页按钮 */}
				{onBack && (
					<Button 
						className="px-8 py-3 mt-2 bg-gray-100 text-gray-600 rounded-none font-light text-sm tracking-wide transform transition-all duration-300 hover:scale-105 hover:bg-gray-200 active:scale-95"
						onClick={onBack}
					>
						查看上一页
					</Button>
				)}
			</View>
		</View>
	)
}
