import React from 'react'
import { View, Text } from '@tarojs/components'
import { Button } from '../ui/Button'

interface ActionButtonsProps {
	onFavorite: () => void
	onRestart: () => void
}

export function ActionButtons({ onFavorite, onRestart }: ActionButtonsProps) {
	return (
		<View className="px-4 mt-6 mb-6">
			<View className="flex gap-4">
				{/* 收藏按钮 */}
				<View className="flex-1">
					<Button
						className="w-full relative overflow-hidden bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200 rounded-2xl py-4 shadow-sm"
						onClick={onFavorite}
					>
						{/* 按钮背景装饰 */}
						<View className="absolute inset-0 bg-gradient-to-r from-pink-100/50 to-rose-100/50" />
						<View className="absolute top-2 right-2 w-8 h-8 bg-pink-200/30 rounded-full blur-lg" />
						
						<View className="relative z-10 flex items-center justify-center gap-2">
							<Text className="text-2xl">💖</Text>
							<Text className="text-pink-600 font-bold text-base">收藏配方</Text>
						</View>
					</Button>
				</View>

				{/* 重新定制按钮 */}
				<View className="flex-1">
					<Button
						className="w-full relative overflow-hidden bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-2xl py-4 shadow-sm"
						onClick={onRestart}
					>
						{/* 按钮背景装饰 */}
						<View className="absolute inset-0 bg-gradient-to-r from-blue-100/50 to-cyan-100/50" />
						<View className="absolute top-2 left-2 w-8 h-8 bg-blue-200/30 rounded-full blur-lg" />
						
						<View className="relative z-10 flex items-center justify-center gap-2">
							<Text className="text-2xl">🔄</Text>
							<Text className="text-blue-600 font-bold text-base">重新定制</Text>
						</View>
					</Button>
				</View>
			</View>
		</View>
	)
} 