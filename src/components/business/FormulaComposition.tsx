import { View, Text, Image } from '@tarojs/components'
import { tag } from '@/assets'

interface FormulaCompositionProps {
	notes: {
		top: string
		middle: string
		base: string
	}
}

export function FormulaComposition({ notes }: FormulaCompositionProps) {

	// 香调阶段配置 - 与购买模块形成色彩连贯
	const noteStages = [
		{
			title: '初印象',
			subtitle: 'Top Notes',
			description: '如初见时的心动瞬间，轻盈而明亮的气息唤醒您内心深处的活力，为这段嗅觉旅程开启充满期待的序幕。',
			headerBg: 'bg-gradient-to-r from-blue-400/80 to-cyan-400/80', // 蓝青色渐变
			contentBg: 'bg-gradient-to-br from-blue-50 to-cyan-50' // 浅蓝青色渐变
		},
		{
			title: '中调',
			subtitle: 'Middle Notes',
			description: '香氛的核心层次，丰富而深邃的香气在肌肤上绽放，如同故事中最精彩的章节，让人沉醉其中。',
			headerBg: 'bg-gradient-to-r from-purple-400/80 to-indigo-400/80', // 紫靛色渐变
			contentBg: 'bg-gradient-to-br from-purple-50 to-indigo-50' // 浅紫靛色渐变
		},
		{
			title: '后调',
			subtitle: 'Base Notes',
			description: '香氛的余韵悠长，深沉而持久的香气如同记忆中的温暖拥抱，在时光中留下永恒的印记。',
			headerBg: 'bg-gradient-to-r from-indigo-400/80 to-blue-500/80', // 靛蓝色渐变
			contentBg: 'bg-gradient-to-br from-indigo-50 to-blue-50' // 浅靛蓝色渐变
		}
	]

	return (
		<View className="mx-6 p-4 rounded-3xl relative">
			{/* 背景装饰 - 与购买模块呼应 */}
			<View className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-purple-50/20 to-indigo-50/40 rounded-3xl" />
			
			{/* 标题区域 */}
			<View className="mb-4 relative z-10">
				<View className="flex items-end justify-start mb-2">
					<Text className="text-2xl text-text-primary font-bold">
						配方印象
					</Text>
					<Text className="text-sm text-text-tertiary ml-2">formulation</Text>
				</View>
			</View>

			{/* 香调卡片展示 */}
			<View className="relative z-10">
				{noteStages.map((stage, stageIndex) => (
					<View
						key={stageIndex}
						className="relative"
						style={{
							marginTop: stageIndex === 0 ? '0' : '-40px',
							zIndex: stageIndex + 1
						}}
					>
						{/* 卡片头部 */}
						<View className={`flex px-3 pt-3 pb-6 w-2/3 rounded-2xl ${stage.headerBg} items-center shadow-md border border-white/20`}>
							<Image src={tag} className="w-4 h-4" />
							<View className="ml-2">
								<Text className="text-sm font-bold text-white drop-shadow-sm">{stage.title}</Text>
								<Text className="text-xs text-white/80">{stage.subtitle}</Text>
							</View>
						</View>

						{/* 卡片描述 */}
						<View className={`p-4 -translate-y-6 rounded-2xl ${stage.contentBg} shadow-sm border border-white/50`}>
							<Text className="text-sm text-gray-700 leading-relaxed">
								{stage.description}
							</Text>
						</View>
					</View>
				))}
			</View>
		</View>
	)
} 