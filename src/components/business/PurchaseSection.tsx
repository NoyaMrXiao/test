import { View, Text, Image } from '@tarojs/components'
import { Button } from '../ui/Button'
import Taro from '@tarojs/taro'
import { imgUrl } from '@/data'

interface PurchaseSectionProps {
	price: number
	totalDuration?: string
	remainingUses?: number
	usageCount?: number
	onPurchase: () => void
	onUse?: () => void
	onBuyBottle?: () => void
}

// 整瓶购买卡片组件
export function BuyBottleCard({ onBuyBottle }: { onBuyBottle?: () => void }) {
	return (
		<View className="relative">
			{/* 整瓶购买卡片 - 突出设计 */}
			<View className="bg-gradient-to-br from-primary-10 via-accent-10 to-primary-20 rounded-3xl p-5 border border-primary-20 shadow-md">
				<View className="flex items-center justify-between mb-4">
					<View className="flex items-center gap-3">
						<View className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-md">
							<Image src={imgUrl.buy} className="w-full h-full" mode="widthFix" />
						</View>
						<View>
							<Text className="text-base font-bold block text-gray-800">整瓶购买</Text>
							<Text className="text-sm text-gray-600">30ml 专属定制</Text>
						</View>
					</View>
					<View className="text-right">
						<Text className="text-sm block text-gray-600 font-medium">专属定制</Text>
						<Text className="text-xs block text-gray-500">免费配送</Text>
					</View>
				</View>

				<Button
					onClick={onBuyBottle}
					variant="secondary"
					className="w-full bg-gradient-to-r from-accent to-accent-dark hover:from-accent-dark hover:to-accent shadow-lg"
				>
					<View className="relative z-10 flex items-center justify-center gap-2">
						<Text className="text-base font-bold text-white">整瓶购买</Text>
					</View>
				</Button>
			</View>
		</View>
	)
}

export function PurchaseSection({
	price,
	totalDuration = '6-8小时',
	remainingUses = 0,
	usageCount = 0,
	onPurchase,
	onUse,
	onBuyBottle
}: PurchaseSectionProps) {
	// 判断按钮显示逻辑
	const shouldShowUseButton = Boolean(remainingUses && remainingUses > 0)
	const shouldShowBuyBottleButton = Boolean(usageCount && usageCount > 0)
	const shouldShowPurchaseButton = Boolean((!remainingUses || remainingUses === 0) && (!usageCount || usageCount === 0))
	const shouldShowRepurchaseButton = Boolean(usageCount && usageCount > 0 && (!remainingUses || remainingUses === 0))

	return (
		<View className="px-3 pt-3 mx-9 pb-10">
			{/* 按钮区域 */}
			<View className="flex flex-col gap-4">
				{/* 当 usageCount 不为 0 时显示整瓶购买卡片 */}
				{shouldShowBuyBottleButton && (
					<BuyBottleCard onBuyBottle={onBuyBottle} />
				)}
				{/* 立即购买按钮 - 当 remainingUses 和 usageCount 都为 0 时显示 */}
				{shouldShowPurchaseButton && (
					<PurchaseSectionCTA
						price={price}
						onPurchase={onPurchase}
						totalDuration={totalDuration}
					/>
				)}

				{/* 去使用按钮 - 当 remainingUses 不为 0 时显示 */}
				{shouldShowUseButton && (
					<View className="relative">
						<Button
							onClick={onUse}
							variant="primary"
							className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-lg"
						>
							<View className="relative z-10 flex items-center justify-center gap-3">
								<Text className="text-base font-bold text-white">去喷香</Text>
								<View className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-full">
									<Text className="text-sm font-semibold text-white">剩余 {remainingUses} 次</Text>
								</View>
							</View>
						</Button>
					</View>
				)}

				{/* 再次购买喷香按钮 - 当 usageCount 不为 0 且 remainingUses 为 0 时显示 */}
				{shouldShowRepurchaseButton && (
					<View className="relative">
						<Button
							onClick={onPurchase}
							variant="primary"
							className="w-full bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary shadow-md"
						>
							<View className="relative z-10 flex items-center justify-center gap-3">
								<Text className="text-base font-semibold text-white">再次购买喷香</Text>
								<View className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-full">
									<Text className="text-sm font-medium text-white">¥{price}</Text>
								</View>
							</View>
						</Button>
					</View>
				)}
			</View>

			{/* 服务条款 */}
			<View className="text-center mt-6">
				<Text className="text-xs text-gray-400">
					点击购买即表示同意
					<Text
						className="text-xs text-blue-500 underline"
						onClick={() => {
							Taro.navigateTo({
								url: '/pages/others/service-terms'
							})
						}}
					>
						服务条款
					</Text>
				</Text>
			</View>
		</View>
	)
}


export function PurchaseSectionCTA({ price, onPurchase, totalDuration }: { price: number, onPurchase: () => void, totalDuration: string }) {
	// 验证价格是否有效
	const isValidPrice = price && price > 0
	const displayPrice = isValidPrice ? price : '--'

	return (
		<View className="relative">
			{/* 主卡片容器 - 与整瓶购买卡片保持一致的设计风格 */}
			<View className="bg-gradient-to-br from-blue-50 via-purple-50/30 to-indigo-50/40 rounded-3xl p-5 border border-gray-200/30 shadow-sm">
				{/* 装饰标签 */}
				<View className="absolute top-0 right-0 z-10 -translate-y-1/2 translate-x-1/2">
					<StartPurchaseTag totalDuration={totalDuration} />
				</View>

				{/* 标题区域 */}
				<View className="flex items-center justify-between mb-4">
					<View className="flex items-center gap-3">
						<View className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center shadow-sm">
							<Text className="text-white text-base">✨</Text>
						</View>
						<View>
							<Text className="text-base font-semibold block text-gray-800">专属定制香氛</Text>
							<Text className="text-sm text-gray-600">为您量身定制，独一无二</Text>
						</View>
					</View>
				</View>

				{/* 购买按钮 - 突出强化设计 */}
				<Button
					variant="primary"
					onClick={onPurchase}
				>
					<View className="relative z-10 flex items-center justify-center gap-3">
						<Text className="text-lg font-bold text-white drop-shadow-lg">购买喷香</Text>
						<View className="flex items-center gap-1 bg-white/30 px-3 py-1.5 rounded-full border border-white/20">
							<Text className="text-sm font-bold text-white">¥{displayPrice}</Text>
						</View>
					</View>
				</Button>

				{/* 底部装饰 */}
				<View className="flex items-center justify-center gap-2 mt-3">
					<View className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
					<Text className="text-xs text-gray-500">安全支付 · 正品保证</Text>
					<View className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
				</View>
			</View>
		</View>
	)
}

export function StartPurchaseTag({ totalDuration }: { totalDuration: string }) {
	// 解析时长字符串，提取数字部分
	const extractDuration = (duration: string) => {
		const match = duration.match(/(\d+)/)
		return match ? match[1] : '6'
	}

	const durationNumber = extractDuration(totalDuration)

	return (
		<View className="w-16 h-16 relative">
			{/* 背景装饰 */}
			<View className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl shadow-md" />
			<View className="absolute inset-0 bg-gradient-to-br from-blue-300/20 to-indigo-400/20 rounded-2xl" />

			{/* 内容 */}
			<View className="absolute inset-0 flex flex-col items-center justify-center">
				<Text className="text-white text-xl font-bold drop-shadow-sm">{durationNumber}h</Text>
				<Text className="text-white text-xs opacity-90">总留香时长</Text>
			</View>
		</View>
	)
}