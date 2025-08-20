import { View, Text, Button, Image } from '@tarojs/components'
import { useState, useEffect, useRef } from 'react'
import ChapterContain from './ChapterContain'
import Taro from '@tarojs/taro'

interface Chapter5Props {
	onComplete: (data: any) => void
	data?: any
	onAnswerRecord?: (questionId: string, question: string, answer: string, selectedOption: string) => void
}

// 优化的音频波形组件
const AudioWaveform = ({ isPlaying, onClick }: { isPlaying: boolean; onClick: () => void }) => {
	const [bars, setBars] = useState<number[]>([])

	useEffect(() => {
		if (isPlaying) {
			// 生成更自然的波形数据
			const generateBars = () => {
				const newBars = Array.from({ length: 16 }, (_, i) => {
					// 创建更自然的波形模式
					const baseHeight = 0.3
					const waveHeight = Math.sin(i * 0.4 + Date.now() * 0.01) * 0.4
					const randomVariation = (Math.random() - 0.5) * 0.2
					return Math.max(0.1, Math.min(1, baseHeight + waveHeight + randomVariation))
				})
				setBars(newBars)
			}

			generateBars()
			const interval = setInterval(generateBars, 150)
			
			return () => clearInterval(interval)
		} else {
			// 停止时显示静态波形
			setBars(Array.from({ length: 16 }, () => 0.25))
		}
	}, [isPlaying])

	return (
		<View 
			className="flex items-center justify-center space-x-0.5 cursor-pointer group"
			onClick={onClick}
		>
			{/* 播放/暂停图标 */}
			<View className={`w-6 h-6 rounded-full flex items-center justify-center mr-2 transition-all duration-300 ${
				isPlaying 
					? 'bg-gradient-to-r from-purple-500 to-blue-500 shadow-lg' 
					: 'bg-gray-300 group-hover:bg-gray-400'
			}`}>
				<Text className={`text-white text-xs font-bold transition-all duration-300 ${
					isPlaying ? 'opacity-0' : 'opacity-100'
				}`}>
					▶
				</Text>
			</View>
			
			{/* 波形条 */}
			{bars.map((height, index) => (
				<View
					key={index}
					className={`rounded-full transition-all duration-200 ${
						isPlaying 
							? 'bg-gradient-to-t from-purple-400 to-blue-400 shadow-sm' 
							: 'bg-gray-400'
					}`}
					style={{
						width: '2px',
						height: `${height * 32}px`,
						opacity: isPlaying ? 0.9 : 0.5,
						transform: isPlaying ? `scaleY(${0.8 + Math.random() * 0.4})` : 'scaleY(1)'
					}}
				/>
			))}
		</View>
	)
}

// 选项卡片组件
const OptionCard = ({ 
	option, 
	index, 
	isSelected, 
	isSubmitting, 
	onClick,
	showAnimation,
	animationDelay
}: {
	option: { text: string; image: string }
	index: number
	isSelected: boolean
	isSubmitting: boolean
	onClick: () => void
	showAnimation: boolean
	animationDelay: number
}) => {
	return (
		<View
			className={`relative w-32 h-32 rounded-full overflow-hidden transition-all duration-500 transform cursor-pointer ${
				isSelected
					? 'ring-4 ring-purple-500 ring-opacity-80 shadow-xl scale-110'
					: 'ring-2 ring-gray-200 hover:ring-purple-300 hover:shadow-lg hover:scale-105'
			} ${isSubmitting && !isSelected ? 'opacity-40 scale-95' : ''}`}
			style={{
				opacity: showAnimation ? 1 : 0,
				transform: showAnimation ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.8)',
				transitionDelay: `${animationDelay}ms`,
				transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
			}}
			onClick={onClick}
		>
			{/* 背景图片 */}
			<Image
				src={option.image}
				className="absolute inset-0 w-full h-full object-cover transition-transform duration-500"
				mode="aspectFill"
				style={{
					transform: `scale(${isSelected ? 1.05 : 1})`
				}}
			/>
			
			{/* 渐变遮罩 */}
			<View className={`absolute inset-0 transition-all duration-500 ${
				isSelected 
					? 'bg-gradient-to-t from-black/80 via-black/30 to-transparent' 
					: 'bg-gradient-to-t from-black/70 via-black/20 to-transparent'
			}`} />
			
			{/* 文字内容 */}
			<View className="absolute inset-0 flex flex-col justify-end p-3">
				<Text className={`text-center text-sm font-bold leading-tight transition-all duration-300 ${
					isSelected ? 'text-white drop-shadow-lg' : 'text-white'
				}`}>
					{option.text}
				</Text>
			</View>
			

			
			{/* 选中时的光晕效果 */}
			{isSelected && (
				<View className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400/20 to-blue-400/20 animate-pulse" />
			)}
		</View>
	)
}

