import { View, Text, Button, Image } from '@tarojs/components'
import { useState } from 'react'
import { chapter1Img } from '@/data/imgUrl'
import ChapterContain from './ChapterContain'

interface Chapter1Props {
	onComplete: (data: any) => void
	data?: any
	onAnswerRecord?: (questionId: string, question: string, answer: string, selectedOption: string) => void
}

const question = {
	id: 1,
	title: '今天的心情更像哪个\n季节?',
	options: [
		{
			name: '春',
			description: '万物复苏,唤醒感官',
			image: chapter1Img.chun
		},
		{
			name: '夏',
			description: '明亮热烈,阳光洒落肌肤',
			image: chapter1Img.xia
		},
		{
			name: '秋',
			description: '风吹落叶般静谧温柔',
			image: chapter1Img.qiu
		},
		{
			name: '冬',
			description: '初雪覆盖天地',
			image: chapter1Img.dong
		}
	]
}

export default function Chapter1({ onComplete, data, onAnswerRecord }: Chapter1Props) {
	const [selectedAnswer, setSelectedAnswer] = useState<number | null>(data || null)
	const [isAnimating, setIsAnimating] = useState(false)
	const [animationPhase, setAnimationPhase] = useState(0) // 0: 初始, 1: 放大中, 2: 完成
	const [maskVisible, setMaskVisible] = useState(false)
	const [cardMaskVisible, setCardMaskVisible] = useState(true)
	const [titleHidden, setTitleHidden] = useState(!!data) // 如果有已保存的数据，标题应该隐藏

	const handleAnswer = (optionIndex: number) => {
		setSelectedAnswer(optionIndex)
		setIsAnimating(true)
		
		// 记录答题结果
		if (onAnswerRecord) {
			const selectedOption = question.options[optionIndex]
			onAnswerRecord(
				`chapter1_${question.id}`,
				question.title,
				selectedOption.name,
				selectedOption.description
			)
		}
		
		// 第一阶段：开始放大动画，同时隐藏标题
		setTimeout(() => {
			setAnimationPhase(1)
			setTitleHidden(true) // 永久隐藏标题
		}, 100)
		
		// 第二阶段：放大完成，开始遮幕动画
		setTimeout(() => {
			setAnimationPhase(2)
			setMaskVisible(true)
		}, 800)
		
		// 第三阶段：卡片遮罩从下往上撤去
		setTimeout(() => {
			setCardMaskVisible(false)
		}, 1000)
		
		// 第四阶段：遮幕从下往上撤去
		setTimeout(() => {
			setMaskVisible(false)
		}, 1400)
		
		// 第五阶段：完成章节
		setTimeout(() => {
			onComplete({ [question.id]: optionIndex })
		}, 1800)
	}

	// 计算选中卡片的transform样式
	const getSelectedCardStyle = (index: number) => {
		if (!isAnimating || selectedAnswer !== index) return {}
		
		// 根据卡片位置计算移动距离
		const isTop = index < 2
		const isLeft = index % 2 === 0
		
		// 计算移动到屏幕中央的距离
		// 假设屏幕中心在容器中央
		const translateX = isLeft ? '50%' : '-50%'
		const translateY = isTop ? '30%' : '-30%'
		
		// 根据动画阶段设置不同的transform
		if (animationPhase === 1) {
			// 放大阶段：逐渐放大并移动
			return {
				transform: `translate(${translateX}, ${translateY}) scale(1.8)`,
				zIndex: 50,
				transition: 'all 0.7s cubic-bezier(0.4, 0, 0.2, 1)'
			}
		} else if (animationPhase === 2) {
			// 完成阶段：保持放大状态
			return {
				transform: `translate(${translateX}, ${translateY}) scale(1.8)`,
				zIndex: 50
			}
		}
		
		return {}
	}

	// 计算其他卡片的样式
	const getOtherCardStyle = (index: number) => {
		if (!isAnimating || selectedAnswer === index) return {}
		
		if (animationPhase >= 1) {
			return {
				opacity: 0,
				transform: 'scale(0.8)',
				transition: 'all 0.5s ease-out',
				pointerEvents: 'none' as const
			}
		}
		
		return {}
	}

	return (
		<ChapterContain className="relative overflow-hidden">
			{/* 遮幕层 - 从下往上撤去 */}
			{isAnimating && animationPhase >= 2 && (
				<View 
					className={`absolute inset-0 bg-white z-50 transition-transform duration-700 ease-in-out ${
						maskVisible ? 'translate-y-0' : '-translate-y-full'
					}`}
				/>
			)}
			
			{/* 问题头部 */}
			<View 
				className={`space-y-4 flex flex-col items-start transition-all duration-500 fade-in-up ${
					titleHidden ? 'opacity-0 transform scale-95' : 'opacity-100'
				}`}
			>
				<Text className="text-center text-sm font-medium text-black">
					1/4
				</Text>
				<Text className="text-start text-3xl font-bold text-black fade-in-up leading-relaxed">
					{question.title}
				</Text>
			</View>
	
			{/* 季节选项卡片网格 */}
			<View
			className="grid grid-cols-2 gap-3 mt-8">
				{question.options.map((option, index) => (
					<View
						key={index}
						className="relative h-56 rounded-t-full overflow-hidden"
						style={{
							...getSelectedCardStyle(index),
							...getOtherCardStyle(index),
						}}
						onClick={() => handleAnswer(index)}
					>
						{/* 背景图片 */}
						<Image
							src={option.image}
							className="absolute inset-0 w-full h-full object-cover blur-sm"
							mode="aspectFill"
						/>

						{/* 遮罩层 */}
						<View 
							className={`absolute inset-0 bg-black bg-opacity-30 transition-transform duration-700 ease-in-out ${
								isAnimating && selectedAnswer === index && !cardMaskVisible 
									? '-translate-y-full' 
									: 'translate-y-0'
							}`}
						/>

						{/* 内容容器 */}
						<View className="absolute inset-0 flex flex-col justify-between p-3">
							{/* 季节名称 - 居中 */}
							<View className="flex-1 flex items-center justify-center">
								<Text className="text-5xl font-bold text-white">
									{option.name}
								</Text>
							</View>
							
							{/* 描述文本 - 底部 */}
							<Text className="text-sm text-center text-white leading-relaxed">
								{option.description}
							</Text>
						</View>
					</View>
				))}
			</View>
		</ChapterContain>
	)
}
