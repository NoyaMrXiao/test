import { View, Text, Image, Input } from '@tarojs/components'
import { useState, useEffect } from 'react'
import { Button } from '@/components'
import { arrowRightWhite, arrowRightGray } from '@/assets'
import ChapterContain from './chapters/ChapterContain'
import { getRandomName } from '@/actions/api_ll'

interface CustomNameProps {
	onComplete: (data: { name: string; testData?: any }) => void
	testData?: any
}

// 默认名称列表
const DEFAULT_NAMES = [
	'天真的和感伤的小说家',
	'关于莉莉周的一切',
	'燃烧女子的肖像',
	'戴珍珠耳环的少女',
	'局外人',
	'查拉图斯特拉如是说',
]

export default function CustomName({ onComplete, testData }: CustomNameProps) {
	const [name, setName] = useState<string>('')
	const [isVisible, setIsVisible] = useState(false)
	const [randomNames, setRandomNames] = useState<string[]>([])

	// 组件挂载后触发动画
	useEffect(() => {
		setTimeout(() => {
			setIsVisible(true)
		}, 100)
		getRandomName().then(setRandomNames)
	}, [])

	const onNameChange = (e: any) => {
		setName(e.detail.value)
	}

	// 快速选择默认名称
	const handleSelectName = (selectedName: string) => {
		setName(selectedName)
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
				<View className={`w-full max-w-xs mb-12 transition-all duration-1000 ease-out delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
					}`}>
					<View className="relative">
						{/* 液态玻璃背景 */}
						<View className="absolute inset-0 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 shadow-2xl" />
						{/* 发光边框 */}
						<View className="absolute inset-0 bg-gradient-to-r from-purple-400/30 via-pink-400/30 to-purple-400/30 rounded-3xl blur-sm" />

						<Input
							className="relative w-full h-12 px-4 py-2 text-sm bg-transparent border-0 rounded-3xl text-gray-800 placeholder-gray-500 focus:outline-none z-10"
							placeholder="输入你的名字..."
							value={name}
							onInput={onNameChange}
							maxlength={20}
							style={{
								textShadow: '0 1px 2px rgba(0,0,0,0.1)'
							}}
						/>
					</View>
				</View>

				{/* 默认名称快速选择 */}
				<View className={`w-full max-w-xs mb-8 transition-all duration-1000 ease-out delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
					}`}>
					<View className="flex flex-wrap gap-2.5 justify-center">
						{randomNames.map((defaultName, index) => (
							<View
								key={index}
								onClick={() => handleSelectName(defaultName)}
								className={`px-3 py-2 rounded-2xl bg-white/60 backdrop-blur-sm border border-solid border-white/30 transition-all duration-300 active:scale-95 ${
									name === defaultName
										? 'bg-gradient-to-r from-purple-400/40 to-pink-400/40 border-purple-300/50 shadow-md'
										: 'hover:bg-white/80'
								}`}
								style={{
									animationDelay: `${0.6 + index * 0.05}s`
								}}
							>
								<Text className="text-xs text-gray-800 whitespace-nowrap">{defaultName}</Text>
							</View>
						))}
					</View>
				</View>


				{/* 右箭头按钮 */}
				<View className={`w-full max-w-sm mb-8 flex justify-center transition-all duration-1000 ease-out delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
					}`}>
					<Button
						className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 ${isNameValid
								? 'bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg hover:shadow-xl transform hover:scale-105'
								: 'bg-gray-300 cursor-not-allowed'
							}`}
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
