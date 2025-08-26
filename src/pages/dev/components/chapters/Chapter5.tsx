import { View, Text, Button, Image } from '@tarojs/components'
import { useState, useEffect, useRef } from 'react'
import ChapterContain from './ChapterContain'
import Taro from '@tarojs/taro'

interface Chapter5Props {
	onComplete: (data: any) => void
	data?: any
	onAnswerRecord?: (questionId: string, question: string, answer: string, selectedOption: string) => void
}

// 音量提示组件
const VolumeTip = ({ isVisible, onClose }: { isVisible: boolean; onClose: () => void }) => {
	if (!isVisible) return null

	return (
		<View className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
			<View className="flex items-center space-x-3 p-3">
				{/* 音量图标 */}
				<View className="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
					<Text className="text-white text-xs font-bold">🔊</Text>
				</View>
				
				{/* 提示文字 */}
				<View className="flex-1">
					<Text className="text-sm font-medium text-gray-800">
						请打开声音并调高音量
					</Text>
					<Text className="text-xs text-gray-600">
						获得最佳体验
					</Text>
				</View>
				
				{/* 关闭按钮 */}
				<View 
					className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center cursor-pointer"
					onClick={onClose}
				>
					<Text className="text-gray-600 text-xs">×</Text>
				</View>
			</View>
		</View>
	)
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
	isSelected, 
	isSubmitting, 
	onClick
}: {
	option: { text: string; image: string }
	index: number
	isSelected: boolean
	isSubmitting: boolean
	onClick: () => void
}) => {
	return (
		<View
			className={`relative w-32 h-32 rounded-full overflow-hidden transition-all duration-500 transform cursor-pointer ${
				isSelected
					? 'ring-4 ring-purple-500 ring-opacity-80 shadow-xl scale-110'
					: 'ring-2 ring-gray-200 hover:ring-purple-300 hover:shadow-lg hover:scale-105'
			} ${isSubmitting && !isSelected ? 'opacity-40 scale-95' : ''}`}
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
	const [showVolumeTip, setShowVolumeTip] = useState(true)

	// 初始化音频上下文并自动播放
	useEffect(() => {
		// 防止重复初始化
		if (audioContextRef.current) {
			return
		}

		// 延迟初始化音频，避免页面加载时的卡顿
		const audioInitTimer = setTimeout(() => {
			let audio: Taro.InnerAudioContext | null = null
			let hasStartedPlaying = false // 防止重复播放
			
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
					console.log('音频加载完成')
					// 只在第一次加载完成时播放
					if (!hasStartedPlaying) {
						hasStartedPlaying = true
						setTimeout(() => {
							try {
								if (audio && audioContextRef.current === audio) {
									audio.play()
								}
							} catch (error) {
								console.error('音频播放失败:', error)
							}
						}, 300)
					}
				})
				
				audio.onPlay(() => {
					console.log('音频开始播放')
					setIsPlaying(true)
					// 音频开始播放时隐藏音量提示
					setShowVolumeTip(false)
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
		}, 1000) // 延迟1秒初始化音频
		
		// 清理函数
		return () => {
			clearTimeout(audioInitTimer)
			try {
				// 更安全的音频销毁检查
				const audio = audioContextRef.current
				if (audio && 
					typeof audio === 'object' && 
					audio !== null &&
					audioContextRef.current === audio) { // 确保引用仍然有效
					// 先暂停音频
					if (typeof audio.pause === 'function') {
						try {
							audio.pause()
						} catch (pauseError) {
							console.log('音频暂停失败:', pauseError)
						}
					}
					// 然后销毁
					if (typeof audio.destroy === 'function') {
						try {
							audio.destroy()
						} catch (destroyError) {
							console.log('音频销毁失败:', destroyError)
						}
					}
					// 清空引用
					audioContextRef.current = null
				}
			} catch (error) {
				console.log('音频销毁失败:', error)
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
				
				// 防止快速点击导致的重复操作
				if (isPlaying) {
					console.log('暂停音频')
					audio.pause()
				} else {
					console.log('播放音频')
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
					audioContextRef.current === audio && // 确保引用仍然有效
					typeof audio.pause === 'function' && 
					isPlaying) {
					console.log('答题完成，停止音频')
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
					audio !== null &&
					audioContextRef.current === audio) { // 确保引用仍然有效
					// 先暂停音频
					if (typeof audio.pause === 'function') {
						try {
							audio.pause()
						} catch (pauseError) {
							console.log('音频暂停失败:', pauseError)
						}
					}
					// 然后销毁
					if (typeof audio.destroy === 'function') {
						try {
							audio.destroy()
						} catch (destroyError) {
							console.log('音频销毁失败:', destroyError)
						}
					}
					// 清空引用
					audioContextRef.current = null
				}
			} catch (error) {
				console.log('音频上下文清理失败:', error)
			}
		}
	}, [])

	return (
		<ChapterContain className="bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
			{/* 音量提示 */}
			<VolumeTip 
				isVisible={showVolumeTip} 
				onClose={() => setShowVolumeTip(false)} 
			/>
			
			{/* 主要内容容器 */}
			<View className="max-w-md mx-auto space-y-12">
				{/* 头部区域 */}
				<View className="space-y-2 flex flex-col items-start relative">
					{/* 指示器和音乐控制按钮行 */}
					<View className="w-full flex justify-between items-center">
						<Text className="text-center text-sm font-medium text-black">
							5/5
						</Text>
						
						{/* 音乐控制区域 */}
						<View className="flex items-center space-x-3">
							<AudioWaveform isPlaying={isPlaying} onClick={handlePlayMusic} />
						</View>
					</View>
					
					{/* 标题区域 */}
					<View className="text-left space-y-4">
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
						/>

						<OptionCard
							option={question.options[2]}
							index={2}
							isSelected={selectedAnswer === 2}
							isSubmitting={isSubmitting}
							onClick={() => handleAnswer(2)}
						/>
					</View>
				</View>
			</View>
		</ChapterContain>
	)
}
