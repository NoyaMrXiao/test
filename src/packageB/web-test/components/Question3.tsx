import { memo, useState } from 'react'
import { View, Text, Image } from '@tarojs/components'
import { Button } from '@/components'
import Taro from '@tarojs/taro'
import Test3_l from '../../assets/web-test/test3-l.svg'
import Test3_r from '../../assets/web-test/test3-r.svg'
import Test3_Bg from '../../assets/web-test/test3-bg.svg'

interface Question3Props {
  onNext: (answer: string) => void
}

const Question3 = memo(({ onNext }: Question3Props) => {
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [activeAnswer, setActiveAnswer] = useState('')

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
    <View className='w-full flex flex-col justify-between relative h-screen bg-[#EFEDEF]'>
      <View className='w-full pt-40 flex flex-col items-center justify-center'>
        <Text className='text-2xl block font-bold'>
          朋友眼中
          <Text className='text-base font-bold'>
            的你
          </Text>
        </Text>
        <Text className='text-base font-bold'>
          “在朋友眼里，你更像是一个……”
        </Text>
      </View>
      <View className='w-full relative'>
        <Image 
          src={Test3_l} 
          onClick={() => {
            setActiveAnswer('A')
            handleAnswer('A')
          }} 
          mode='widthFix' 
          className={`w-72 transition-all transform duration-500 ease-in-out h-60 absolute z-30 ${
            activeAnswer === 'A' ? 'top-0 left-1/2 translate-x-1/2' : ' -bottom-10  -left-12'
          }`} 
        />
        <Image 
          src={Test3_r} 
          onClick={() => {
            setActiveAnswer('B')
            handleAnswer('B')
          }} 
          mode='widthFix' 
          className={`w-72 h-60 absolute z-30 transition-all transform duration-500 ease-in-out ${
            activeAnswer === 'B' ? 'top-0 right-1/2 translate-x-1/2' : '-bottom-12 -right-12'
          }`} 
        />
        <Image src={Test3_Bg} mode='widthFix' className='w-full z-10' />
      </View>

    </View>
  )
})

export default Question3
