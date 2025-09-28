import { memo, useState } from 'react'
import { View, Text } from '@tarojs/components'
import { Button } from '@/components'
import Taro from '@tarojs/taro'

interface Question4Props {
  onNext: (answer: string) => void
}

const Question4 = memo(({ onNext }: Question4Props) => {
  const [selectedAnswer, setSelectedAnswer] = useState('')

  const options = [
    { value: 'A', label: 'A. 日常通勤' },
    { value: 'B', label: 'B. 约会聚会' },
    { value: 'C', label: 'C. 正式场合' },
    { value: 'D', label: 'D. 休闲放松' }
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
          第4题
        </Text>
        <Text className='text-white text-lg font-semibold mb-6 text-center'>
          您最常使用香水的场合是？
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
            4/4 题
          </Text>
        </View>
      </View>
    </View>
  )
})

export default Question4
