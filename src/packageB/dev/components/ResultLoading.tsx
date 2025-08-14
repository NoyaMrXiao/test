import { View, Text } from '@tarojs/components'
import { useEffect, useState } from 'react'

interface ResultLoadingProps {
	testData: any
	onComplete: (data: any) => void
}

export default function ResultLoading({ testData, onComplete }: ResultLoadingProps) {
	const [visibleSteps, setVisibleSteps] = useState<number[]>([])
	const [showPersonalInfo, setShowPersonalInfo] = useState(false)
	const [showMBTI, setShowMBTI] = useState(false)

	const analysisSteps = [
		'你停下脚步，气味在你身边停留。',
		'你触碰旧信，记忆从纸页升起。',
		'你会等人，也更容易让人想念。',
		'你不想听见什么，你只想「听见静」。',
		'你还愿意再读一遍，就像香气从未走远。',
	]

	useEffect(() => {
		// 连贯的流程：个人信息 → 分析过程 → 结果展示
		const timeline = [
			{ action: () => setShowPersonalInfo(true), delay: 300 },
			{ action: () => setVisibleSteps([0]), delay: 1000 },
			{ action: () => setVisibleSteps([0, 1]), delay: 2000 },
			{ action: () => setVisibleSteps([0, 1, 2]), delay: 3000 },
			{ action: () => setVisibleSteps([0, 1, 2, 3]), delay: 4000 },
			{ action: () => setVisibleSteps([0, 1, 2, 3, 4]), delay: 5000 },
			{ action: () => {
				setShowMBTI(true)
			}, delay: 6000 }, // 分析完成后直接显示结果
			{ action: () => {
				// 停留3秒后进入下一步
				const resultData = {
					formula: {
						name: '专属香氛配方',
						description: '基于您的测试结果，我们为您定制了这款专属香氛',
						ingredients: [
							{ name: '玫瑰精油', percentage: 30 },
							{ name: '茉莉精油', percentage: 25 },
							{ name: '柑橘精油', percentage: 20 },
							{ name: '檀香精油', percentage: 15 },
							{ name: '麝香精油', percentage: 10 }
						],
						characteristics: ['清新淡雅', '持久舒适', '适合日常使用'],
						recommendation: '这款配方特别适合您的个人偏好和使用场景'
					},
					testData: testData
				}
				onComplete(resultData)
			}, delay: 9000 }
		]

		// 执行连贯的时间轴
		timeline.forEach(({ action, delay }) => {
			setTimeout(action, delay)
		})

		return () => {
			// 清理定时器
		}
	}, [testData, onComplete])

	// 计算每句话的透明度和层次感
	const getStepOpacity = (stepIndex: number) => {
		if (!visibleSteps.includes(stepIndex)) return 0
		
		const stepOrder = visibleSteps.indexOf(stepIndex)
		const totalVisible = visibleSteps.length
		
		// 营造层次感：越早出现的文字越淡，最新出现的文字最清晰
		if (stepOrder === totalVisible - 1) return 1 // 最新文字
		if (stepOrder === totalVisible - 2) return 0.7 // 第二新文字
		if (stepOrder === totalVisible - 3) return 0.5 // 第三新文字
		if (stepOrder === totalVisible - 4) return 0.4 // 第四新文字
		return 0.2 // 最早的文字
	}

	return (
		<View className="flex min-h-screen items-center justify-center bg-white px-6 py-12">
			<View className="w-full max-w-md space-y-10">
				{/* 连贯的个人信息展示 */}
				<View className={`text-center space-y-4 transition-all duration-1000 ease-in-out ${
					showPersonalInfo ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
				}`}>
					<Text className="block text-2xl font-light text-gray-900 tracking-wide">
						@张三
					</Text>
					<Text className="block text-base text-gray-600 tracking-wide">
						正在推演你的结果
					</Text>
				</View>

				{/* 连贯的探索式文字呈现 */}
				<View className="space-y-3">
					{analysisSteps.map((step, index) => (
						<View 
							key={index} 
							className={`transition-all duration-800 ease-in-out ${
								visibleSteps.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
							}`}
							style={{ 
								opacity: getStepOpacity(index),
								transform: visibleSteps.includes(index) ? 'translateY(0)' : 'translateY(8px)'
							}}
						>
							<Text className="block text-center text-lg leading-relaxed tracking-wide text-gray-900">
								{step}
							</Text>
						</View>
					))}
				</View>

				{/* 连贯的MBTI结果展示 - 在步骤推理下方 */}
				<View className={`text-center space-y-4 transition-all duration-1000 ease-in-out ${
					showMBTI ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
				}`}>
					<Text className="block text-lg text-gray-800 tracking-wide">
						所以
					</Text>
					<Text className="block text-lg text-gray-800 tracking-wide">
						你的中国版MBTI
					</Text>
					<Text className="block text-3xl font-light text-gray-900 tracking-wider">
						是
					</Text>
				</View>

				{/* 连贯的探索提示 */}
				<View className={`text-center transition-all duration-1000 ease-in-out ${
					showMBTI ? 'opacity-0' : 'opacity-100'
				}`}>
					<Text className="text-xs text-gray-400 tracking-wider">
						探索中...
					</Text>
				</View>
			</View>
		</View>
	)
}
