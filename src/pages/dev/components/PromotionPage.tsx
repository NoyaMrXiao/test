import { View, Text } from '@tarojs/components'
import { Button } from '@/components'
import { useState, useEffect } from 'react'
import { IResultData } from '../index'
import { routes } from '@/data'
import { request, trackEvent } from '@/actions/api'
import Taro from '@tarojs/taro'
import { getCache, setCache } from '@/actions/qrcode'

interface PromotionPageProps {
	resultData: IResultData
	customName?: string
	onBack?: () => void
}

// 价格配置类型
interface PriceConfig {
	id: string
	type: 'EXPERIENCE_SPRAY' | 'CUSTOM_BOTTLE_30ML' | 'CUSTOM_BOTTLE_50ML' | 'CUSTOM_BOTTLE_100ML' | 'GIFT_WRAP' | 'EXPRESS_SHIPPING'
	name: string
	amount: number
	currency: 'CNY' | 'USD' | 'EUR'
	description: string
	imageUrls: string[]
}

// 机器信息类型
interface Machine {
	id: number
	code: string
	location: string
	status: 'active' | 'inactive' | 'maintenance'
}

// 价格配置项类型
interface PriceConfigItem {
	id: string
	machineId: number
	priceConfigId: number
	customAmount: number
	isActive: boolean
	createdAt: string
	updatedAt: string
	priceConfig: PriceConfig
	machine: Machine
}

// 价格类型枚举
export enum PriceType {
	EXPERIENCE_SPRAY = 'EXPERIENCE_SPRAY',
	CUSTOM_BOTTLE_30ML = 'CUSTOM_BOTTLE_30ML',
	CUSTOM_BOTTLE_50ML = 'CUSTOM_BOTTLE_50ML',
	CUSTOM_BOTTLE_100ML = 'CUSTOM_BOTTLE_100ML',
	GIFT_WRAP = 'GIFT_WRAP',
	EXPRESS_SHIPPING = 'EXPRESS_SHIPPING'
}

// 货币类型枚举
export enum Currency {
	CNY = 'CNY',
	USD = 'USD',
	EUR = 'EUR'
}

// 机器状态枚举
export enum MachineStatus {
	ACTIVE = 'active',
	INACTIVE = 'inactive',
	MAINTENANCE = 'maintenance'
}

