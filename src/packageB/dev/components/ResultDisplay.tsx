import { View, Text, Button, Swiper, SwiperItem } from '@tarojs/components'
import { useState } from 'react'

interface ResultDisplayProps {
	resultData: any
	customName?: string
	onComplete?: () => void
}

export default function ResultDisplay({ resultData, onComplete }: ResultDisplayProps) {
	const { formula } = resultData || {}
	const [currentSlide, setCurrentSlide] = useState(0)

	const handleComplete = () => {
		if (onComplete) {
			onComplete()
		}
	}

	const handleSlideChange = (e: any) => {
		setCurrentSlide(e.detail.current)
	}

	return (
		<View className="h-screen bg-gradient-to-b from-gray-50 to-white flex flex-col">
			{/* 页面顶部：名称与故事 */}
			<View className="py-20 px-6 flex flex-col items-center text-center bg-gradient-to-b from-white to-gray-50 rounded-b-3xl flex-shrink-0">
				<Text className="text-5xl font-light text-gray-900 mb-6 tracking-wider">
					{formula?.name || '破曉之森'}
				</Text>
				<View className="text-lg text-gray-600 max-w-md leading-relaxed">
					<Text>专属于你的香水配方</Text>
				</View>
			</View>

			{/* 滑动指示器 */}
			<View className="flex justify-center items-center py-4 flex-shrink-0">
				<View className="flex space-x-2">
					{[0, 1, 2].map((index) => (
						<View
							key={index}
							className={`w-3 h-3 rounded-full transition-all duration-300 ${
								currentSlide === index ? 'bg-purple-600' : 'bg-gray-300'
							}`}
						/>
					))}
				</View>
			</View>

			{/* 滑动内容区域 */}
			<View className="flex-1 px-4 overflow-hidden">
				<Swiper
					className="h-full"
					indicatorDots={false}
					autoplay={false}
					circular={true}
					onChange={handleSlideChange}
					style={{ height: '100%' }}
				>
					{/* 第一页：香水特质 */}
					<SwiperItem>
						<View className="py-8 px-6 bg-white rounded-2xl shadow-sm h-full overflow-y-auto">
							<Text className="text-2xl text-gray-900 pb-3 mb-6 border-b border-gray-200 font-semibold">
								你的香水特质
							</Text>
							<View className="space-y-6">
								<View className="text-gray-700 leading-relaxed text-base">
									<Text>这款香水完美契合你的个性，让你在人群中脱颖而出。</Text>
								</View>
								<View className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl border-l-4 border-blue-300">
									<View className="text-gray-800 font-medium leading-relaxed text-base">
										<Text>当你使用这款香水时，你会感受到：</Text>
										<View className="mt-4 space-y-3">
											<Text className="text-blue-700 text-lg">• 内心的平静与安宁</Text>
											<Text className="text-blue-700 text-lg">• 自信与从容的气质</Text>
											<Text className="text-blue-700 text-lg">• 独特的个人魅力</Text>
										</View>
									</View>
								</View>
							</View>
						</View>
					</SwiperItem>

					{/* 第二页：配方详情 */}
					<SwiperItem>
						<View className="py-8 px-6 bg-white rounded-2xl shadow-sm h-full overflow-y-auto">
							<Text className="text-2xl text-gray-900 pb-3 mb-6 border-b border-gray-200 font-semibold">
								你的专属配方
							</Text>
							
							<View className="space-y-6">
								<View>
									<Text className="text-lg text-gray-800 font-semibold mb-4">香调层级</Text>
									<View className="space-y-4">
										<View className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border-l-4 border-green-400">
											<View className="text-gray-700 leading-relaxed text-base">
												<Text className="text-gray-900 font-bold">前调：</Text>
												<Text> 佛手柑、柠檬、薄荷</Text>
											</View>
										</View>
										<View className="bg-gradient-to-r from-pink-50 to-rose-50 p-4 rounded-xl border-l-4 border-pink-400">
											<View className="text-gray-700 leading-relaxed text-base">
												<Text className="text-gray-900 font-bold">中调：</Text>
												<Text> 玫瑰、茉莉、茶叶</Text>
											</View>
										</View>
										<View className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-xl border-l-4 border-amber-400">
											<View className="text-gray-700 leading-relaxed text-base">
												<Text className="text-gray-900 font-bold">后调：</Text>
												<Text> 檀香、雪松、麝香</Text>
											</View>
										</View>
									</View>
								</View>
								
								<View className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-xl border border-gray-200">
									<Text className="text-lg text-gray-800 font-semibold mb-2">香调类型</Text>
									<View className="text-gray-700 leading-relaxed text-base">
										<Text>木质花香调，淡香精 (EDP)，持香时间 5-6 小时</Text>
									</View>
								</View>
							</View>
						</View>
					</SwiperItem>

					{/* 第三页：成分与特点 */}
					<SwiperItem>
						<View className="py-8 px-6 bg-white rounded-2xl shadow-sm h-full overflow-y-auto">
							<View className="space-y-8">
								{/* 配方成分 */}
								{formula?.ingredients && (
									<View>
										<Text className="text-2xl text-gray-900 pb-3 mb-6 border-b border-gray-200 font-semibold">
											你的配方成分
										</Text>
										<View className="space-y-4">
											{formula.ingredients.map((ingredient: any, index: number) => (
												<View key={index} className="space-y-2">
													<View className="flex justify-between items-center">
														<Text className="text-base font-semibold text-gray-800">{ingredient.name}</Text>
														<Text className="text-base font-bold text-gray-900">{ingredient.percentage}%</Text>
													</View>
													<View className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
														<View 
															className="h-full bg-gradient-to-r from-green-400 to-blue-500 rounded-full transition-all duration-700" 
															style={{ width: `${ingredient.percentage}%` }}
														/>
													</View>
												</View>
											))}
										</View>
									</View>
								)}

								{/* 配方特点 */}
								{formula?.characteristics && (
									<View>
										<Text className="text-2xl text-gray-900 pb-3 mb-6 border-b border-gray-200 font-semibold">
											你的香水特点
										</Text>
										<View className="flex flex-wrap gap-3">
											{formula.characteristics.map((char: string, index: number) => (
												<View key={index} className="bg-gradient-to-r from-purple-50 to-indigo-50 px-4 py-2 rounded-full border border-purple-200">
													<Text className="text-sm font-medium text-purple-700">{char}</Text>
												</View>
											))}
										</View>
									</View>
								)}

								{/* 使用建议 */}
								{formula?.recommendation && (
									<View>
										<Text className="text-2xl text-gray-900 pb-3 mb-6 border-b border-gray-200 font-semibold">
											为你推荐的使用方式
										</Text>
										<View className="bg-gradient-to-r from-teal-50 to-cyan-50 p-4 rounded-xl border-l-4 border-teal-300">
											<View className="text-gray-700 leading-relaxed text-base">
												<Text>{formula.recommendation}</Text>
											</View>
										</View>
									</View>
								)}
							</View>
						</View>
					</SwiperItem>
				</Swiper>
			</View>

			{/* 底部操作 */}
			<View className="py-8 px-6 flex-shrink-0">
				<Button 
					className="w-full py-5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl shadow-lg font-semibold tracking-wider text-lg"
					onClick={handleComplete}
				>
					立即拥有你的专属香水
				</Button>
			</View>
		</View>
	)
}
