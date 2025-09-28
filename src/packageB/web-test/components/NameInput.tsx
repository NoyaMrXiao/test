import { memo, useEffect, useState } from 'react'
import { View, Input, Image, Button, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import StepIndicator from './StepIndicator'
import { arrowRight, arrowRightGray, arrowRightWhite } from '@/assets'

interface NameInputProps {
  onNext: (name: string) => void
}

const NameInput = memo(({ onNext }: NameInputProps) => {
  const [name, setName] = useState('')
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const onNameChange = (e: any) => {
    setName(e.detail.value)
  }

  const handleSubmit = () => {
    if (!name.trim()) {
      Taro.showToast({
        title: '请输入您的姓名',
        icon: 'none',
        duration: 2000
      })
      return
    }

    Taro.vibrateShort()
    onNext(name.trim())
  }

  const isNameValid = name.trim().length > 0


  return (
    <View className='w-full h-full pt-20 flex flex-col items-center justify-center max-w-sm mx-auto'>
      {/* 头部 */}
      <StepIndicator currentIndex={1} />

      <View className={`flex justify-center  w-full  items-end transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
        <Text className="text-xl font-bold text-black">
          告诉我
        </Text>
        <Text className="text-4xl font-bold text-black leading-relaxed">
          你的名字
        </Text>
      </View>

      {/* 输入框 */}
      <View className={`w-full mt-12 max-w-xs mb-8 transition-all duration-1000 ease-out delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
        <View className="relative">
          {/* 液态玻璃背景 */}
          <View className="absolute inset-0 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 shadow-2xl" />
          {/* 发光边框 */}
          <View className="absolute inset-0 bg-gradient-to-r from-purple-400/30 via-pink-400/30 to-purple-400/30 rounded-3xl blur-sm" />

          <Input
            className="relative w-full px-4 py-2 text-sm bg-transparent border-0 rounded-3xl text-gray-800 placeholder-gray-500 focus:outline-none z-10"
            placeholder="输入你的名字..."
            value={name}
            onInput={onNameChange}
            maxlength={20}
            style={{
              textShadow: '0 1px 2px rgba(0,0,0,0.1)'
            }}
          />
        </View>
      </View>

      {/* 右箭头按钮 */}
      <View className={`w-full max-w-sm mb-8 flex justify-center transition-all duration-1000 ease-out delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
        <Button
          className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 ${isNameValid
            ? 'bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg hover:shadow-xl transform hover:scale-105'
            : 'bg-gray-300 cursor-not-allowed'
            }`}
          onClick={handleSubmit}
          disabled={!isNameValid}
        >
          <Image
            src={isNameValid ? arrowRightWhite : arrowRightGray}
            className="w-14 h-14"
          />
        </Button>
      </View>
      <View className=''>
        <Text className='text-black text-lg font-bold'>
          生成结果
        </Text>
      </View>
    </View>
  )
})

export default NameInput
