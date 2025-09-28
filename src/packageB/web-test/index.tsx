import { memo, useState, useEffect } from 'react'
import { View } from '@tarojs/components'
import { AppContainer } from '../../components/layout'
import { useNavBarInfo } from '../../hooks/useSystemInfo'
import { NameInput, Question1, Question2, Question3, Question4, ResultPage } from './components'

type TestStep = 'name' | 'question1' | 'question2' | 'question3' | 'question4' | 'result'

const WebTEST = () => {
  const { statusBarHeight, navBarHeight } = useNavBarInfo()
  const safeTopDistance = statusBarHeight + navBarHeight + 20
  const [currentStep, setCurrentStep] = useState<TestStep>('result')
  const [userName, setUserName] = useState('')
  const [answers, setAnswers] = useState<string[]>([])
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 200)
    return () => clearTimeout(timer)
  }, [])

  const handleNameSubmit = (name: string) => {
    setUserName(name)
    setCurrentStep('question1')
  }

  const handleQuestion1Answer = (answer: string) => {
    setAnswers([answer])
    setCurrentStep('question2')
  }

  const handleQuestion2Answer = (answer: string) => {
    setAnswers(prev => [...prev, answer])
    setCurrentStep('question3')
  }

  const handleQuestion3Answer = (answer: string) => {
    setAnswers(prev => [...prev, answer])
    setCurrentStep('question4')
  }

  const handleQuestion4Answer = (answer: string) => {
    setAnswers(prev => [...prev, answer])
    setCurrentStep('result')
  }

  const handleRestart = () => {
    setCurrentStep('name')
    setUserName('')
    setAnswers([])
  }

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'name':
        return <NameInput onNext={handleNameSubmit} />
      case 'question1':
        return <Question1 onNext={handleQuestion1Answer} />
      case 'question2':
        return <Question2 onNext={handleQuestion2Answer} />
      case 'question3':
        return <Question3 onNext={handleQuestion3Answer} />
      case 'question4':
        return <Question4 onNext={handleQuestion4Answer} />
      case 'result':
        return <ResultPage name={userName} answers={answers} onRestart={handleRestart} />
      default:
        return <NameInput onNext={handleNameSubmit} />
    }
  }

  return (
    <AppContainer
      showTabBar={false}
      className='h-screen text-black flex flex-col'
    >
      <View style={{
        height: `${safeTopDistance}px`
      }} />
      {/* 主要内容区域 */}
      <View className='flex-1 flex flex-col items-center justify-center px-6 relative z-20'>
        {/* 当前步骤内容 */}
        <View className={`w-full transition-all duration-1000 ${isVisible
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-8'
          }`}>
          {renderCurrentStep()}
        </View>
      </View>
    </AppContainer>
  )
}

export default memo(WebTEST)
