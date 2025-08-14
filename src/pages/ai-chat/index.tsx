import { View, Text, ScrollView } from '@tarojs/components'
import { useState, useEffect, useCallback } from 'react'
import { navigateBack } from '@tarojs/taro'
import { MessageItem, MessageOptions, ChatInput, OnboardingOverlay, PerfumeLoadingOverlay } from '@/components'
import { CustomTitleBar } from '@/components/layout'
import { useNavBarInfo } from '@/hooks/useSystemInfo'
import { progress } from '@/assets'
import { routes } from '@/data/route'
import {  welcomeMessage } from '../../data/question'
import Taro from '@tarojs/taro'
import { onboarding, onboardingBg } from '@/assets'
import { BASE_URL_DEV } from '@/data/route'
import { usePageData } from '@/usehooks'
import { RequestMethod } from '@/types'

interface ChatMessage {
  id: number
  type: 'ai' | 'user'
  content: string
  timestamp: number
  options?: string[]
  isTyping?: boolean
}

interface UserAnswers {
  [questionId: string]: string
}

export default function AIChat() {
  const { data: questionareData } = usePageData<{
    id: string
    title: string
    questions: {
      id: string
      title: string
      description: string
      options: string[]
    }[]
  }>({
    url: routes.launched.randomQuestionnaire.path,
    method: routes.launched.randomQuestionnaire.method as RequestMethod,
    isDev: true,
    pageName: 'ai-chat'
  })

  // 获取问卷问题列表
  const questions = questionareData?.questions || []
  const [messages, setMessages] = useState<ChatMessage[]>([])

  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [showOptions, setShowOptions] = useState(false)
  const [scrollIntoView, setScrollIntoView] = useState('')
  const [userAnswers, setUserAnswers] = useState<UserAnswers>({})
  const [keyboardHeight, setKeyboardHeight] = useState(0)
  const [isOnboarding, setIsOnboarding] = useState(true)
  const [isPerfumeLoading, setIsPerfumeLoading] = useState(false)

  const { statusBarHeight, navBarHeight, totalHeight } = useNavBarInfo()
  // 处理onboarding完成
  const handleOnboardingComplete = () => {
    setIsOnboarding(false)
  }



  // 自动滚动到底部（页面初始化时）
  useEffect(() => {
    if (messages.length === 1) {
      setTimeout(() => {
        setScrollIntoView(`message-${messages[0].id}`)
        setTimeout(() => {
          setScrollIntoView('')
        }, 100)
      }, 500)
    }
  }, [messages])

  // 当停止打字时，确保滚动到底部
  useEffect(() => {
    if (!isTyping && messages.length > 0) {
      setTimeout(() => {
        setScrollIntoView('chat-bottom')
        setTimeout(() => {
          setScrollIntoView('')
        }, 100)
      }, 200)
    }
  }, [isTyping, messages.length])

  // 键盘高度变化时自动滚动到底部
  useEffect(() => {
    if (keyboardHeight > 0) {
      setTimeout(() => {
        setScrollIntoView('chat-bottom')
        setTimeout(() => {
          setScrollIntoView('')
        }, 100)
      }, 300)
    }
  }, [keyboardHeight])



  const addMessage = useCallback((type: 'ai' | 'user', content: string, options?: string[]) => {
    const newMessage: ChatMessage = {
      id: Date.now(),
      type,
      content,
      timestamp: Date.now(),
      options
    }
    setMessages(prev => {
      const newMessages = [...prev, newMessage]
      // 新消息添加后，延迟滚动到底部
      setTimeout(() => {
        setScrollIntoView(`message-${newMessage.id}`)
        setTimeout(() => {
          setScrollIntoView('')
        }, 100)
      }, 200)
      return newMessages
    })
  }, [])

  const addTypingMessage = useCallback(() => {
    const typingMessage: ChatMessage = {
      id: Date.now(),
      type: 'ai',
      content: '',
      timestamp: Date.now(),
      isTyping: true
    }
    setMessages(prev => {
      const newMessages = [...prev, typingMessage]
      // 打字消息添加后，滚动到底部
      setTimeout(() => {
        setScrollIntoView('chat-bottom')
        setTimeout(() => {
          setScrollIntoView('')
        }, 100)
      }, 100)
      return newMessages
    })
  }, [])

  const removeTypingMessage = useCallback(() => {
    setMessages(prev => prev.filter(msg => !msg.isTyping))
  }, [])

  const showNextQuestionWithIndex = useCallback((questionIndex: number) => {
    console.log('showNextQuestionWithIndex called, questionIndex:', questionIndex, 'questions.length:', questions.length)
    if (questionIndex < questions.length) {
      const question = questions[questionIndex]
      if (!question) return
      console.log('Current question:', question.title)
      let questionText = question.title

      // 如果有描述，添加到问题文本中
      if (question.description) {
        questionText += `\n\n${question.description}`
      }

      // 如果是开放式问题（没有选项），添加特殊提醒
      if (!question.options || question.options.length === 0) {
        questionText += `\n\n💭 这是一个开放式问题，请详细描述你的想法和感受，这将帮助我为你定制更精准的香氛配方。`
      }

      // 先隐藏选项
      setShowOptions(false)

      // 添加AI消息
      addMessage('ai', questionText, question.options)

      // 延迟显示选项，让用户有时间阅读AI回复
      setTimeout(() => {
        setShowOptions(true)
      }, 1200)
    } else {
      console.log('No more questions to show')
    }
  }, [questions, addMessage])

  const showNextQuestion = useCallback(() => {
    showNextQuestionWithIndex(currentQuestionIndex)
  }, [currentQuestionIndex, showNextQuestionWithIndex])

  const completeQuestionnaireWithAnswers = useCallback(async (finalAnswers: UserAnswers) => {
    // 输出答卷到控制台
    const questionnaireResult = {
      questionnaireId: questionareData?.id,
      title: questionareData?.title,
      completedAt: new Date().toISOString(),
      answers: finalAnswers,
      questions: questions.map(q => ({
        id: q.id,
        title: q.title,
        answer: finalAnswers[q.id] || '未回答'
      }))
    }

    console.log('📋 问卷答卷结果:', questionnaireResult)
    console.log('🎯 用户答案详情:', finalAnswers)

    // 显示完成消息
    addMessage('ai', '✨ 太棒了！我已经收集到了你的香氛偏好信息。\n\n正在为你生成专属的香氛配方...')

    // 显示配香加载页面
    setIsPerfumeLoading(true)

    try {
      const res = await Taro.request({
        url: BASE_URL_DEV + routes.launched.aiGenerate.path,
        method: 'POST',
        header: {
          'Content-Type': 'application/json',
          'x-user-id': 'cmdlgkbju001w2v9j9e12sa83',
        },
        data: {
          content: JSON.stringify(questionnaireResult)
        }
      })
      console.log('🎉 香氛配方生成完成！', res)
      if (res.data.success) {
        Taro.navigateTo({
          url: `/packageA/formula-detail/index?recipeId=${res.data.data.recipeId}`
        })
      }
    } catch (error) {
      console.error('香氛配方生成失败:', error)
      // 隐藏加载页面，显示错误消息
      setIsPerfumeLoading(false)
      addMessage('ai', '😔 抱歉，香氛配方生成遇到了一些问题。请稍后再试，或者重新开始问卷。')
    }
  }, [questionareData, questions, addMessage])

  const handleOptionSelect = useCallback((option: string) => {
    console.log('handleOptionSelect called, option:', option, 'currentQuestionIndex:', currentQuestionIndex)
    // 立即隐藏选项，避免重复点击
    setShowOptions(false)

    addMessage('user', option)

    // 保存用户答案
    const currentQuestion = questions[currentQuestionIndex]
    if (!currentQuestion) return
    const updatedAnswers = {
      ...userAnswers,
      [currentQuestion.id]: option
    }
    setUserAnswers(updatedAnswers)

    // 显示思考状态
    addTypingMessage()
    setIsTyping(true)

    setTimeout(() => {
      removeTypingMessage()
      setIsTyping(false)

      if (currentQuestionIndex < questions.length - 1) {
        console.log('Moving to next question, current:', currentQuestionIndex, 'next:', currentQuestionIndex + 1)
        setCurrentQuestionIndex(prev => {
          const nextIndex = prev + 1
          console.log('Updated currentQuestionIndex to:', nextIndex)
          // 立即显示下一个问题
          setTimeout(() => {
            showNextQuestionWithIndex(nextIndex)
          }, 500)
          return nextIndex
        })
      } else {
        console.log('Completing questionnaire')
        // 完成问卷，使用更新后的答案
        completeQuestionnaireWithAnswers(updatedAnswers)
      }
    }, 1500)
  }, [currentQuestionIndex, questions, addMessage, addTypingMessage, removeTypingMessage, userAnswers, completeQuestionnaireWithAnswers])

  const handleInputChange = useCallback((e) => {
    setInputValue(e.detail.value)
  }, [])

  const handleSendMessage = useCallback(() => {
    if (!inputValue.trim()) return

    // 用户发送消息时隐藏选项
    setShowOptions(false)

    addMessage('user', inputValue)
    const userInput = inputValue
    setInputValue('')

    // 保存用户答案
    const currentQuestion = questions[currentQuestionIndex]
    if (!currentQuestion) return
    const updatedAnswers = {
      ...userAnswers,
      [currentQuestion.id]: userInput
    }
    setUserAnswers(updatedAnswers)

    // 处理用户的文本输入
    addTypingMessage()
    setIsTyping(true)

    setTimeout(() => {
      removeTypingMessage()
      setIsTyping(false)

      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => {
          const nextIndex = prev + 1
          // 立即显示下一个问题
          setTimeout(() => {
            showNextQuestionWithIndex(nextIndex)
          }, 500)
          return nextIndex
        })
      } else {
        // 完成问卷，使用更新后的答案
        completeQuestionnaireWithAnswers(updatedAnswers)
      }
    }, 1500)
  }, [inputValue, currentQuestionIndex, questions, addMessage, addTypingMessage, removeTypingMessage, showNextQuestionWithIndex, userAnswers, completeQuestionnaireWithAnswers])

  const getCurrentQuestion = () => {
    if (currentQuestionIndex < questions.length) {
      return questions[currentQuestionIndex]
    }
    return null
  }

  // 页面初始化逻辑
  useEffect(() => {
    if (!questionareData || questions.length === 0) return
    
    console.log('AI聊天页面加载')
    console.log('Questions loaded:', questions.length, questions.map(q => q.title))
    
    // 先查看路由参数中是否有message参数，如果有，那么将其作为用户的第一条消息
    const message = Taro.getCurrentInstance().router?.params.message
    if (message) {
      addMessage('user', decodeURIComponent(message))
    } else {
      addMessage('ai', welcomeMessage)
    }
    
    // 然后显示第一个问题
    setTimeout(() => {
      console.log('Showing first question, currentQuestionIndex:', currentQuestionIndex)
      showNextQuestion()
    }, 1000)
  }, [questionareData, questions.length])

  // 根据当前问题动态生成输入框提示文本
  const getInputPlaceholder = () => {
    const currentQuestion = getCurrentQuestion()
    if (!currentQuestion) return '输入你的想法...'

    if (currentQuestion.options && currentQuestion.options.length > 0) {
      return '你也可以直接输入文字回答...'
    } else {
      // 开放式问题的具体提示
      return '比如：我喜欢雨后青草的味道，清新自然...'
    }
  }

  // 检查当前问题是否为开放式问题
  const isOpenQuestion = () => {
    const currentQuestion = getCurrentQuestion()
    return currentQuestion && (!currentQuestion.options || currentQuestion.options.length === 0)
  }

  return (
    <View className='w-screen h-screen'>
      {/* 自定义导航栏 */}
      <CustomTitleBar
        title="定制你的个性化香水"
        icon={progress}
        iconSize="lg"
        titleStyle="large"
        showBack={true}
        onBack={() => navigateBack()}
      />

      {/* 主要内容区域 */}
      <View
        className="flex bg-white flex-col h-screen"
        style={{ paddingTop: (statusBarHeight + navBarHeight) + 'px' }}
      >
        {/* 聊天区域 */}
        <ScrollView
          className="px-4 py-4 overflow-y-auto"
          style={{
            height: `${totalHeight - (statusBarHeight + navBarHeight + 80 + 120 + (getCurrentQuestion() && !isTyping && showOptions ? 60 : 0))}px`,
            paddingBottom: '60px'
          }}
          scrollY
          scrollWithAnimation
          scrollIntoView={scrollIntoView}
          enhanced
          showScrollbar={false}
        >
          <View className="space-y-4">
            {messages.map((message) => (
              <View key={message.id} id={`message-${message.id}`}>
                <MessageItem
                  message={message}
                  onOptionSelect={handleOptionSelect}
                  currentQuestion={getCurrentQuestion()}
                  isTyping={isTyping}
                />
              </View>
            ))}

            {/* 底部占位元素，确保最后一条消息可见 */}
            <View id="chat-bottom" className="h-40" />
          </View>
        </ScrollView>

        <View
          className='fixed z-50 left-0 right-0 bg-white'
          style={{
            bottom: keyboardHeight > 0 ? `${keyboardHeight}px` : '0px',
            transition: 'bottom 0.3s ease-out'
          }}
        >
          {/* 固定选项区域 - 只在有选项且不是开放式问题时显示 */}
          {getCurrentQuestion() && !isTyping && showOptions && !isOpenQuestion() && (
            <View className="px-4 pb-2 bg-white/90 ">
              <MessageOptions
                currentQuestion={getCurrentQuestion()}
                isTyping={false}
                onOptionSelect={handleOptionSelect}
              />
            </View>
          )}

          {/* 开放式问题提示区域 */}
          {getCurrentQuestion() && !isTyping && showOptions && isOpenQuestion() && (
            <View className="px-4 py-3 bg-gradient-to-r from-purple-50 to-pink-50 border-t border-purple-200/50">
              <View className="flex flex-row items-center justify-center mb-2">
                <Text className="text-purple-600 text-lg mr-2">💭</Text>
                <Text className="text-purple-700 text-sm font-medium">请详细描述你的想法</Text>
              </View>
              <Text className="text-purple-600 text-xs text-center leading-relaxed">
                分享你喜欢的味道、记忆中的香气，或者你希望这款香水带给你的感受。越详细越好！
              </Text>
            </View>
          )}

          {/* 底部输入栏 */}
          <ChatInput
            value={inputValue}
            placeholder={getInputPlaceholder()}
            onInput={handleInputChange}
            onSend={handleSendMessage}
          />
        </View>
      </View>

      {/* Onboarding蒙版 - 覆盖在主体内容之上 */}
      <OnboardingOverlay
        visible={isOnboarding}
        backgroundImage={onboardingBg}
        mainImage={onboarding}
        duration={3000}
        animationDuration={1000}
        onComplete={handleOnboardingComplete}
      />

      {/* 配香加载页面 */}
      <PerfumeLoadingOverlay visible={isPerfumeLoading} />
    </View>
  )
} 