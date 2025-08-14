import { View, Text, Image } from '@tarojs/components'
import { ipIcon } from '../../assets'

interface MessageItemProps {
  message: {
    id: number
    type: 'ai' | 'user'
    content: string
    timestamp: number
    options?: string[]
    isTyping?: boolean
  }
  onOptionSelect?: (option: any) => void
  currentQuestion?: {
    id: string
    title: string
    description?: string
    options?: string[]
    isRequired?: boolean
    order?: number
  } | null
  isTyping?: boolean
}

export function MessageItem({ message, currentQuestion, isTyping }: MessageItemProps) {
  if (message.type === 'ai') {
    return (
      <View className="flex items-start gap-3 pr-12">
        <View className="w-10 h-10 border border-black rounded-full flex items-center justify-center flex-shrink-0 shadow-blue">
          <Image src={ipIcon} className="w-10 h-10" mode='aspectFit' />
        </View>
        <View className="flex-shrink-0">
          {message.isTyping ? (
            <View className="bg-white p-4 shadow-gray border border-black " style={{ borderRadius: '25px' }}>
              <View className="flex items-center gap-2">
                <View className="flex space-x-1">
                  <View className="w-2 h-2 bg-accent-blue rounded-full animate-bounce" />
                  <View className="w-2 h-2 bg-accent-blue rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <View className="w-2 h-2 bg-accent-blue rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </View>
                <Text className="text-sm">AI调香师正在分析中...</Text>
              </View>
            </View>
          ) : (
            <View className="bg-white p-4 shadow-gray border border-black rounded-4xl">
              <Text className="text-sm leading-relaxed">
                {message.content}
              </Text>
            </View>
          )}
        </View>
      </View>
    )
  }

  if (message.type === 'user') {
    return (
      <View className="flex items-start gap-3 flex-row-reverse pl-12">
        <View className="flex-shrink-0">
          <View className="bg-primary text-white p-4 shadow-sm rounded-l-2xl" >
            <Text className="text-sm leading-relaxed text-black">
              {message.content}
            </Text>
          </View>
        </View>
      </View>
    )
  }

  return null
}

// 选择按钮组件
export function MessageOptions({ currentQuestion, isTyping, onOptionSelect }: {
  currentQuestion?: {
    id: string
    title: string
    description?: string
    options?: string[]
    isRequired?: boolean
    order?: number
  } | null
  isTyping?: boolean
  onOptionSelect?: (option: string) => void
}) {
  if (!currentQuestion || isTyping || !currentQuestion.options || currentQuestion.options.length === 0) return null

  // 为选项生成颜色配置
  const getOptionColor = (index: number) => {
    const colors = [
      'bg-[#77DEE0] text-black ',
      'bg-[#000000] text-white ',
      'bg-[#F971B5] text-white ',
      'bg-[#EFF3FF] text-black ',
      'bg-orange-100 text-orange-700 border-orange-200',
      'bg-yellow-100 text-yellow-700 border-yellow-200'
    ]
    return colors[index % colors.length]
  }

  return (
    <View className="flex flex-row items-center">
      {currentQuestion.options!.map((option, index) => (
        <View
          key={index}
          className={`${getOptionColor(index)} px-3  text-left  py-2 text-xs rounded-2xl font-medium shadow-md hover:shadow-lg transition-all duration-300 relative z-10`}
          style={{
            borderRadius: '20px',
            marginLeft: index > 0 ? '-8px' : '0px',
            zIndex: index + 1
          }}
          onClick={() => onOptionSelect?.(option)}
        >
          {option}
        </View>
      ))}
    </View>
  )
} 