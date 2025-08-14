import { View, Text, Button } from '@tarojs/components'

export interface StepProgressProps {
  currentStep: number
  totalSteps: number
  onRestart?: () => void
  startLabel?: string
  endLabel?: string
  showRestartButton?: boolean
  className?: string
}

export function StepProgress({
  currentStep,
  totalSteps,
  onRestart,
  startLabel = '开始',
  endLabel = '完成',
  showRestartButton = true,
  className = ''
}: StepProgressProps) {
  // 计算进度百分比
  const getProgress = () => {
    return Math.min((currentStep / totalSteps) * 100, 100)
  }

  return (
    <View className={`bg-white px-4 py-3 shadow-gray border border-gray-light/20 rounded-xl ${className}`}>
      {/* 步骤信息和重启按钮 */}
      <View className="flex flex-row items-center justify-between mb-2">
        <View className="flex flex-row items-center gap-2">
          <Text className="text-xs text-bg-secondary font-medium">
            {currentStep}/{totalSteps}
          </Text>
          {showRestartButton && onRestart && (
            <Button
              className="bg-transparent border-none p-0 w-6 h-6 flex items-center justify-center hover:bg-gray-light/20 rounded-full transition-colors"
              onClick={onRestart}
            >
              <Text className="text-bg-secondary text-sm">🔄</Text>
            </Button>
          )}
        </View>
      </View>

      {/* 进度条 */}
      <View className="w-full bg-gray-light/30 rounded-full h-2 relative overflow-hidden">
        <View
          className="bg-gradient-blue h-2 rounded-full transition-all duration-500 relative shadow-blue"
          style={{ width: `${getProgress()}%` }}
        >
          <View className="absolute inset-0 bg-gradient-blue-green opacity-80" />
        </View>
      </View>

      {/* 开始和结束标签 */}
      <View className="flex flex-row justify-between mt-2">
        <Text className="text-xs text-text-secondary font-medium">{startLabel}</Text>
        <Text className="text-xs text-text-secondary font-medium">{endLabel}</Text>
      </View>
    </View>
  )
} 