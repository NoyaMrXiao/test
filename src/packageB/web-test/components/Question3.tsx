import { memo, useState } from 'react'
import { View, Text } from '@tarojs/components'
import { Button } from '@/components'
import Taro from '@tarojs/taro'

interface Question3Props {
  onNext: (answer: string) => void
}

const Question3 = memo(({ onNext }: Question3Props) => {
  const [selectedAnswer, setSelectedAnswer] = useState('')

  const options = [
    { value: 'A', label: 'A. 优雅知性' },
    { value: 'B', label: 'B. 活泼开朗' },
    { value: 'C', label: 'C. 神秘深沉' },
    { value: 'D', label: 'D. 温柔浪漫' }
  ]

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer)
    Taro.vibrateShort()
    setTimeout(() => {
      onNext(answer)
    }, 300)
  }

  return (
    <View className='w-full max-w-sm mx-auto'>
      <View className='bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20'>
        <Text className='text-white text-xl font-bold mb-4 text-center'>
          第3题
        </Text>
        <Text className='text-white text-lg font-semibold mb-6 text-center'>
          您希望展现什么气质？
        </Text>
        
        <View className='space-y-4'>
          {options.map((option) => (
            <Button
              key={option.value}
              variant={selectedAnswer === option.value ? 'primary' : 'secondary'}
              className={`w-full h-12 flex items-center justify-center transition-all duration-300 ${
                selectedAnswer === option.value 
                  ? 'scale-105 shadow-lg' 
                  : 'hover:scale-102'
              }`}
              onClick={() => handleAnswer(option.value)}
            >
              <Text className={`text-base font-medium ${
                selectedAnswer === option.value ? 'text-white' : 'text-white/90'
              }`}>
                {option.label}
              </Text>
            </Button>
          ))}
        </View>
        
        <View className='mt-6 flex justify-center'>
          <Text className='text-white/60 text-xs'>
            3/4 题
          </Text>
        </View>
      </View>
    </View>
  )
})

export default Question3
