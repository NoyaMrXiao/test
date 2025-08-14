import { View, Text } from '@tarojs/components'
import { useState } from 'react'
import CustomCheckbox from './CustomCheckbox'

export default function CustomCheckboxExample() {
	const [checkboxes, setCheckboxes] = useState({
		primary: false,
		secondary: false,
		success: false,
		warning: false,
		danger: false,
		custom: false,
		small: false,
		large: false,
		disabled: true
	})

	const handleChange = (key: string, value: boolean) => {
		setCheckboxes(prev => ({
			...prev,
			[key]: value
		}))
	}

	return (
		<View className="p-6 space-y-6">
			<Text className="text-xl font-bold text-gray-800 mb-4">自定义Checkbox示例</Text>
			
			{/* 不同颜色 */}
			<View className="space-y-3">
				<Text className="text-lg font-semibold text-gray-700">不同颜色</Text>
				<View className="space-y-2">
					<CustomCheckbox
						checked={checkboxes.primary}
						onChange={(value) => handleChange('primary', value)}
						color="primary"
						label="主要颜色 (橙色)"
					/>
					<CustomCheckbox
						checked={checkboxes.secondary}
						onChange={(value) => handleChange('secondary', value)}
						color="secondary"
						label="次要颜色 (灰色)"
					/>
					<CustomCheckbox
						checked={checkboxes.success}
						onChange={(value) => handleChange('success', value)}
						color="success"
						label="成功颜色 (绿色)"
					/>
					<CustomCheckbox
						checked={checkboxes.warning}
						onChange={(value) => handleChange('warning', value)}
						color="warning"
						label="警告颜色 (黄色)"
					/>
					<CustomCheckbox
						checked={checkboxes.danger}
						onChange={(value) => handleChange('danger', value)}
						color="danger"
						label="危险颜色 (红色)"
					/>
					<CustomCheckbox
						checked={checkboxes.custom}
						onChange={(value) => handleChange('custom', value)}
						color="custom"
						customColor="#8B5CF6"
						label="自定义颜色 (紫色)"
					/>
				</View>
			</View>

			{/* 不同尺寸 */}
			<View className="space-y-3">
				<Text className="text-lg font-semibold text-gray-700">不同尺寸</Text>
				<View className="space-y-2">
					<CustomCheckbox
						checked={checkboxes.small}
						onChange={(value) => handleChange('small', value)}
						size="sm"
						color="primary"
						label="小尺寸"
					/>
					<CustomCheckbox
						checked={checkboxes.primary}
						onChange={(value) => handleChange('primary', value)}
						size="md"
						color="primary"
						label="中等尺寸 (默认)"
					/>
					<CustomCheckbox
						checked={checkboxes.large}
						onChange={(value) => handleChange('large', value)}
						size="lg"
						color="primary"
						label="大尺寸"
					/>
				</View>
			</View>

			{/* 禁用状态 */}
			<View className="space-y-3">
				<Text className="text-lg font-semibold text-gray-700">禁用状态</Text>
				<CustomCheckbox
					checked={checkboxes.disabled}
					onChange={(value) => handleChange('disabled', value)}
					disabled={true}
					color="primary"
					label="禁用状态"
				/>
			</View>

			{/* 无标签 */}
			<View className="space-y-3">
				<Text className="text-lg font-semibold text-gray-700">无标签</Text>
				<View className="flex space-x-4">
					<CustomCheckbox
						checked={checkboxes.primary}
						onChange={(value) => handleChange('primary', value)}
						color="primary"
					/>
					<CustomCheckbox
						checked={checkboxes.success}
						onChange={(value) => handleChange('success', value)}
						color="success"
					/>
					<CustomCheckbox
						checked={checkboxes.custom}
						onChange={(value) => handleChange('custom', value)}
						color="custom"
						customColor="#EC4899"
					/>
				</View>
			</View>
		</View>
	)
} 