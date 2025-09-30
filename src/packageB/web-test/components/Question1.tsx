import { memo, useState } from 'react'
import { View, Text, Button, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import StepIndicator from './StepIndicator'
import { test1Bg, odeIcon, test2Bg, test3Bg } from '../../assets'

interface Question1Props {
  onNext: (answer: string) => void
}

const Question1 = memo(({ onNext }: Question1Props) => {
  const [selectedAnswer, setSelectedAnswer] = useState('')

  const options = [
    { value: 'A', label: 'A. 清晨的阳光' },
    { value: 'B', label: 'B. 午后的微风' },
    { value: 'C', label: 'C. 夜晚的星空' },
    { value: 'D', label: 'D. 雨后的彩虹' }
  ]

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer)
    Taro.vibrateShort()
    setTimeout(() => {
      onNext(answer)
    }, 300)
  }

  return (
    <View className='w-full pt-40 max-w-sm mx-auto'>
      <StepIndicator currentIndex={1} />
      <View className='text-center flex flex-col items-center'>
        <Text className='text-lg block font-semibold mb-6 text-center'>
          一天的
          <Text className='text-2xl '>
            开始
          </Text>
        </Text>
        <Text className='text-lg font-semibold mb-6 text-center'>
          如果早晨醒来，你最想要的第一份感觉是？
        </Text>
      </View>
      <View
        className='w-full relative mt-16 px-10'
      >
        <Image src={test3Bg} mode='aspectFit' className='w-12 h-12 absolute -z-20 -top-5  left-16 -rotate-20' />
        <Image src={test1Bg} mode='aspectFit' className='w-full -translate-y-20 h-full absolute top-0 left-0 -z-10' />
        <View className='w-full pb-20 z-30 rounded-md shadow-lg shadow-neutral-40 relative p-8 text-lg flex-col gap-8 justify-start  bg-[#F0EEE9]/80 h-full flex '>
          <Image src={odeIcon} mode='aspectFit' className='w-24 h-4 absolute bottom-2 left-2' />
          <Image src={test2Bg} mode='aspectFit' className='w-32 h-24 absolute -bottom-8 -right-12 rotate-12' />
          <View className='w-full text-[#717171] text-sm h-full text-right'>
            ODE
          </View>
          <View className='p-2' onClick={() => handleAnswer('A')}>
            A. 一杯柠檬水的清爽
          </View>
          <View className='p-2' onClick={() => handleAnswer('B')}>
            B. 一束阳光落在床边
          </View>
          <View className='p-2' onClick={() => handleAnswer('C')}>
            C. 一首温柔的音乐
          </View>
          <View className='p-2' onClick={() => handleAnswer('D')}>
            D. 一本新书的纸香
          </View>
        </View>
      </View>
    </View>
  )
})

export default Question1
