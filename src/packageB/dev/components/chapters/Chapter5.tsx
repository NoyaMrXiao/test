import { View, Text, Button, Image } from '@tarojs/components'
import { useState, useEffect } from 'react'
import ChapterContain from './ChapterContain'
import Taro from '@tarojs/taro'

interface Chapter5Props {
	onComplete: (data: any) => void
	data?: any
	onAnswerRecord?: (questionId: string, question: string, answer: string, selectedOption: string) => void
}

// 音频波形组件
const AudioWaveform = ({ isPlaying, onClick }: { isPlaying: boolean; onClick: () => void }) => {
	const [bars, setBars] = useState<number[]>([])

	useEffect(() => {
		if (isPlaying) {
			// 生成随机波形数据
			const generateBars = () => {
				const newBars = Array.from({ length: 20 }, () => 
					Math.random() * 0.8 + 0.2
				)
				setBars(newBars)
			}

			generateBars()
			const interval = setInterval(generateBars, 200)
			
			return () => clearInterval(interval)
		} else {
			// 停止时显示静态波形
			setBars(Array.from({ length: 20 }, () => 0.3))
		}
	}, [isPlaying])

	return (
		<View 
			className="flex items-center justify-center space-x-1 cursor-pointer hover:opacity-80 transition-opacity duration-300"
			onClick={onClick}
		>
			{bars.map((height, index) => (
				<View
					key={index}
					className={`bg-gray-400 rounded-full transition-all duration-200 ${
						isPlaying ? 'animate-pulse' : ''
					}`}
					style={{
						width: '3px',
						height: `${height * 40}px`,
						opacity: isPlaying ? 0.8 : 0.4
					}}
				/>
			))}
		</View>
	)
}

