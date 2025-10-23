import React from 'react'
import { View, Text, Button as TaroButton } from '@tarojs/components'
import { Button } from './Button'

interface BottomSheetProps {
	visible: boolean
	title?: string
	onClose?: () => void
	onGetUserInfo?: (userInfo: any) => void
	onCancel?: () => void
	maskClosable?: boolean
}

export function BottomSheet({
	visible,
	title = '用户信息授权',
	onClose,
	onGetUserInfo,
	onCancel,
	maskClosable = true
}: BottomSheetProps) {
	if (!visible) return null

	const handleMaskClick = () => {
		if (maskClosable && onClose) {
			onClose()
		}
	}

	const handleGetUserInfo = (e: any) => {
		if (e.detail.userInfo) {
			onGetUserInfo?.(e.detail)
		}
	}

	const handleCancel = () => {
		onCancel?.()
		onClose?.()
	}

	return (
		<View className="fixed inset-0 z-50 flex items-end justify-center">
			{/* 遮罩层 */}
			<View 
				className="absolute inset-0 bg-black/50 backdrop-blur-sm"
				onClick={handleMaskClick}
			/>
			
			{/* 底部弹窗内容 */}
			<View className="relative w-full bg-white rounded-t-3xl shadow-2xl animate-slide-up">
				{/* 顶部拖拽指示器 */}
				<View className="flex justify-center pt-4 pb-2">
					<View className="w-12 h-1.5 bg-gray-300 rounded-full" />
				</View>

				{/* 弹窗内容 */}
				<View className="px-6 pb-8">
					{/* 标题 */}
					<View className="text-center mb-6">
						<Text className="text-xl font-bold text-gray-800 mb-2">{title}</Text>
						<View className="w-16 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full" />
					</View>

					{/* 授权说明 */}
					<View className="bg-gradient-to-br from-blue-50 to-purple-50 p-5 rounded-2xl mb-6">
						<View className="flex items-center mb-3">
							<Text className="text-2xl mr-2">🔐</Text>
							<Text className="text-lg font-semibold text-gray-700">个人信息授权说明</Text>
						</View>
						
						<Text className="text-sm text-gray-600 leading-relaxed mb-4">
							为了为您提供更好的个性化服务体验，我们需要获取您的基本信息：
						</Text>

						<View className="space-y-2 mb-4">
							<View className="flex items-center">
								<View className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-3" />
								<Text className="text-sm text-gray-600">昵称：用于个性化称呼</Text>
							</View>
							<View className="flex items-center">
								<View className="w-1.5 h-1.5 bg-purple-400 rounded-full mr-3" />
								<Text className="text-sm text-gray-600">头像：用于个人资料展示</Text>
							</View>
						</View>

						<Text className="text-xs text-gray-500">
							我们承诺严格保护您的个人隐私，不会向第三方泄露您的信息。
						</Text>
					</View>

					{/* 用户协议 */}
					<View className="bg-gray-50 p-4 rounded-xl mb-6">
						<Text className="text-sm text-gray-600 leading-relaxed">
							点击"同意并授权"即表示您已阅读并同意
							<Text className="text-blue-500 underline">《用户服务协议》</Text>
							和
							<Text className="text-blue-500 underline">《隐私政策》</Text>
							。我们将依法依规收集、使用您的个人信息，为您提供更优质的服务。
						</Text>
					</View>

					{/* 操作按钮 */}
					<View className="space-y-3">
						{/* 授权按钮 */}
						<TaroButton
							openType="getUserInfo"
							onGetUserInfo={handleGetUserInfo}
							className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold py-4 rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
						>
							<Text className="text-white font-bold">同意并授权</Text>
						</TaroButton>

						{/* 取消按钮 */}
						<Button
							variant="ghost"
							size="lg"
							fullWidth
							onClick={handleCancel}
							className="text-gray-500 hover:text-gray-700"
						>
							暂时不授权
						</Button>
					</View>

					{/* 底部说明 */}
					<View className="text-center mt-4">
						<Text className="text-xs text-gray-400">
							授权后可在个人设置中管理您的隐私选项
						</Text>
					</View>
				</View>
			</View>
		</View>
	)
}

// 通用底部弹窗组件
interface CommonBottomSheetProps {
	visible: boolean
	title?: string
	onClose?: () => void
	maskClosable?: boolean
	children?: React.ReactNode
	className?: string
	height?: string
}

export function CommonBottomSheet({
	visible,
	height = '90%',
	title,
	onClose,
	maskClosable = true,
	children,
	className = ''
}: CommonBottomSheetProps) {
	if (!visible) return null

	const handleMaskClick = () => {
		console.log('CommonBottomSheet: 遮罩层被点击')
		if (maskClosable && onClose) {
			console.log('CommonBottomSheet: 调用 onClose')
			onClose()
		}
	}

	// 阻止滑动穿透
	const handleTouchMove = (e: any) => {
		e.stopPropagation()
	}

	return (
		<View 
			className="fixed inset-0 z-50"
			catchMove
			onTouchMove={handleTouchMove}
		>
			{/* 背景遮罩层 - 带模糊效果 */}
			<View 
				className="absolute inset-0 backdrop-blur-sm bg-black/50"
				onClick={handleMaskClick}
				catchMove
			/>
			
			{/* 弹窗容器 - 独立层级，不受模糊影响 */}
			<View className="absolute inset-0 flex items-end justify-center pointer-events-none">
				<View 
					className={`bg-white w-full max-w-lg mx-auto shadow-2xl animate-slide-up rounded-t-3xl relative pointer-events-auto ${className}`}
					style={{ height }}
					onClick={(e) => e.stopPropagation()}
					catchMove
				>
					{/* 关闭按钮 */}
					<View 
						className="absolute -top-10 right-4 w-8 h-8 flex items-center justify-center cursor-pointer z-10"
						onClick={onClose}
					>
						<Text className="text-white text-xl leading-none font-light">×</Text>
					</View>

					{/* 弹窗内容 */}
					<View className="px-6 pb-6 pt-4">
						{title && (
							<View className="text-center mb-6">
								<Text className="text-2xl font-bold text-gray-800 block mb-2">{title}</Text>
							</View>
						)}
						{children}
					</View>
				</View>
			</View>
		</View>
	)
}
