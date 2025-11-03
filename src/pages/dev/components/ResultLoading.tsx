import { View, Text } from '@tarojs/components'
import { useEffect, useState } from 'react'
import Taro from '@tarojs/taro'
import { addQuestionnaireResult } from '@/actions/api_ll'

interface ResultLoadingProps {
	testData: any
	userName?: string
}

export default function ResultLoading({ testData, userName }: ResultLoadingProps) {
	const [visibleSteps, setVisibleSteps] = useState<number[]>([])
	const [showPersonalInfo, setShowPersonalInfo] = useState(false)
	const [showMBTI, setShowMBTI] = useState(false)
	const [isLoading, setIsLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)
	const [apiResult, setApiResult] = useState<{recipeId: string} | undefined>(undefined)

	// 调试信息：组件挂载时打印props
	useEffect(() => {
		console.log('🚀 ResultLoading组件挂载')
		console.log('📊 接收到的props:')
		console.log('  - testData:', testData)
		console.log('  - userName:', userName)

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
	}, [testData, userName])

	// 根据用户测试数据生成个性化的分析步骤
	const generateAnalysisSteps = (testData: any) => {
		// 检查testData是否存在
		console.log('🔍 generateAnalysisSteps - testData:', testData)

		// 从章节数据中提取用户选择
		const extractUserChoices = (data: any) => {
			if (!data) {
				console.warn('⚠️  extractUserChoices: data为null或undefined')
				return []
			}

			const choices: any[] = []
			console.log('🔍 extractUserChoices - 原始数据:', data)

			// 方式1：直接从章节字段获取
			if (data.chapter1 !== undefined) {
				choices[0] = data.chapter1
				console.log('✅ 找到chapter1:', data.chapter1)
			}
			if (data.chapter2 !== undefined) {
				choices[1] = data.chapter2
				console.log('✅ 找到chapter2:', data.chapter2)
			}
			if (data.chapter3 !== undefined) {
				choices[2] = data.chapter3
				console.log('✅ 找到chapter3:', data.chapter3)
			}
			if (data.chapter4 !== undefined) {
				choices[3] = data.chapter4
				console.log('✅ 找到chapter4:', data.chapter4)
			}

			// 方式2：从answers数组中提取（如果章节字段没有数据）
			if (choices.filter(c => c !== undefined).length === 0 && data.answers && Array.isArray(data.answers)) {
				console.log('🔍 从answers数组中提取数据:', data.answers)
				data.answers.forEach((answer: any, index: number) => {
					if (answer && answer.selectedOption !== undefined) {
						choices[index] = answer.selectedOption
						console.log(`✅ 从answers[${index}]提取到:`, answer.selectedOption)
					}
				})
			}

			// 过滤掉undefined值
			const validChoices = choices.filter(c => c !== undefined)
			console.log('📊 最终提取的选择:', validChoices)
			return validChoices
		}

		const userChoices = extractUserChoices(testData)
		console.log('🎯 用户选择结果:', userChoices)


		// 定义模板填充内容
		const templates = {
			// 第一章：季节偏好
			chapter1: {
				0: {
					title: '春日探索者',
					description: '你偏爱万物复苏的春日气息',
					personality: '充满活力与希望',
					scene: '春日花园中的漫步者'
				},
				1: {
					title: '夏日热情者',
					description: '你钟情于明亮热烈的夏日阳光',
					personality: '热情而充满活力',
					scene: '夏日海滩上的享受者'
				},
				2: {
					title: '秋日沉思者',
					description: '你被风吹落叶的静谧温柔吸引',
					personality: '内省而富有诗意',
					scene: '秋日森林中的思考者'
				},
				3: {
					title: '冬日静谧者',
					description: '你偏爱初雪覆盖天地的纯净',
					personality: '沉静而深邃',
					scene: '冬日雪原中的冥想者'
				}
			},

			// 第二章：香气强度偏好
			chapter2: {
				left: {
					description: '你更倾向于内敛柔和的香气表达',
					style: '含蓄而优雅',
					approach: '温和而持久'
				},
				right: {
					description: '你更喜欢浓烈张扬的香气呈现',
					style: '大胆而鲜明',
					approach: '强烈而直接'
				}
			},

			// 第三章：场景偏好
			chapter3: {
				0: {
					scene: '花瓣飘落、温柔迷人的氛围',
					mood: '温柔浪漫',
					atmosphere: '充满诗意与梦幻'
				},
				1: {
					scene: '光影洒落、清新明亮的草木意象',
					mood: '清新明朗',
					atmosphere: '充满生机与希望'
				}
			},

			// 第四章：词汇选择（取前3个）
			chapter4: {
				words: ['花园', '街灯', '夏日', '星空', '丝绒', '钟楼', '旷野', '荧幕', '群鸟', '雪原', '晨雾', '草原', '海洋', '云端', '锦缎', '白马', '战鼓', '极光']
			}
		}

		// 生成个性化分析步骤
		const analysisSteps: string[] = []

		// 第一步：基于季节偏好的分析
		if (userChoices.length > 0) {
			const chapter1Choice = userChoices[0]
			console.log('🎯 第一步 - chapter1Choice:', chapter1Choice)
			
			// 从描述字符串中提取季节索引
			let seasonIndex = -1
			if (typeof chapter1Choice === 'string') {
				if (chapter1Choice.includes('万物复苏') || chapter1Choice.includes('春')) {
					seasonIndex = 0
				} else if (chapter1Choice.includes('明亮热烈') || chapter1Choice.includes('夏')) {
					seasonIndex = 1
				} else if (chapter1Choice.includes('风吹落叶') || chapter1Choice.includes('秋')) {
					seasonIndex = 2
				} else if (chapter1Choice.includes('初雪覆盖') || chapter1Choice.includes('冬')) {
					seasonIndex = 3
				}
			} else if (typeof chapter1Choice === 'number') {
				seasonIndex = chapter1Choice
			}
			
			console.log('🌱 解析出的季节索引:', seasonIndex)
			const chapter1Data = templates.chapter1[seasonIndex as keyof typeof templates.chapter1]
			if (chapter1Data) {
				analysisSteps.push(`你是${chapter1Data.title}，${chapter1Data.description}。`)
				console.log('✅ 第一步生成:', analysisSteps[analysisSteps.length - 1])
			} else {
				console.warn('⚠️  第一步 - 未找到对应的模板数据，季节索引:', seasonIndex)
			}
		}

		// 第二步：基于香气强度的分析
		if (userChoices.length > 1) {
			const chapter2Choice = userChoices[1]
			console.log('🎯 第二步 - chapter2Choice:', chapter2Choice)
			
			// 从滑块值字符串中提取数值
			let sliderValue = 50 // 默认值
			if (typeof chapter2Choice === 'string') {
				// 解析 "滑块值: 22.803309122721355%" 格式
				const match = chapter2Choice.match(/滑块值:\s*(\d+\.?\d*)/)
				if (match) {
					sliderValue = parseFloat(match[1])
				}
			} else if (typeof chapter2Choice === 'number') {
				sliderValue = chapter2Choice
			}
			
			console.log('🎚️ 解析出的滑块值:', sliderValue)
			const intensity = sliderValue <= 50 ? 'left' : 'right'
			const chapter2Data = templates.chapter2[intensity]
			if (chapter2Data) {
				analysisSteps.push(`${chapter2Data.description}，你的风格${chapter2Data.style}。`)
				console.log('✅ 第二步生成:', analysisSteps[analysisSteps.length - 1])
			} else {
				console.warn('⚠️  第二步 - 未找到对应的模板数据')
			}
		}

		// 第三步：基于场景偏好的分析
		if (userChoices.length > 2) {
			const chapter3Choice = userChoices[2]
			console.log('🎯 第三步 - chapter3Choice:', chapter3Choice)
			
			// 从描述字符串中提取场景索引
			let sceneIndex = -1
			if (typeof chapter3Choice === 'string') {
				if (chapter3Choice.includes('花瓣飘落') || chapter3Choice.includes('温柔迷人')) {
					sceneIndex = 0
				} else if (chapter3Choice.includes('光影洒落') || chapter3Choice.includes('清新明亮')) {
					sceneIndex = 1
				}
			} else if (typeof chapter3Choice === 'number') {
				sceneIndex = chapter3Choice
			}
			
			console.log('🌸 解析出的场景索引:', sceneIndex)
			const chapter3Data = templates.chapter3[sceneIndex as keyof typeof templates.chapter3]
			if (chapter3Data) {
				analysisSteps.push(`你被「${chapter3Data.scene}」吸引，这反映了你${chapter3Data.mood}的内心世界。`)
				console.log('✅ 第三步生成:', analysisSteps[analysisSteps.length - 1])
			} else {
				console.warn('⚠️  第三步 - 未找到对应的模板数据，场景索引:', sceneIndex)
			}
		}

		// 第四步：基于词汇选择的个性化分析
		if (userChoices.length > 3) {
			const chapter4Choice = userChoices[3]
			console.log('🎯 第四步 - chapter4Choice:', chapter4Choice)
			
			// 从词汇选择字符串中提取词汇数组
			let selectedWords: string[] = []
			if (Array.isArray(chapter4Choice)) {
				selectedWords = chapter4Choice.slice(0, 3)
			} else if (typeof chapter4Choice === 'string') {
				// 解析 "选择了3个词汇: 海洋, 群鸟, 钟楼" 格式
				if (chapter4Choice.includes('选择了') && chapter4Choice.includes('词汇:')) {
					const match = chapter4Choice.match(/词汇:\s*([^，,]+(?:[,，]\s*[^，,]+)*)/)
					if (match) {
						selectedWords = match[1].split(/[,，]\s*/).map(word => word.trim()).slice(0, 3)
					}
				} else {
					selectedWords = [chapter4Choice]
				}
			}
			
			console.log('📝 解析出的词汇数组:', selectedWords)
			
			if (selectedWords.length > 0) {
				const wordDescriptions = selectedWords.map((word: string) => {
					const wordIndex = templates.chapter4.words.indexOf(word)
					if (wordIndex >= 0 && wordIndex < 6) return '自然与生机'
					if (wordIndex >= 6 && wordIndex < 12) return '宁静与思考'
					if (wordIndex >= 12) return '广阔与自由'
					return '独特与个性'
				})
				analysisSteps.push(`你选择的「${selectedWords.join('、')}」体现了你对${wordDescriptions[0]}的向往。`)
				console.log('✅ 第四步生成:', analysisSteps[analysisSteps.length - 1])
			} else {
				console.warn('⚠️  第四步 - 未找到有效的词汇选择')
			}
		}


		console.log('📊 生成的个性化步骤数量:', analysisSteps.length)
		console.log('📝 生成的步骤内容:', analysisSteps)

		// 如果步骤不足4个，添加通用步骤
		while (analysisSteps.length < 4) {
			const defaultSteps = [
				'你的香气选择反映了你独特的个性。',
				'每一种香调都诉说着你内心的故事。',
				'你的偏好揭示了你的生活态度。',
				'香气是你与世界对话的方式。'
			]
			analysisSteps.push(defaultSteps[analysisSteps.length])
		}

		return analysisSteps.slice(0, 4) // 确保只返回4个步骤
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
			const result = await addQuestionnaireResult(testDataToSend)
			

			console.log('📥 ResultLoading组件收到API结果:', result)

			// 保存API结果
			setApiResult({recipeId: result?.id || ''})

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
		// 优化后的连贯时间轴：避免重复执行
		const timeline = [
			// 个人信息展示 - 快速出现
			{ action: () => setShowPersonalInfo(true), delay: 300 },
			
			// 分析步骤逐行出现 - 更紧凑的节奏
			{ action: () => setVisibleSteps([0]), delay: 800 },
			{ action: () => setVisibleSteps([0, 1]), delay: 1400 },
			{ action: () => setVisibleSteps([0, 1, 2]), delay: 2000 },
			{ action: () => setVisibleSteps([0, 1, 2, 3]), delay: 2600 },
			
			// MBTI结果展示 - 在步骤完成后稍作停顿再出现
			{ action: () => setShowMBTI(true), delay: 3600 },
			
			// 最终处理 - 根据API状态决定下一步
			{ 
				action: () => {
					if (apiResult) {
						console.log('✅ 动画完成，API结果已就绪，准备跳转')
						// 给用户一点时间看到"是"字
						setTimeout(() => {
							Taro.navigateTo({
								url: '/packageA/formula-detail/index?recipeId=' + apiResult.recipeId,
							})
						}, 800)
					} else if (error) {
						console.log('⚠️  动画完成，API失败，等待用户操作')
						// 可以显示重试按钮或其他操作选项
					} else {
						console.log('⏳ 动画完成，API仍在进行中，继续等待...')
						// 如果API还在进行中，继续等待
					}
				}, 
				delay: 4600 
			}
		]

		// 执行优化后的时间轴
		timeline.forEach(({ action, delay }) => {
			setTimeout(action, delay)
		})

		return () => {
			// 清理定时器
		}
	}, []) // 移除依赖，只在组件挂载时执行一次

	// 监听API结果变化，一旦有结果就处理
	useEffect(() => {
		if (apiResult) {
			console.log('🚀 API结果已返回，准备跳转')
			// 延迟跳转，让用户看到结果
			setTimeout(() => {
				Taro.redirectTo({
					url: '/packageB/product/index?recipeId=' + apiResult.recipeId+'&from=dev',
				})
			}, 1000)
		}
	}, [apiResult])

	// 生成分析步骤
	const analysisSteps = generateAnalysisSteps(testData)

	// 计算每句话的透明度和层次感
	const getStepOpacity = (stepIndex: number) => {
		if (!visibleSteps.includes(stepIndex)) return 0
		
		const stepOrder = visibleSteps.indexOf(stepIndex)
		const totalVisible = visibleSteps.length
		
		// 优化层次感：更自然的透明度过渡
		if (stepOrder === totalVisible - 1) return 1 // 最新文字 - 最清晰
		if (stepOrder === totalVisible - 2) return 0.85 // 第二新文字 - 稍微淡一点
		if (stepOrder === totalVisible - 3) return 0.7 // 第三新文字 - 更淡
		return 0.55 // 最早的文字 - 更淡
	}

	return (
		<View className="flex min-h-screen items-center justify-center bg-white px-6 py-12">
			<View className="w-full max-w-md space-y-10">
				{/* 连贯的个人信息展示 */}
				<View className={`text-center space-y-4 transition-all duration-700 ease-out ${showPersonalInfo ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
					}`}>
					<Text className="block text-2xl font-light text-gray-900 tracking-wide">
						{userName || '@张三'}
					</Text>
					<View className="flex flex-col items-center space-y-2">
						<Text className="block text-base text-gray-600 tracking-wide">
							{isLoading ? '正在分析你的结果...' : '正在推演你的结果'}
						</Text>
						{/* 分析状态的加载动画 */}
						{isLoading && (
							<View className="flex items-center space-x-2">
								<View className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></View>
								<View className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></View>
								<View className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></View>
							</View>
						)}
					</View>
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
							className={`transition-all duration-600 ease-out ${visibleSteps.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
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
				<View className={`text-center space-y-4 transition-all duration-700 ease-out ${showMBTI ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
					}`}>
					<Text className="block text-lg text-gray-800 tracking-wide">
						所以
					</Text>
					<Text className="block text-lg text-gray-800 tracking-wide">
						你的气味维度卡
					</Text>
					<Text className="block text-3xl font-light text-gray-900 tracking-wider">
						是
					</Text>
				</View>

				{/* 连贯的探索提示 */}
				<View className={`text-center transition-all duration-500 ease-out ${showMBTI ? 'opacity-0' : 'opacity-100'
					}`}>
					<View className="flex flex-col items-center space-y-2">
						{/* 探索中的加载动画 */}
						<View className="flex space-x-1">
							<View className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></View>
							<View className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></View>
							<View className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></View>
						</View>
						<Text className="text-xs text-gray-400 tracking-wider">
							探索中...
						</Text>
					</View>
				</View>

				{/* API状态显示 */}
				<View className="text-center space-y-2">
					{isLoading && (
						<View className="flex flex-col items-center space-y-3">
							{/* 加载圈圈 */}
							<View className="relative">
								<View className="w-8 h-8 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin"></View>
								<View className="absolute inset-0 w-8 h-8 border-2 border-transparent border-t-blue-400 rounded-full animate-spin" style={{ animationDuration: '1.5s', animationDirection: 'reverse' }}></View>
							</View>
							<Text className="text-sm text-blue-600">正在获取个性化结果...</Text>
						</View>
					)}
					{apiResult && (
						<View className="space-y-2">
							<Text className="text-sm block text-green-600">✅ 结果已准备就绪</Text>
							<Text className="text-xs text-gray-500">即将跳转到配方详情页面...</Text>
						</View>
					)}
					{error && (
						<View className="space-y-2">
							<Text className="text-sm block text-red-600">⚠️ 获取结果失败</Text>
							<Text className="text-xs text-gray-500">请检查网络连接或稍后重试</Text>
						</View>
					)}
					{!isLoading && !apiResult && !error && (
						<View className="flex flex-col items-center space-y-3">
							{/* 等待状态的脉冲圈圈 */}
							<View className="w-8 h-8 border-2 border-gray-300 rounded-full animate-pulse"></View>
							<Text className="text-sm text-gray-600">等待API响应中...</Text>
						</View>
					)}
				</View>
			</View>
		</View>
	)
}