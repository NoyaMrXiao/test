import { View } from '@tarojs/components'

interface IndicatorProps {
  total: number
  current: number
  onClick?: (index: number) => void
  className?: string
}

export function Indicator({
  total,
  current,
  onClick,
  className = ''
}: IndicatorProps) {
  return (
    <View className={`flex justify-center gap-2 ${className}`}>
      {Array.from({ length: total }).map((_, index) => (
        <View 
          key={index}
          className={`w-2 h-2 rounded-full cursor-pointer transition-all duration-300 ${
            index === current 
              ? 'bg-accent-neon shadow-neon scale-110' 
              : 'bg-white/30 hover:bg-white/50'
          }`}
          onClick={() => onClick?.(index)}
        />
      ))}
    </View>
  )
} 