import React, { useState, useCallback } from 'react'
import { View, Text, Image, Textarea } from '@tarojs/components'
import Taro, { navigateTo } from '@tarojs/taro'
import { trackButtonClick } from '../../actions/api'
import { AppContainer } from '../../components/layout'
import { RecommendedFormulas } from '../../components'
import { ipIcon, userIcon, send } from '@/assets'
import { RequestMethod, usePageData } from '@/usehooks/usePageData'
import { routes } from '@/data/route'
import { RecipeSummary } from '@/types'

export default function Index() {
  const [inputValue, setInputValue] = useState('')
  const { data, error } = usePageData<
    RecipeSummary[]
  >({
    url: routes.launched.recommend.path,
    method: routes.launched.recommend.method as RequestMethod,
  })

  console.log('加载的数据', data)


  // 打字机效果的提示文本
  const placeholderTexts = [
    '告诉我您今天的心情...',
    '描述您喜欢的香调偏好...',
    '想要营造什么样的氛围？',
    '说说您的个性和喜好...',
    '您偏爱清新还是浓郁的香氛？',
    '分享一下您今天的状态...',
    '想要什么场景的香氛体验？'
  ]

  // const placeholderText = useTypewriter({
  //   texts: placeholderTexts,
  //   speed: 40,
  //   deleteSpeed: 20,
  //   pauseTime: 1000,
  //   loop: true
  // })

  // useLoad(async () => {
  //   console.log('首页加载')

  //   // 📊 追踪页面访问
  //   try {
  //     await trackPageView('/pages/index/index', { user_name: userName })
  //   } catch (error) {
  //     console.error('页面访问追踪失败:', error)
  //   }

  //   // 🔍 打印当前会话信息（开发调试用）
  //   const sessionInfo = getCurrentSessionInfo()
  //   console.log('当前会话信息:', sessionInfo)

  //   request({
  //     url: '/wxApi/user/get_user_info',
  //     options: {
  //       method: 'GET',
  //       tracking: {
  //         page_name: 'index',
  //         event_type: '点击按钮',
  //       }
  //     },
  //     isAuthRequired: false,
  //   }).then(res => {
  //     console.log(res)
  //   })
  // })

  const handleInputChange = useCallback((e) => {
    setInputValue(e.detail.value)
  }, [])

  const handleInputConfirm = useCallback(async () => {
    // 先提供震动反馈，无论是否有内容
    Taro.vibrateShort()

    if (inputValue.trim()) {
      // 📊 追踪AI聊天按钮点击
      try { 
        await trackButtonClick('ai_chat_input', '发送消息', '/pages/index/index', {
          input_value: inputValue.trim(),
          input_length: inputValue.trim().length
        })
      } catch (error) {
        console.error('AI聊天输入追踪失败:', error)
      }

      Taro.navigateTo({
        url: `/pages/ai-chat/index?message=${encodeURIComponent(inputValue)}`
      })
    }
  }, [inputValue])


  return (
    <AppContainer
      showTabBar={true}
      backgroundColor="#f8f9fa"
      className='h-screen bg-bg-primary flex flex-col'
    >
      {/* 顶部渐变装饰 */}
      <View className={`fixed top-0 left-0 right-0 h-32 bg-gradient-to-b from-emerald-50 to-transparent animate-fade-in`} style={{ animationDelay: '0.1s' }} />

      {/* 顶部装饰圆圈 */}
      <View className={`fixed top-8 right-8 w-16 h-16 bg-emerald-100/30 rounded-full animate-pulse animate-fade-in-scale`} style={{ animationDelay: '0.8s' }} />
      <View className={`fixed top-16 left-8 w-12 h-12 bg-cyan-100/40 rounded-full animate-float animate-fade-in-scale`} style={{ animationDelay: '1s' }} />

      <View className="flex flex-col justify-between h-full pt-20 relative">

        {/* AI角色展示区域 */}
        <View className={`px-4 mt-auto pt-4 pb-6 animate-fade-in-up`} style={{ animationDelay: '0.2s' }}>
          <View className="flex flex-row items-center justify-center gap-3">
            {/* AI 角色图片 */}
            <View className={`h-64 flex items-center justify-center animate-fade-in-left`} style={{ animationDelay: '0.4s' }}>
              <Image mode='heightFix' src={ipIcon} className="w-full h-full object-contain drop-shadow-xl animate-float" />
            </View>

            {/* 右侧对话框和用户头像 */}
            <View className={`flex gap-6 flex-col justify-between items-end animate-fade-in-right`} style={{ animationDelay: '0.6s' }}>
              {/* 对话框 */}
              <View className={`flex p-3 border bg-white rounded-2xl rounded-bl-none flex-col items-start justify-center animate-fade-in-scale`} style={{ animationDelay: '0.8s' }}>
                <Text className="font-bold text-lg">晚上好，<Text onClick={() => {
                  Taro.vibrateShort()
                  navigateTo({
                    url: '/packageA/my/index'
                  })
                }} className="text-accent-blue active:opacity-70 transition-opacity duration-200">@DIODE</Text>！</Text>
                <Text className="text-sm text-gray-500">我是时光，您的专属香氛顾问</Text>
              </View>

              {/* 用户头像 */}
              <View
                onClick={() => {
                  Taro.vibrateShort()
                  navigateTo({
                    url: '/packageA/my/index'
                  })
                }}
                className={`w-12 h-12 bg-bg-secondary rounded-full flex items-center justify-center active:scale-95 transition-transform duration-200 animate-fade-in-scale`}
                style={{ animationDelay: '1s' }}
              >
                <Image src={userIcon} className='w-8 h-8' />
              </View>
            </View>
          </View>

          {/* AI 聊天输入框 */}
          <View className={`bg-white border border-black rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 animate-fade-in-up`} style={{ animationDelay: '1.2s' }}>
            <View className="p-4 flex flex-row items-center gap-3">
              <Textarea
                value={inputValue}
                onInput={handleInputChange}
                onConfirm={handleInputConfirm}
                placeholder={placeholderTexts[0]}
                placeholderClass="text-slate-400"
                className="flex-1 bg-transparent outline-none text-slate-800 text-base leading-relaxed resize-none"
                maxlength={200}
                autoHeight={false}
                style={{
                  height: '48px',
                  lineHeight: '24px'
                }}
                confirmType="send"
              />
              <View
                className={`w-10 h-10 bg-accent-blue rounded-full flex items-center justify-center transition-all duration-200 active:scale-95 active:bg-blue-600 animate-fade-in-scale`}
                onClick={handleInputConfirm}
                style={{ animationDelay: '1.4s' }}
              >
                <Image
                  src={send}
                  className="w-8 h-8"
                />
              </View>
            </View>
          </View>
        </View>

        {/* 推荐配方组件 */}
        <View className={`min-h-0 mb-8 animate-fade-in-up`} style={{ animationDelay: '1.6s' }}>
          {data && <RecommendedFormulas data={data} />}
        </View>
      </View>
    </AppContainer>
  )
}

