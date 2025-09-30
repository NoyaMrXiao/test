import { memo, useState } from 'react'
import { View, Text, Image } from '@tarojs/components'
import { Button } from '@/components'
import Taro from '@tarojs/taro'
import { test2bg, test2l, test2r, test2t, item1, item2, odeIcon } from '../../assets'
import StepIndicator from './StepIndicator'

interface Question2Props {
  onNext: (answer: string) => void
}

const Question2 = memo(({ onNext }: Question2Props) => {
  const [selectedAnswer, setSelectedAnswer] = useState('')

  const options = [
    { value: 'A', label: 'A. 海边度假 🏖️', enTag: 'Beach' },
    { value: 'B', label: 'B. 山林徒步 🌲', enTag: 'Forest' },
    { value: 'C', label: 'C. 城市探索 🏙️', enTag: 'City' },
    { value: 'D', label: 'D. 温泉疗养 🛁', enTag: 'Spa' }
  ]

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer)
    Taro.vibrateShort()
    setTimeout(() => {
      onNext(answer)
    }, 300)
  }

  return (
    <View className='w-full pt-40 items-center justify-center flex-col'>
      <View
        className='w-full pb-20 p-8 z-30 relative bg-gradient-to-b from-[#EAEAEA] to-[#EFEFEF] rounded-md shadow-down-neutral-lg'
      >
        <View
          style={{
            // 变形
          }}
          className='absolute w-8 h-full -translate-x-8 -top-0 left-0  bg-[#C5C5C5]'
        />
        {/* 标题区域 */}
        <View className='absolute -top-12 left-4'>
          <TitleArea />
        </View>

        {/* <Image src={test2l} mode='widthFix' className='absolute top-0 left-0' /> */}
        <Image src={test2r} mode='widthFix' className='w-44 absolute top-24 -right-4' />
        <View className='w-full p-8 h-full flex items-center justify-center'>
          <Text className='text-lg'>
            "假如现在立刻可以去旅行，你会选择？"
          </Text>
        </View>
        <View className='mt-8 -translate-y-4 translate-x-4 -rotate-6'>
          <QuizSelectItem 
            option={options[0]} 
            onSelect={() => handleAnswer(options[0].value)}
          />
        </View>
        <View className='mt-8'>
          <QuizSelectItem 
            option={options[1]} 
            onSelect={() => handleAnswer(options[1].value)}
          />
        </View>
        <View className='mt-8 rotate-6'>
          <QuizSelectItem 
            option={options[2]} 
            onSelect={() => handleAnswer(options[2].value)}
          />
        </View>
        <View className='mt-8 flex justify-end -rotate-6'>
          <QuizSelectItem 
            option={options[3]} 
            onSelect={() => handleAnswer(options[3].value)}
          />
        </View>
        <Image src={odeIcon} mode='aspectFit' className='w-24 h-4 absolute bottom-8 left-4' />
      </View>
    </View>
  )
})

export default Question2

const QuizSelectItem = ({ option, onSelect }: { option: any, onSelect: () => void }) => {
  return (
    <View 
      className='w-40 bg-[#FBF6DB] rounded-md h-16 p-4 flex flex-col shadow-down-neutral items-center justify-center cursor-pointer'
      onClick={onSelect}
    >
      <View className='w-full flex items-start justify-between h-12'>
        <Text className='text-lg'>
          {option.enTag}
        </Text>
        <Image src={item2} mode='widthFix' className='w-12' />
      </View>
      <View className='text-lg mt-1 font-bold'>
        {option.label}
      </View>
    </View>
  )
}

const TitleArea = () => {
  return (
    <View className='relative w-48'>
      <View className='absolute top-2 right-2'>
        <StepIndicator currentIndex={2} />
      </View>
      <View
        className='absolute inset-0 -z-10 w-full h-full -rotate-12 -translate-x-4 bg-[#D9D9D9]'
      />
      <View className='p-4 shadow-down-neutral text-base bg-[#EDEDED]/80 flex items-end justify-center'>
        <Image src={test2t} mode='widthFix' className='w-16 absolute -top-8 left-4' />
        <Text className=''>
          旅行
        </Text>
        <Text className='text-2xl'>
          目的地
        </Text>
      </View>
    </View>
  )
}