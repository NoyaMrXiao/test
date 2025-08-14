import { View, Text, Image } from '@tarojs/components'
import Taro, { useLoad, useRouter, showToast, options } from '@tarojs/taro'
import { useState, useEffect } from 'react'
import { AppContainer } from '@/components/layout'
import { routes } from '@/data/route'
import { request } from '@/actions/api'
import { RequestMethod } from '@/types'

export default function Spray() {
  const [sprayStage, setSprayStage] = useState<'idle' | 'preparing' | 'spraying' | 'completed'>('idle')
  const [countdown, setCountdown] = useState(0)
  const [isPressed, setIsPressed] = useState(false)
  const router = useRouter()
  
  // 模拟设备信息（实际应用中应该从API或存储中获取）
  const [deviceInfo] = useState({
    model: 'DIODE Pro  Max',
    status: 'connected',
    serialNumber: 'DM-2024-001',
    location: '上海静安寺店'
  })

  const sprayData = {
    recipeName: '午夜花开', // 这里应该从API获取真实的配方名称
    orderId: 'cmdhahbe90003mu4idqwl4v7r'
  }

  // useLoad(() => {
  //   console.log('喷香页面加载，配方ID:', formulaId)

  //   // 追踪页面访问
  //   trackPageView('spray', {
  //     formulaId: formulaId || 'unknown',
  //     sprayType: 'single_spray',
  //     timestamp: Date.now()
  //   })
  // })

  // // 倒计时效果
  // useEffect(() => {
  //   let timer: NodeJS.Timeout
  //   if (countdown > 0) {
  //     timer = setTimeout(() => {
  //       setCountdown(countdown - 1)
  //     }, 1000)
  //   }
  //   return () => clearTimeout(timer)
  // }, [countdown])

  const handleClickSpray = async () => {
    try {
      const res = await request({
        url: routes.launched.clickSpray.path,
        options: {
          method: routes.launched.clickSpray.method as RequestMethod,
          data: {
            recipeId: router.params.recipeId,
            machineId: '1234567890'
          }
        }
      })
      console.log(res)

      if (res) {
        setSprayStage('preparing')
      }
    } catch (error) {
      console.error(error)
    }
  }

  const handleSpray = () => {
    Taro.vibrateShort()
    handleClickSpray()


    // 先触发事件传递数据
    // 同时通过URL参数传递关键数据作为备用方案
    const urlParams = `?recipeId=${router.params.recipeId}`

    // 延迟跳转，确保事件被正确触发
    setTimeout(() => {
      Taro.navigateTo({
        url: `/packageA/spray/spray-success${urlParams}`
      })
    }, 500) // 减少延迟时间
  }


  const navigationConfig = {
    title: '点击喷香',
    backgroundColor: '#ffffff',
    textColor: 'text-black',
    showHomeAndBack: true
  }

  const isButtonDisabled = sprayStage !== 'idle'

  // 获取当前阶段的显示信息
  const getStageInfo = () => {
    switch (sprayStage) {
      case 'preparing':
        return {
          title: '机器正在调香',
          subtitle: '请将手伸进喷香口准备',
          buttonText: `调香中... ${countdown}s`,
          tipText: '🤖 正在为您调制专属香氛，请稍等片刻'
        }
      case 'spraying':
        return {
          title: '机器正在喷香',
          subtitle: '请保持手部稳定',
          buttonText: `喷香中... ${countdown}s`,
          tipText: '💨 香氛正在喷洒，请勿移动手部'
        }
      case 'completed':
        return {
          title: '喷香完成',
          subtitle: '请享受您的专属香氛',
          buttonText: '已完成',
          tipText: '✨ 喷香完成，即将跳转到订单详情'
        }
      default:
        return {
          title: '准备喷香',
          subtitle: '点击下方按钮开始',
          buttonText: '点击喷香',
          tipText: '💡 轻触按钮即可开始喷香体验'
        }
    }
  }

  const stageInfo = getStageInfo()

  return (
    <AppContainer
      showNavigation={true}
      navigationConfig={navigationConfig}
      backgroundColor="#f5f5f5"
      className="flex relative bg-white flex-col h-screen"
    >
      <View className="flex flex-col h-full">

        {/* 设备信息卡片 */}
        {/* <View className="mx-4 mt-4 mb-2">
          <View className="bg-gradient-to-r from-emerald-50 to-cyan-50 border border-emerald-100 rounded-2xl p-4">
            <View className="flex flex-row items-center justify-between">
              <View className="flex flex-row items-center">
                <View className={`w-3 h-3 rounded-full mr-3 ${sprayStage === 'idle' ? 'bg-green-500 animate-pulse' : sprayStage === 'completed' ? 'bg-blue-500' : 'bg-orange-500 animate-pulse'}`}></View>
                <View>
                  <Text className="text-gray-800 block font-medium text-base">{deviceInfo.model}</Text>
                  <Text className="text-gray-500 text-sm">{deviceInfo.location}</Text>
                </View>
              </View>
              <View className="flex flex-col items-end">
                <Text className={`text-sm font-medium ${sprayStage === 'idle' ? 'text-green-600' : sprayStage === 'completed' ? 'text-blue-600' : 'text-orange-600'}`}>
                  {sprayStage === 'idle' ? '已连接' : sprayStage === 'completed' ? '完成' : '工作中'}
                </Text>
                <Text className="text-gray-400 text-xs">{deviceInfo.serialNumber}</Text>
              </View>
            </View>
          </View>
        </View> */}

        {/* 状态提示区域 */}
        {sprayStage !== 'idle' && (
          <View className="mx-4 mb-4">
            <View className={`border rounded-2xl p-4 ${sprayStage === 'preparing' ? 'bg-orange-50 border-orange-200' : sprayStage === 'spraying' ? 'bg-blue-50 border-blue-200' : 'bg-green-50 border-green-200'}`}>
              <View className="text-center">
                <Text className={`text-lg font-semibold mb-2 ${sprayStage === 'preparing' ? 'text-orange-800' : sprayStage === 'spraying' ? 'text-blue-800' : 'text-green-800'}`}>
                  {stageInfo.title}
                </Text>
                <Text className={`text-sm ${sprayStage === 'preparing' ? 'text-orange-600' : sprayStage === 'spraying' ? 'text-blue-600' : 'text-green-600'}`}>
                  {stageInfo.subtitle}
                </Text>
                {countdown > 0 && (
                  <Text className={`text-2xl font-bold mt-2 ${sprayStage === 'preparing' ? 'text-orange-700' : 'text-blue-700'}`}>
                    {countdown}s
                  </Text>
                )}
              </View>
            </View>
          </View>
        )}

        {/* 中间香水展示区域 */}
        <View className="flex-1 flex items-center justify-center relative px-4">
          {/* 香水瓶图片 */}
          <View className={`flex items-center justify-center w-full h-full transition-transform duration-500 ${sprayStage === 'spraying' ? 'scale-95' : 'scale-100'}`}>
            <Image
              src="https://odefonts.oss-cn-shanghai.aliyuncs.com/static/spraystart.png"
              className="w-80 h-80 object-contain"
              mode="aspectFit"
            />
          </View>

          {/* 喷雾动画效果 */}
          {sprayStage === 'spraying' && (
            <View className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <View className="animate-spray w-24 h-24 bg-gradient-to-r from-blue-300/40 to-transparent rounded-full" />
            </View>
          )}

          {/* 调香动画效果 */}
          {sprayStage === 'preparing' && (
            <View className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <View className="animate-pulse w-16 h-16 bg-gradient-to-r from-orange-300/40 to-transparent rounded-full" />
            </View>
          )}
        </View>

        {/* 底部操作区 */}
        <View className="w-full space-y-4 mb-4 px-4">
          {/* 喷香按钮 */}
          <View className="w-full">
            <View
              className={`w-full px-5 py-2.5 text-base h-12 rounded-full font-semibold flex items-center justify-center transition-all duration-300 border-none outline-none cursor-pointer active:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:ring-offset-2 ${sprayStage === 'preparing' || sprayStage === 'spraying' ? 'animate-pulse' : ''} ${isButtonDisabled ? 'opacity-60 cursor-not-allowed' : ''}`}
              style={{
                backgroundColor: 'black'
              }}
              onClick={isButtonDisabled ? undefined : handleSpray}
            >
              <Text
                className="font-semibold"
                style={{
                  background: isButtonDisabled ? 'none' : 'linear-gradient(90deg, #F873B6 0%, #DBA5F4 48.56%, #77DEE0 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  color: isButtonDisabled ? '#9CA3AF' : 'transparent'
                }}
              >
                {stageInfo.buttonText}
              </Text>
            </View>
          </View>

          {/* 温馨提示 */}
          <View className="text-center mt-3">
            <Text className="text-gray-400 text-xs">
              {stageInfo.tipText}
            </Text>
          </View>
        </View>
      </View>
    </AppContainer>
  )
}
