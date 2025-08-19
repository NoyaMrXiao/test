import { View, Text } from '@tarojs/components'
import { useEffect, useState } from 'react'

interface ResultLoadingProps {
	testData: any
	userName?: string
	onComplete: (data: any) => void
}

export default function ResultLoading({ testData, userName, onComplete }: ResultLoadingProps) {
	const [visibleSteps, setVisibleSteps] = useState<number[]>([])
	const [showPersonalInfo, setShowPersonalInfo] = useState(false)
	const [showMBTI, setShowMBTI] = useState(false)

	// 根据用户测试数据生成个性化的分析步骤
	const generateAnalysisSteps = (testData: any) => {
		// 从章节数据中提取用户选择
		const extractUserChoices = (data: any) => {
			if (!data) return []
			
			const choices: number[] = []
			
			// 从各个章节中提取选择
			if (data.chapter1 !== undefined) {
				choices.push(data.chapter1)
			}
			if (data.chapter2 !== undefined) {
				choices.push(data.chapter2)
			}
			if (data.chapter3 !== undefined) {
				choices.push(data.chapter3)
			}
			if (data.chapter4 !== undefined) {
				choices.push(data.chapter4)
			}
			if (data.chapter5 !== undefined) {
				choices.push(data.chapter5)
			}
			
			return choices
		}
		
		const userChoices = extractUserChoices(testData)
		
		if (userChoices.length === 0) {
			// 默认分析步骤
			return [
				'你停下脚步，气味在你身边停留。',
				'你触碰旧信，记忆从纸页升起。',
				'你会等人，也更容易让人想念。',
				'你不想听见什么，你只想「听见静」。',
				'你还愿意再读一遍，就像香气从未走远。',
			]
		}

		const analysisSteps: string[] = []

		// 根据第一题选择分析香调偏好
		if (userChoices.length > 0) {
			const firstChoice = userChoices[0]
			const firstOptions = [
				'多汁花瓣和甜蜜糖果的世界',
				'清幽茶花与厚重老树的森林', 
				'腐朽神秘但生人勿近的古堡'
			]
			const selectedOption = firstOptions[firstChoice] || firstOptions[0]
			
			analysisSteps.push(`你选择了「${selectedOption}」，这揭示了你的内心世界。`)
		}

		// 根据第二题选择分析日常偏好
		if (userChoices.length > 1) {
			const secondChoice = userChoices[1]
			const firstChoice = userChoices[0]
			
			let secondOptions: string[] = []
			if (firstChoice === 0) { // 花果型
				secondOptions = [
					'在阿斯巴甜的簇拥中梦醒',
					'恋人拥抱中的余温和挑逗',
					'黄金宫殿正中的奢靡风情',
					'好莱坞女星的肮脏更衣室',
					'巴黎左岸咖啡厅的马卡龙',
					'英式庄园里的天鹅绒床上'
				]
			} else if (firstChoice === 1) { // 木茶型
				secondOptions = [
					'雪夜松林中的独自冥想',
					'清冽山泉旁的岩上徒步',
					'老城街角外的怀旧书店',
					'极简主义者的干净卧室',
					'晨雾中的东方水墨画前'
				]
			} else if (firstChoice === 2) { // 东方香调
				secondOptions = [
					'清新而澄澈的雨后庭院',
					'大马士革的华尔兹乐曲',
					'苔藓与焚香的秘密花园',
					'普罗旺斯的阳光照耀下'
				]
			}
			
			const selectedSecondOption = secondOptions[secondChoice] || secondOptions[0]
			analysisSteps.push(`你的一天从「${selectedSecondOption}」开始，这塑造了你的生活节奏。`)
		}

		// 根据随机问题的选择分析个性特征
		if (userChoices.length > 2) {
			const randomChoices = userChoices.slice(2)
			
			// 为每个额外的选择生成分析
			randomChoices.forEach((choice, index) => {
				// 根据章节类型生成不同的分析
				const analysisTemplates = [
					`你的第${index + 3}个选择是${choice}，这反映了你的深层偏好。`,
					`你的第${index + 3}个选择是${choice}，这揭示了你的个性特征。`,
					`你的第${index + 3}个选择是${choice}，这体现了你的价值观。`,
					`你的第${index + 3}个选择是${choice}，这展现了你的生活态度。`,
					`你的第${index + 3}个选择是${choice}，这定义了你的个人风格。`
				]
				
				analysisSteps.push(analysisTemplates[index] || analysisTemplates[0])
			})
		}

		// 如果分析步骤不足5个，补充默认步骤
		while (analysisSteps.length < 5) {
			const defaultSteps = [
				'你的选择揭示了内心深处的渴望。',
				'每一个偏好都指向你独特的个性。',
				'你的品味塑造了你的世界。',
				'在香气中，你找到了自己的影子。',
				'这就是你，独一无二的你。'
			]
			analysisSteps.push(defaultSteps[analysisSteps.length - 1] || '你的选择很有意义。')
		}

		// 只返回前5个分析步骤
		return analysisSteps.slice(0, 5)
	}

	const analysisSteps = generateAnalysisSteps(testData)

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
					testData: testData,
					userName: userName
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
						{userName || '@张三'}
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