const question = {
	id: 5,
	title: '选择你感受到的画面',
	options: [
		{
			text: '清晨的乡间小路',
			image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/options/img1.png'
		},
		{
			text: '夏日湖畔的午后',
			image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/options/img2.png'
		},
		{
			text: '傍晚的街角小店',
			image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/options/img3.png'
		}
	]
}

export default function Chapter5({ onComplete, data, onAnswerRecord }: Chapter5Props) {
	const [selectedAnswer, setSelectedAnswer] = useState<number | null>(data || null)
	const [isPlaying, setIsPlaying] = useState(false)
	const audioContextRef = useRef<Taro.InnerAudioContext | null>(null)
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [showHeader, setShowHeader] = useState(false)
	const [showTitle, setShowTitle] = useState(false)
	const [showOptions, setShowOptions] = useState(false)

	// 初始化音频上下文并自动播放
	useEffect(() => {
		// 优化的页面加载动画序列
		const headerTimer = setTimeout(() => {
			setShowHeader(true)
		}, 200)
		
		const titleTimer = setTimeout(() => {
			setShowTitle(true)
		}, 600)
		
		const optionsTimer = setTimeout(() => {
			setShowOptions(true)
		}, 1000)

		let audio: Taro.InnerAudioContext | null = null
		
		try {
			// 使用Taro的音频API
			audio = Taro.createInnerAudioContext()
			
			// 确保使用HTTPS协议
			const audioUrl = 'https://odefonts.oss-cn-shanghai.aliyuncs.com/audio/%E4%B9%85%E7%9F%B3%E8%AD%B2%20-%20Summer.mp3'
			audio.src = audioUrl
			audio.loop = true
			audio.volume = 0.7
			
			// 添加加载状态监听
			audio.onCanplay(() => {
				console.log('音频加载完成，开始播放')
				// 自动播放音乐
				try {
					audio?.play()
					setIsPlaying(true)
				} catch (error) {
					console.error('音频播放失败:', error)
				}
			})
			
			audio.onPlay(() => {
				console.log('音频开始播放')
				setIsPlaying(true)
			})
			
			audio.onPause(() => {
				console.log('音频暂停')
				setIsPlaying(false)
			})
			
			audio.onStop(() => {
				console.log('音频停止')
				setIsPlaying(false)
			})
			
			audio.onError((res) => {
				console.error('音频播放错误:', res)
				console.error('错误详情:', res.errMsg)
				setIsPlaying(false)
				
				// 尝试使用备用音频源
				if (res.errMsg && res.errMsg.includes('404')) {
					console.log('尝试使用备用音频源...')
					// 这里可以添加备用音频URL
				}
			})
			
			// 添加加载进度监听
			audio.onWaiting(() => {
				console.log('音频加载中...')
			})
			
			audioContextRef.current = audio
		} catch (error) {
			console.error('音频初始化失败:', error)
			setIsPlaying(false)
		}
		
		// 清理函数
		return () => {
			clearTimeout(headerTimer)
			clearTimeout(titleTimer)
			clearTimeout(optionsTimer)
			try {
				// 更安全的音频销毁检查
				if (audio && 
					typeof audio === 'object' && 
					audio !== null) {
					// 先暂停音频
					if (typeof audio.pause === 'function') {
						audio.pause()
					}
					// 然后销毁
					if (typeof audio.destroy === 'function') {
						audio.destroy()
					}
				}
			} catch (error) {
				console.error('音频销毁失败:', error)
			}
		}
	}, [])

	const handlePlayMusic = () => {
		try {
			// 更安全的音频播放控制检查
			const audio = audioContextRef.current
			if (audio && 
				typeof audio === 'object' && 
				audio !== null && 
				audioContextRef.current === audio && // 确保引用仍然有效
				typeof audio.pause === 'function' && 
				typeof audio.play === 'function') {
				if (isPlaying) {
					audio.pause()
				} else {
					audio.play()
				}
			}
		} catch (error) {
			console.error('音频播放控制失败:', error)
		}
	}

	const handleAnswer = (optionIndex: number) => {
		// 防止重复点击
		if (isSubmitting) return
		
		setSelectedAnswer(optionIndex)
		setIsSubmitting(true)
		
		// 记录答题结果
		if (onAnswerRecord) {
			const selectedOption = question.options[optionIndex]
			onAnswerRecord(
				`chapter5_${question.id}`,
				question.title,
				selectedOption.text,
				selectedOption.text
			)
		}
		
		// 停止音乐播放
		setTimeout(() => {
			try {
				// 更安全的音频暂停检查
				const audio = audioContextRef.current
				if (audio && 
					typeof audio === 'object' && 
					audio !== null && 
					typeof audio.pause === 'function' && 
					isPlaying) {
					audio.pause()
				}
			} catch (error) {
				console.error('音频暂停失败:', error)
			}
		}, 1000)
		
		// 完成章节
		setTimeout(() => {
			onComplete({ [question.id]: optionIndex })
		}, 1500)
	}

	// 组件卸载时清理音频
	useEffect(() => {
		return () => {
			try {
				// 更安全的音频上下文销毁检查
				const audio = audioContextRef.current
				if (audio && 
					typeof audio === 'object' && 
					audio !== null) {
					// 先暂停音频
					if (typeof audio.pause === 'function') {
						audio.pause()
					}
					// 然后销毁
					if (typeof audio.destroy === 'function') {
						audio.destroy()
					}
					// 清空引用
					audioContextRef.current = null
				}
			} catch (error) {
				console.error('音频上下文销毁失败:', error)
			}
		}
	}, [])

	return (
		<ChapterContain className="bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
			{/* 主要内容容器 */}
			<View className="max-w-md mx-auto space-y-12">
				{/* 头部区域 */}
				<View className="space-y-8 flex flex-col items-center relative">
					{/* 指示器和音乐控制按钮行 */}
					<View 
						className="w-full flex justify-between items-center"
						style={{
							opacity: showHeader ? 1 : 0,
							transform: showHeader ? 'translateY(0)' : 'translateY(-20px)',
							transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
						}}
					>
						<Text className="text-center text-sm font-medium text-black">
							5/5
						</Text>
						
						{/* 音乐控制区域 */}
						<View className="flex items-center space-x-3">
							<AudioWaveform isPlaying={isPlaying} onClick={handlePlayMusic} />
						</View>
					</View>
					
					{/* 标题区域 */}
					<View 
						className="text-center space-y-4"
						style={{
							opacity: showTitle ? 1 : 0,
							transform: showTitle ? 'translateY(0)' : 'translateY(-20px)',
							transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
							transitionDelay: '200ms'
						}}
					>
						<Text className="text-3xl font-bold text-gray-800 leading-relaxed">
							{question.title}
						</Text>
					</View>
				</View>

				{/* 选项列表 - 三角形布局 */}
				<View className="flex flex-col items-center space-y-12">
					{/* 第一行 - 顶部选项 */}
					<View className="flex justify-center">
						<OptionCard
							option={question.options[0]}
							index={0}
							isSelected={selectedAnswer === 0}
							isSubmitting={isSubmitting}
							onClick={() => handleAnswer(0)}
							showAnimation={showOptions}
							animationDelay={0}
						/>
					</View>

					{/* 第二行 - 底部两个选项 */}
					<View className="flex justify-center space-x-16">
						<OptionCard
							option={question.options[1]}
							index={1}
							isSelected={selectedAnswer === 1}
							isSubmitting={isSubmitting}
							onClick={() => handleAnswer(1)}
							showAnimation={showOptions}
							animationDelay={100}
						/>

						<OptionCard
							option={question.options[2]}
							index={2}
							isSelected={selectedAnswer === 2}
							isSubmitting={isSubmitting}
							onClick={() => handleAnswer(2)}
							showAnimation={showOptions}
							animationDelay={200}
						/>
					</View>
				</View>
			</View>
		</ChapterContain>
	)
}
