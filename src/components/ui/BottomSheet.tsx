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
}

export function CommonBottomSheet({
	visible,
	title,
	onClose,
	maskClosable = true,
	children,
	className = ''
}: CommonBottomSheetProps) {
	if (!visible) return null

	const handleMaskClick = () => {
		if (maskClosable && onClose) {
			onClose()
		}
	}

	const handleContentClick = (e: any) => {
		// 只在点击内容区域时阻止事件冒泡，避免关闭弹窗
		e.stopPropagation()
	}

	return (
		<View className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center z-50">
			<View 
				className="absolute inset-0"
				onClick={handleMaskClick}
			/>
			<View 
				className={`bg-white rounded-t-3xl w-full max-w-lg mx-auto shadow-2xl animate-slide-up ${className}`}
				onClick={handleContentClick}
			>
				{/* 顶部指示器 */}
				<View className="flex justify-center pt-3 pb-2">
					<View className="w-12 h-1 bg-gray-300 rounded-full"></View>
				</View>

				{/* 弹窗内容 */}
				<View className="px-6 pb-6">
					{title && (
						<View className="text-center mb-6">
							<Text className="text-2xl font-bold text-gray-800 block mb-2">{title}</Text>
						</View>
					)}
					{children}
				</View>
			</View>
		</View>
	)
}

/*
使用示例：

import { BottomSheet } from '@/components'
import { useState } from 'react'

function MyComponent() {
	const [showAuthSheet, setShowAuthSheet] = useState(false)

	const handleGetUserInfo = (userInfo) => {
		console.log('获取到用户信息:', userInfo)
		// 处理用户信息
		setShowAuthSheet(false)
	}

	const handleCancel = () => {
		console.log('用户取消授权')
	}

	return (
		<>
			<Button onClick={() => setShowAuthSheet(true)}>
				获取用户信息
			</Button>
			
			<BottomSheet
				visible={showAuthSheet}
				title="用户信息授权"
				onClose={() => setShowAuthSheet(false)}
				onGetUserInfo={handleGetUserInfo}
				onCancel={handleCancel}
				maskClosable={true}
			/>
		</>
	)
}

通用底部弹窗使用示例：

import { CommonBottomSheet } from '@/components'

function MyComponent() {
	const [showSheet, setShowSheet] = useState(false)

	return (
		<>
			<Button onClick={() => setShowSheet(true)}>
				显示弹窗
			</Button>
			
			<CommonBottomSheet
				visible={showSheet}
				title="标题"
				onClose={() => setShowSheet(false)}
				maskClosable={true}
			>
				<View>自定义内容</View>
			</CommonBottomSheet>
		</>
	)
}
*/ 