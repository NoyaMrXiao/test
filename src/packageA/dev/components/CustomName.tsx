import { View, Text, Image, Input } from '@tarojs/components'
import { useState, useEffect } from 'react'
import { Button } from '@/components'
import { arrowRightWhite, arrowRightGray } from '@/assets'
import ChapterContain from './chapters/ChapterContain'

interface CustomNameProps {
	onComplete: (data: { name: string; testData?: any }) => void
	testData?: any
}

export default function CustomName({ onComplete, testData }: CustomNameProps) {
	const [name, setName] = useState<string>('')
	const [isVisible, setIsVisible] = useState(false)

	// 组件挂载后触发动画
	useEffect(() => {
		setTimeout(() => {
			setIsVisible(true)
		}, 100)
	}, [])

	const onNameChange = (e: any) => {
		setName(e.detail.value)
	}

	const handleSubmit = () => {
		if (name.trim()) {
			// 传递姓名和测试数据
			onComplete({
				name: name.trim(),
				testData: testData
			})
		}
	}

	const isNameValid = name.trim().length > 0

	return (
		<View
			className="h-screen"
			style={{
				background: 'linear-gradient(135deg, #faf5ff 0%, #fdf2f8 50%, #eef2ff 100%)'
			}}
		>
			<ChapterContain className="flex flex-col items-center px-6">
				{/* 头部 */}
				<View
					className={`flex w-full flex-col items-start transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
						}`}
				>
					<Text className="text-3xl font-bold text-gray-800">
						告诉我
					</Text>
					<Text className="text-5xl text-gray-800 mb-8 leading-relaxed">
						你的名字
					</Text>
				</View>

				{/* 输入框 */}
				<View
					className={`w-full max-w-xs mb-8 transition-all duration-1000 ease-out delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
						}`}
				>
					<View className="relative">
						{/* 渐变背景和边框 */}
						<View
							className="absolute inset-0 rounded-3xl"
							style={{
								background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(236, 72, 153, 0.1) 20%, rgba(99, 102, 241, 0.1) 80%)',
								border: '2px solid',
								borderColor: 'rgba(139, 92, 246, 0.3)',
								boxShadow: '0 8px 32px rgba(139, 92, 246, 0.15)'
							}}
						/>

						<Input
							placeholder="请输入你的名字..."
							value={name}
							style={{
								padding: '8px 16px',
								height: '48px',
							}}
							onInput={onNameChange}
							className="text-black text-base rounded-full bg-gradient-to-r placeholder:text-white/20 from-purple-500/10 via-pink-500/10 to-purple-500/10 backdrop-blur-sm"
						/>
					</View>
				</View>

				{/* 右箭头按钮 */}
				<View
					className={`w-full max-w-sm mb-8 flex justify-center transition-all duration-1000 ease-out delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
						}`}
				>
					<Button
						className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 ${isNameValid ? 'shadow-xl' : 'bg-gray-300 opacity-50'
							}`}
						style={
							isNameValid
								? {
									background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 50%, #6366f1 100%)',
									boxShadow: '0 10px 40px rgba(139, 92, 246, 0.4)'
								}
								: {}
						}
						onClick={handleSubmit}
						disabled={!isNameValid}
					>
						<Image
							src={isNameValid ? arrowRightWhite : arrowRightGray}
							className="w-14 h-14"
						/>
					</Button>
				</View>
			</ChapterContain>
		</View>
	)
}