const question = {
	id: 5,
	title: '选择你感受到的画面',
	subtitle: '闭上眼睛，感受音乐带来的画面',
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
	const [audioContext, setAudioContext] = useState<Taro.InnerAudioContext | null>(null)
	const [isSubmitting, setIsSubmitting] = useState(false)

	// 初始化音频上下文并自动播放
	useEffect(() => {
		// 使用Taro的音频API
		const audio = Taro.createInnerAudioContext()
		
		// 确保使用HTTPS协议
		const audioUrl = 'https://odefonts.oss-cn-shanghai.aliyuncs.com/audio/%E4%B9%85%E7%9F%B3%E8%AD%B2%20-%20Summer.mp3'
		audio.src = audioUrl
		audio.loop = true
		audio.volume = 0.7
		
		// 添加加载状态监听
		audio.onCanplay(() => {
			console.log('音频加载完成，开始播放')
			// 自动播放音乐
			audio.play()
			setIsPlaying(true)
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
		
		setAudioContext(audio)
		
		// 清理函数
		return () => {
			if (audio) {
				audio.destroy()
			}
		}
	}, [])

	const handlePlayMusic = () => {
		if (audioContext) {
			if (isPlaying) {
				audioContext.pause()
			} else {
				audioContext.play()
			}
		}
	}

	const handleAnswer = (optionIndex: number) => {
		// 防止重复点击
		if (isSubmitting) return
		
		setIsSubmitting(true)
		setSelectedAnswer(optionIndex)
		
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
		if (audioContext && isPlaying) {
			audioContext.pause()
		}
		
		// 延迟跳转，让用户看到选中效果
		setTimeout(() => {
			onComplete({ [question.id]: optionIndex })
		}, 800)
	}

	// 组件卸载时清理音频
	useEffect(() => {
		return () => {
			if (audioContext) {
				audioContext.destroy()
			}
		}
	}, [audioContext])

	return (
		<ChapterContain className="bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
			{/* 主要内容容器 */}
			<View className="max-w-md mx-auto space-y-8">
				<View className="space-y-4 flex flex-col items-start relative" style={{ zIndex: 1 }}>
					{/* 指示器和音乐控制按钮行 */}
					<View className="w-full flex justify-between items-center">
						<Text className="text-center text-sm font-medium text-black">
							5/5
						</Text>
						
						{/* 音乐控制区域 */}
						<View className="flex items-center space-x-3">
							{/* 音频波形 */}
							<View className="w-24 h-8 flex items-center justify-center">
								<AudioWaveform isPlaying={isPlaying} onClick={handlePlayMusic} />
							</View>
						</View>
					</View>
					
					<Text className="text-center text-3xl font-bold text-black leading-relaxed">
						{question.title}
					</Text>
				</View>

				{/* 选项列表 - 三角形布局 */}
				<View className="flex flex-col items-center space-y-8">
					{/* 第一行 - 顶部选项 */}
					<View className="flex justify-center">
						<View
							className={`relative w-32 h-32 rounded-full overflow-hidden transition-all duration-700 transform cursor-pointer ${
								isSubmitting && selectedAnswer === 0
									? 'ring-4 ring-purple-500 ring-opacity-70 shadow-2xl scale-125 animate-pulse'
									: selectedAnswer === 0
									? 'ring-4 ring-purple-500 ring-opacity-50 shadow-2xl scale-110'
									: 'ring-2 ring-gray-200 hover:ring-purple-300 hover:shadow-xl hover:scale-110'
							} ${isSubmitting && selectedAnswer !== 0 ? 'opacity-50 scale-95' : ''}`}
							onClick={() => handleAnswer(0)}
						>
							<Image
								src={question.options[0].image}
								className="absolute inset-0 w-full h-full object-cover"
								mode="aspectFill"
							/>
							<View className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
							<View className="absolute inset-0 flex flex-col justify-end p-4">
								<Text className="text-center text-sm font-bold text-white leading-tight">
									{question.options[0].text}
								</Text>
							</View>
							{selectedAnswer === 0 && (
								<View className={`absolute top-2 right-2 w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg border border-white transition-all duration-500 ${
									isSubmitting ? 'scale-125 animate-bounce' : ''
								}`}>
									<Text className="text-white text-xs font-bold">✓</Text>
								</View>
							)}
							<View className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 opacity-0 hover:opacity-100 transition-all duration-300" />
						</View>
					</View>

					{/* 第二行 - 底部两个选项 */}
					<View className="flex justify-center space-x-12">
						<View
							className={`relative w-32 h-32 rounded-full overflow-hidden transition-all duration-700 transform cursor-pointer ${
								isSubmitting && selectedAnswer === 1
									? 'ring-4 ring-purple-500 ring-opacity-70 shadow-2xl scale-125 animate-pulse'
									: selectedAnswer === 1
									? 'ring-4 ring-purple-500 ring-opacity-50 shadow-2xl scale-110'
									: 'ring-2 ring-gray-200 hover:ring-purple-300 hover:shadow-xl hover:scale-110'
							} ${isSubmitting && selectedAnswer !== 1 ? 'opacity-50 scale-95' : ''}`}
							onClick={() => handleAnswer(1)}
						>
							<Image
								src={question.options[1].image}
								className="absolute inset-0 w-full h-full object-cover"
								mode="aspectFill"
							/>
							<View className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
							<View className="absolute inset-0 flex flex-col justify-end p-4">
								<Text className="text-center text-sm font-bold text-white leading-tight">
									{question.options[1].text}
								</Text>
							</View>
							{selectedAnswer === 1 && (
								<View className={`absolute top-2 right-2 w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg border border-white transition-all duration-500 ${
									isSubmitting ? 'scale-125 animate-bounce' : ''
								}`}>
									<Text className="text-white text-xs font-bold">✓</Text>
								</View>
							)}
							<View className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 opacity-0 hover:opacity-100 transition-all duration-300" />
						</View>

						<View
							className={`relative w-32 h-32 rounded-full overflow-hidden transition-all duration-700 transform cursor-pointer ${
								isSubmitting && selectedAnswer === 2
									? 'ring-4 ring-purple-500 ring-opacity-70 shadow-2xl scale-125 animate-pulse'
									: selectedAnswer === 2
									? 'ring-4 ring-purple-500 ring-opacity-50 shadow-2xl scale-110'
									: 'ring-2 ring-gray-200 hover:ring-purple-300 hover:shadow-xl hover:scale-110'
							} ${isSubmitting && selectedAnswer !== 2 ? 'opacity-50 scale-95' : ''}`}
							onClick={() => handleAnswer(2)}
						>
							<Image
								src={question.options[2].image}
								className="absolute inset-0 w-full h-full object-cover"
								mode="aspectFill"
							/>
							<View className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
							<View className="absolute inset-0 flex flex-col justify-end p-4">
								<Text className="text-center text-sm font-bold text-white leading-tight">
									{question.options[2].text}
								</Text>
							</View>
							{selectedAnswer === 2 && (
								<View className={`absolute top-2 right-2 w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg border border-white transition-all duration-500 ${
									isSubmitting ? 'scale-125 animate-bounce' : ''
								}`}>
									<Text className="text-white text-xs font-bold">✓</Text>
								</View>
							)}
							<View className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 opacity-0 hover:opacity-100 transition-all duration-300" />
						</View>
					</View>
				</View>
			</View>
		</ChapterContain>
	)
}
