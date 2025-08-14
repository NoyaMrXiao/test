import React from 'react'
import { View, Text } from '@tarojs/components'
import { Card } from '../ui/Card'

interface UserPreferences {
	season: string
	flowerType: string
	style: string
	personality: string
}

interface FragranceFeatureProps {
	formulaName: string
	userPreferences: UserPreferences
}

export function FragranceFeature({ formulaName, userPreferences }: FragranceFeatureProps) {
	const getElegantDescription = () => {
		return `专为${userPreferences.personality}的您量身定制，融合${userPreferences.flowerType}与${userPreferences.season}的美好，诠释${userPreferences.style}的独特魅力。`
	}

	return (
		<View className="mx-3 my-4">
			<View className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-2xl border border-blue-100/50">
				{/* 标题区域 */}
				<View className="text-center mb-3">
					<Text className="text-base font-semibold text-gray-800">香氛特点</Text>
					<View className="w-12 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto mt-2 rounded-full" />
				</View>

				{/* 简化描述 */}
				<View className="bg-white/60 p-3 rounded-lg border border-white/50">
					<Text className="text-sm text-gray-700 leading-relaxed text-center">
						{getElegantDescription()}
					</Text>
				</View>
			</View>
		</View>
	)
} 