export default function PromotionPage({ resultData, customName, onBack }: PromotionPageProps) {
	const [isVisible, setIsVisible] = useState(false)
	const [showContent, setShowContent] = useState(false)
	const [showFormula, setShowFormula] = useState(false)
	const [showButtons, setShowButtons] = useState(false)
	const [price, setPrice] = useState<number | null>(null)
	const formulaData = resultData.formula
	const [qrcodeId, setQrcodeId] = useState<string | null>(getCache<string>('qrCodeId'))

	useEffect(() => {
		trackEvent('进入到配方详情促销页', {
			pagePath: '/pages/dev/components/PromotionPage',
			elementId: 'promotion_page_viewed',
			eventProperties: {
				customName: resultData.formula.name,
			},
		})
		// 页面加载时的动画序列
		setIsVisible(true)

		const timer1 = setTimeout(() => {
			setShowContent(true)
		}, 300)

		const timer2 = setTimeout(() => {
			setShowFormula(true)
		}, 600)

		const timer3 = setTimeout(() => {
			setShowButtons(true)
		}, 900)

		return () => {
			clearTimeout(timer1)
			clearTimeout(timer2)
			clearTimeout(timer3)
		}
	}, [])

	useEffect(() => {
		if (qrcodeId) {
			request<PriceConfigItem[]>({
				url: routes.launched.pricesMachine.path.replace(':id', `/${qrcodeId}`),
				isAuthRequired: true,
				dev: true,
			})
				.then((res) => {
					// 找到体验价格
					console.log('res', res)
					const experiencePrice = res?.find((item) => item.priceConfigId === 5)
					console.log('experiencePrice', experiencePrice)
					setPrice(experiencePrice?.customAmount || 0)
				})
		}

	}, [qrcodeId])


	const onPurchase = () => {
		trackEvent('点击购买体验喷香', {
			pagePath: '/pages/dev/components/PromotionPage',
			elementId: 'click_purchase_experience_spray',
			eventProperties: {
				customName: resultData.formula.name,
			},
		})	
		const orderBody = {
			recipeId: resultData.id,
			perfumeName: resultData.formula.name,
			price: price,
			qrCodeId: qrcodeId,
			imageUrl: resultData.formula.image,
		}
		console.log('orderBody', orderBody)
		request<any>({
			url: routes.launched.createOrder.path,
			options: {
				method: 'POST',
				data: orderBody,
			},
			dev: true,
			isAuthRequired: true,
		}).then((res) => {
			console.log('res', res)
			if (res) {
				Taro.navigateTo({
					url: '/packageA/order-confirm/index?orderId=' + res.id + '&recipeId=' + resultData.id,
				})
			}
		})
	}	

	const onScanQrcode = () => {
		// 扫码绑定设备
		trackEvent('促销页面扫码绑定设备', {
			pagePath: '/pages/dev/components/PromotionPage',
			elementId: 'promotion_page_scan_qrcode',
			eventProperties: {
				customName: resultData.formula.name,
			},
		})
		Taro.scanCode({
			success: (res) => {
				console.log('扫码结果:', res)
				// 处理扫码结果，可能需要调用API绑定设备
				获取结果result: "https://app.leeloong.cn/wx/?id=72"
				// 获取id
				const id = res.result.split('?id=')[1]
				console.log('id', id)
				// 调用绑定设备接口
				setCache('qrCodeId', id)
				setQrcodeId(id)
			},
			fail: (err) => {
				console.error('扫码失败:', err)
				Taro.showToast({
					title: '扫码失败',
					icon: 'none'
				})
			}
		})
	}

	const onUseExperience = () => {
		// 跳转到喷香页面
		Taro.navigateTo({
			url: `/packageA/spray/index?recipeId=${resultData.id}&machineId=${qrcodeId}`,
		})
		trackEvent('点击去使用', {
			pagePath: '/pages/dev/components/PromotionPage',
			elementId: 'click_use_experience',
			eventProperties: {
				customName: resultData.formula.name,
			},
		})
	}

	const onBuyBottle = () => {
		trackEvent('点击整瓶购买', {
			pagePath: '/pages/dev/components/PromotionPage',
			elementId: 'click_purchase_bottle',
			eventProperties: {
				customName: resultData.formula.name,
			},
		})
		// 跳转到整瓶购买页面
		Taro.navigateTo({
			url: `/packageB/buyPerfume/buyPerfume?recipeId=${resultData.id}`,
		})
	}

	// 判断按钮显示逻辑
	const hasRemainingUses = Boolean(resultData.remainingUses && resultData.remainingUses > 0)
	const hasUsageCount = Boolean(resultData.usageCount && resultData.usageCount > 0)

	return (
		<View className={`h-full flex-1 bg-white flex flex-col transition-all duration-1000 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
			{/* 主要内容区域 */}
			<View className="flex-1 flex items-center justify-center px-6">
				<View className={`w-full max-w-md p-8 transition-all duration-700 ease-out ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
					{/* 产品名称 */}
					<View className="text-center mb-8">
						<Text className={`text-2xl block font-light text-gray-900 mb-4 tracking-wide transition-all duration-800 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
							{formulaData?.name || '破曉之森'}
						</Text>

						<View className={`inline-block border-b border-gray-300 pb-1 transition-all duration-600 ease-out delay-400 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}>
							<Text className="text-sm text-gray-500 tracking-widest uppercase">{formulaData?.type || '花香木质调'}</Text>
						</View>
					</View>

					{/* 香调理由说明 */}
					<View className={`text-center mb-8 transition-all duration-800 ease-out delay-200 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
						<Text className="text-sm block text-gray-600 leading-relaxed text-center mb-4">
							{formulaData?.description || '基于你的INFP性格特征，花香木质调完美契合你的理想主义特质。花香调体现你的浪漫情怀和敏感内心，木质调则展现你的深度思考和内在力量。'}
						</Text>
					</View>

					{/* 配方信息 */}
					<View className={`mb-8 transition-all duration-700 ease-out ${showFormula ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
						<Text className="text-xl font-light text-gray-900 mb-6 text-center tracking-wide">香调配方</Text>
						<View className="space-y-4">
							<View className={`flex items-start space-x-4 transition-all duration-600 ease-out delay-600 ${showFormula ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'}`}>
								<View className="w-12 flex-shrink-0">
									<Text className="text-xs text-gray-400 tracking-widest uppercase">前调</Text>
								</View>
								<View className="flex-1">
									<Text className="text-sm block font-light text-gray-900 mb-1">{formulaData?.topNotes || '玫瑰、茉莉、铃兰'}</Text>
									<Text className="text-xs text-gray-500 leading-relaxed">{formulaData?.topNotesDescription || '清新浪漫的花香，让你在初次相遇时留下深刻印象'}</Text>
								</View>
							</View>

							<View className={`flex items-start space-x-4 transition-all duration-600 ease-out delay-800 ${showFormula ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'}`}>
								<View className="w-12 flex-shrink-0">
									<Text className="text-xs text-gray-400 tracking-widest uppercase">中调</Text>
								</View>
								<View className="flex-1">
									<Text className="text-sm block font-light text-gray-900 mb-1">{formulaData?.middleNotes || '鸢尾花、依兰'}</Text>
									<Text className="text-xs text-gray-500 leading-relaxed">{formulaData?.middleNotesDescription || '温暖丰富的层次，展现你内心的深度与优雅'}</Text>
								</View>
							</View>

							<View className={`flex items-start space-x-4 transition-all duration-600 ease-out delay-1000 ${showFormula ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'}`}>
								<View className="w-12 flex-shrink-0">
									<Text className="text-xs text-gray-400 tracking-widest uppercase">后调</Text>
								</View>
								<View className="flex-1">
									<Text className="text-sm block font-light text-gray-900 mb-1">{formulaData?.baseNotes || '檀香、雪松'}</Text>
									<Text className="text-xs text-gray-500 leading-relaxed">{formulaData?.baseNotesDescription || '沉稳深度的木质调，体现你的成熟与智慧'}</Text>
								</View>
							</View>
						</View>
					</View>
				</View>
			</View>

			{/* 底部操作区域 */}
			<View className={`px-6 py-8 flex flex-col items-center space-y-4 transition-all duration-700 ease-out ${showButtons ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
				{/* 主要操作按钮 */}
				{!qrcodeId ? (
					// 没有设备ID，显示扫码绑定设备按钮
					<Button
						className="w-64 px-8 py-3 bg-blue-600 text-white rounded-full font-light text-sm tracking-wide transform transition-all duration-300 hover:scale-105 hover:bg-blue-700 active:scale-95"
						onClick={onScanQrcode}
					>
						扫码绑定设备
					</Button>
				) : hasRemainingUses ? (
					// 有设备ID且有剩余次数，显示"去使用"按钮
					<Button
						className="w-64 px-8 py-3 bg-emerald-600 text-white rounded-full font-light text-sm tracking-wide transform transition-all duration-300 hover:scale-105 hover:bg-emerald-700 active:scale-95"
						onClick={onUseExperience}
					>
						去使用 (剩余{resultData.remainingUses}次)
					</Button>
				) : (
					// 有设备ID但没有剩余次数，显示"立即体验喷香"按钮
					<Button
						className="w-64 px-8 py-3 bg-gray-900 text-white rounded-full font-light text-sm tracking-wide transform transition-all duration-300 hover:scale-105 hover:bg-gray-800 active:scale-95"
						onClick={onPurchase}
					>
						¥{(price ? price / 100 : 0).toFixed(2)} 立即体验喷香
					</Button>
				)}

				{/* 如果已经使用过，显示整瓶购买按钮 */}
				{hasUsageCount && (
					<Button
						className="w-64 mt-2 py-3 bg-amber-600 text-white rounded-full font-light text-sm tracking-wide transform transition-all duration-300 hover:scale-105 hover:bg-amber-700 active:scale-95"
						onClick={onBuyBottle}
					>
						整瓶购买
					</Button>
				)}

				{/* 查看上一页按钮 */}
				{onBack && (
					<Button
						className="w-64 py-3 mt-2 bg-gray-100 text-gray-600 rounded-full font-light text-sm tracking-wide transform transition-all duration-300 hover:scale-105 hover:bg-gray-200 active:scale-95"
						onClick={onBack}
					>
						查看上一页
					</Button>
				)}
			</View>
		</View>
	)
}
