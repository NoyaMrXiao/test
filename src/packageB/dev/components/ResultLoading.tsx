import { View, Text } from '@tarojs/components'
import { useEffect, useState } from 'react'
import { submitTestData } from '@/actions/api'

interface ResultLoadingProps {
	testData: any
	userName?: string
	onComplete: (data: any) => void
}

export default function ResultLoading({ testData, userName, onComplete }: ResultLoadingProps) {
	const [visibleSteps, setVisibleSteps] = useState<number[]>([])
	const [showPersonalInfo, setShowPersonalInfo] = useState(false)
	const [showMBTI, setShowMBTI] = useState(false)
	const [isLoading, setIsLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)
	const [apiResult, setApiResult] = useState<any>(null)

	// 调试信息：组件挂载时打印props
	useEffect(() => {
		console.log('🚀 ResultLoading组件挂载')
		console.log('📊 接收到的props:')
		console.log('  - testData:', testData)
		console.log('  - userName:', userName)
		console.log('  - onComplete:', typeof onComplete)
		
		// 检查testData的类型和内容
		if (testData) {
			console.log('✅ testData存在，类型:', typeof testData)
			console.log('🔍 testData内容:', testData)
			if (typeof testData === 'object') {
				console.log('📋 testData的键:', Object.keys(testData))
			}
		} else {
			console.warn('⚠️  testData为null或undefined')
		}
	}, [testData, userName, onComplete])

	// 根据用户测试数据生成个性化的分析步骤
	const generateAnalysisSteps = (testData: any) => {
		// 检查testData是否存在
		if (!testData) {
			console.warn('⚠️  generateAnalysisSteps: testData为null或undefined，使用默认步骤')
			return [
				'你停下脚步，气味在你身边停留。',
				'你触碰旧信，记忆从纸页升起。',
				'你会等人，也更容易让人想念。',
				'你不想听见什么，你只想「听见静」。',
				'你还愿意再读一遍，就像香气从未走远。',
			]
		}
		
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
			analysisSteps.push(`你的日常偏好是「${selectedSecondOption}」，这反映了你的生活态度。`)
		}

		// 根据第三题选择分析情感状态
		if (userChoices.length > 2) {
			const thirdChoice = userChoices[2]
			const thirdOptions = [
				'你渴望被理解，也愿意理解他人',
				'你追求完美，但也能接受不完美',
				'你独立自主，但也需要温暖的拥抱',
				'你理性冷静，但内心也有柔软的一面'
			]
			const selectedThirdOption = thirdOptions[thirdChoice] || thirdOptions[0]
			analysisSteps.push(`你的情感状态是「${selectedThirdOption}」，这展现了你的内心世界。`)
		}

		// 根据第四题选择分析未来期望
		if (userChoices.length > 3) {
			const fourthChoice = userChoices[3]
			const fourthOptions = [
				'你希望找到属于自己的独特香气',
				'你期待通过香气表达内心的情感',
				'你想要一款能陪伴你度过不同时刻的香水',
				'你渴望发现能激发灵感的香调组合'
			]
			const selectedFourthOption = fourthOptions[fourthChoice] || fourthOptions[0]
			analysisSteps.push(`你对未来的期望是「${selectedFourthOption}」，这指引着你的选择方向。`)
		}

		// 根据第五题选择分析个性特征
		if (userChoices.length > 4) {
			const fifthChoice = userChoices[4]
			const fifthOptions = [
				'你是一个充满想象力的梦想家',
				'你是一个脚踏实地的实干家',
				'你是一个追求平衡的和谐者',
				'你是一个勇于探索的冒险家'
			]
			const selectedFifthOption = fifthOptions[fifthChoice] || fifthOptions[0]
			analysisSteps.push(`你的个性特征是「${selectedFifthOption}」，这决定了你的香调偏好。`)
		}

		return analysisSteps
	}

	// 发送测试数据到API
	const sendTestDataToAPI = async () => {
		if (isLoading) return
		
		setIsLoading(true)
		setError(null)
		
		try {
			// 检查testData是否存在
			if (!testData) {
				console.warn('⚠️  testData为null或undefined，无法发送API请求')
				setError('测试数据缺失，无法生成个性化结果')
				return
			}
			
			// 构建测试数据
			const testDataToSend = {
				answers: testData.answers || [],
				startTime: testData.startTime || Date.now(),
				endTime: Date.now(),
				totalQuestions: testData.totalQuestions || 0,
				completedQuestions: testData.completedQuestions || 0,
				userName: userName || ''
			}
			
			console.log('📤 ResultLoading组件开始发送测试数据到API:', testDataToSend)
			console.log('🔍 原始testData:', testData)
			
			// 调用API获取结果
			const result = await submitTestData(testDataToSend)
			
			console.log('📥 ResultLoading组件收到API结果:', result)
			
			// 保存API结果
			setApiResult(result)
			
		} catch (err) {
			console.error('❌ ResultLoading组件API请求失败:', err)
			console.error('🚨 错误详情:', {
				error: err,
				testData: testData,
				userName: userName
			})
			setError('获取结果失败，请稍后重试')
		} finally {
			setIsLoading(false)
		}
	}

	// 在组件开始时立即发送API请求
	useEffect(() => {
		console.log('🚀 ResultLoading组件挂载，立即开始发送API请求')
		sendTestDataToAPI()
	}, []) // 空依赖数组，只在组件挂载时执行一次

	// 动画效果的时间轴
	useEffect(() => {
		// 连贯的时间轴：个人信息展示 -> 分析步骤 -> MBTI结果 -> 等待API结果
		const timeline = [
			{ action: () => setShowPersonalInfo(true), delay: 500 },
			{ action: () => setVisibleSteps([0]), delay: 1500 },
			{ action: () => setVisibleSteps([0, 1]), delay: 2500 },
			{ action: () => setVisibleSteps([0, 1, 2]), delay: 3500 },
			{ action: () => setVisibleSteps([0, 1, 2, 3]), delay: 4500 },
			{ action: () => setVisibleSteps([0, 1, 2, 3, 4]), delay: 5500 },
			{ action: () => setShowMBTI(true), delay: 6500 },
			{ 
				action: () => {
					// 检查API是否已完成
					if (apiResult) {
						console.log('✅ 动画完成，API结果已就绪，准备跳转')
						onComplete(apiResult)
					} else if (error) {
						console.log('⚠️  动画完成，API失败，等待用户操作')
						// 如果API失败，不自动跳转，等待用户操作或重试
						// 可以显示重试按钮或其他操作选项
					} else {
						console.log('⏳ 动画完成，API仍在进行中，继续等待...')
						// 如果API还在进行中，继续等待
						// 可以设置一个更长的等待时间，或者显示"正在等待结果"的提示
					}
				}, 
				delay: 7500 
			}
		]

		// 执行连贯的时间轴
		timeline.forEach(({ action, delay }) => {
			setTimeout(action, delay)
		})

		return () => {
			// 清理定时器
		}
	}, [apiResult, error, onComplete])

	// 监听API结果变化，一旦有结果就立即跳转
	useEffect(() => {
		if (apiResult) {
			console.log('🚀 API结果已返回，准备跳转')
			// 延迟一小段时间让用户看到结果已准备就绪的提示
			setTimeout(() => {
				onComplete(apiResult)
			}, 1000)
		}
	}, [apiResult, onComplete])

	// 生成分析步骤
	const analysisSteps = generateAnalysisSteps(testData)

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
						{isLoading ? '正在分析你的结果...' : '正在推演你的结果'}
					</Text>
				</View>

				{/* 错误提示 */}
				{error && (
					<View className="text-center p-3 bg-red-50 border border-red-200 rounded-lg">
						<Text className="text-red-600 text-sm">{error}</Text>
					</View>
				)}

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

				{/* API状态显示 */}
				<View className="text-center space-y-2">
					{isLoading && (
						<Text className="text-sm text-blue-600">正在获取个性化结果...</Text>
					)}
					{apiResult && (
						<View className="space-y-2">
							<Text className="text-sm text-green-600">✅ 结果已准备就绪</Text>
							<Text className="text-xs text-gray-500">即将跳转到配方详情页面...</Text>
						</View>
					)}
					{error && (
						<View className="space-y-2">
							<Text className="text-sm text-red-600">⚠️ 获取结果失败</Text>
							<Text className="text-xs text-gray-500">请检查网络连接或稍后重试</Text>
						</View>
					)}
					{!isLoading && !apiResult && !error && (
						<Text className="text-sm text-gray-600">等待API响应中...</Text>
					)}
				</View>
			</View>
		</View>
	)
}