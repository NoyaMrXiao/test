import React, { memo, useState } from 'react'
import { View, Text, Image } from '@tarojs/components'
import { Button } from '@/components'
import Taro from '@tarojs/taro'
import line from '../../assets/web-test/line.svg'
import StepIndicator from './StepIndicator'
import { test3Bg } from '../../assets'

interface Question4Props {
  onNext: (answer: string) => void
}

const Question4 = memo(({ onNext }: Question4Props) => {
  const [selectedAnswer, setSelectedAnswer] = useState('')

  const options = [
    { value: 'Option A.', label: '看一场电影', enTag: 'Movie' },
    { value: 'Option B.', label: '聊天到深夜', enTag: 'Chat' },
    { value: 'Option C.', label: '听音乐入睡', enTag: 'Music' },
    { value: 'Option D.', label: '泡个热水澡', enTag: 'Bath' }
  ]

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer)
    Taro.vibrateShort()
    setTimeout(() => {
      onNext(answer)
    }, 300)
  }

  return (
    <View className='w-full pt-8 max-w-sm mx-auto'>
      <StepIndicator currentIndex={4} />
      <View className='text-lg font-semibold text-left'>
        一天的
        <Text className='text-3xl font-bold'>
          完美收尾
        </Text>
      </View>
      <View className='text-lg font-semibold my-8 text-center'>
        “你最理想的夜晚时光是？”
      </View>
      <View className='relative'>
        <Image src={test3Bg} mode='aspectFit' className='w-12 h-12 absolute -z-20 -top-5  left-8 -rotate-20' />
        <View className='bg-[#F6F6FC] py-20 flex flex-col gap-8 text-base font-bold rounded-md p-12'>
          {options.map((option) => (
            <View key={option.value} onClick={() => handleAnswer(option.value)}>
              <View className='flex gap-2  items-center justify-between '>
                <View>
                  {option.value}
                </View>
                <View className='w-auto flex items-center justify-center'>
                  <Image src={line} mode='widthFix' className='w-20' />
                </View>
                <View className='text-lg'>
                  {option.label}
                </View>
              </View>
              <View className='flex mt-1 items-center justify-end'>
                <Text className='text-lg font-bold'>
                  {option.enTag}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  )
})

export default Question4
