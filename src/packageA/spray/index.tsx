import { View, Text, Image } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { useState, useEffect } from 'react'
import { AppContainer } from '@/components/layout'
import { routes } from '@/data/route'
import { Button } from '@/components'
import { request } from '@/actions/api'
import { RequestMethod } from '@/types'
import { getCache, setCache } from '@/actions/qrcode'
import { trackEvent } from '@/actions/api'
import { contact } from '@/assets'
import { useNavBarInfo } from '@/usehooks/useNavHeight'

export default function Spray() {
  const [sprayStage, setSprayStage] = useState<'idle' | 'preparing' | 'spraying' | 'completed'>('idle')
  const [countdown, setCountdown] = useState(0)
  const [isProcessing, setIsProcessing] = useState(false)
    const router = useRouter()
  const [qrcodeId, setQrcodeId] = useState<string | null>(getCache('qrCodeId'))
  const { statusBarHeight, navBarHeight } = useNavBarInfo()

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

  // 监听喷香状态变化，管理处理状态
  useEffect(() => {
    trackEvent('进入到喷香页')
    if (sprayStage === 'idle') {
      setIsProcessing(false);
    }
  }, [sprayStage]);

  // 倒计时效果
  useEffect(() => {
    let timer: NodeJS.Timeout;
    
    if (sprayStage === 'preparing' && countdown > 0) {
      timer = setTimeout(() => {
        setCountdown(countdown - 1);
        if (countdown === 1) {
          // 调香完成，进入喷香阶段
          setSprayStage('spraying');
          setCountdown(15); // 喷香阶段15秒
        }
      }, 1000);
    } else if (sprayStage === 'spraying' && countdown > 0) {
      timer = setTimeout(() => {
        setCountdown(countdown - 1);
        if (countdown === 1) {
          // 喷香完成
          setSprayStage('completed');
          setCountdown(0);
          // 延迟跳转到成功页面
          setTimeout(() => {
            const urlParams = `?recipeId=${router.params.recipeId}`;
            Taro.navigateTo({
              url: `/packageA/spray/spray-success${urlParams}`
            });
          }, 2000); // 显示完成状态2秒后跳转
        }
      }, 1000);
    }
    
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [sprayStage, countdown, router.params.recipeId]);

  const handleClickSpray = async () => {
    if (isProcessing) return; // 防止重复点击
    
    setIsProcessing(true);
    trackEvent('点击喷香', {
      pagePath: '/packageA/spray/index',
      eventProperties: {
        recipeId: router.params.recipeId,
      }
    })
    
    try {
      const res = await request({
        url: routes.launched.clickSpray.path,
        options: {
          method: routes.launched.clickSpray.method as RequestMethod,
          data: {
            recipeId: router.params.recipeId,
            machineId: qrcodeId
          }
        }
      })
      console.log('res', res)

      if (res) {
        setSprayStage('preparing')
        setCountdown(2); // 调香阶段10秒
        // 不再立即跳转，让倒计时和状态管理处理
      }
    } catch (error) {
      Taro.showToast({
        title: '机器正在使用中，请稍后再试',
        icon: 'none'
      })
      console.error(error)
      setIsProcessing(false); // 错误时重置状态
    }
  }

  const onScanDevice = () => {
    if (isProcessing) return; // 防止重复点击
    
    setIsProcessing(true);
    // 扫码绑定设备
    Taro.scanCode({
      success: (res) => {
        console.log('扫码结果:', res)
        // 处理扫码结果，可能需要调用API绑定设备
        // 获取结果result: "https://app.leeloong.cn/wx/?id=72"
        // 获取id
        const id = res.result.split('?id=')[1]
        console.log('id', id)
        // 调用绑定设备接口
        		setCache('qrCodeId', id)
        setQrcodeId(id)
        setTimeout(() => {
          handleClickSpray()
        }, 500)
      },
      fail: (err) => {
        console.error('扫码失败:', err)
        Taro.showToast({
          title: '扫码失败',
          icon: 'none'
        })
        setIsProcessing(false); // 扫码失败时重置状态
      }
    })
  }

  const handleSpray = () => {
    if (isProcessing) return; // 防止重复点击
    
    if (!qrcodeId) {
      onScanDevice()
      return
    }

    Taro.vibrateShort()
    handleClickSpray()
  }

  const handleCallCustomerService = () => {
    Taro.makePhoneCall({
      phoneNumber: '18070517357',
      success: () => {
        console.log('拨打电话成功')
      },
      fail: (err) => {
        console.error('拨打电话失败:', err)
        Taro.showToast({
          title: '拨打电话失败',
          icon: 'none'
        })
      }
    })
  }

  const navigationConfig = {
    title: '点击喷香',
    backgroundColor: '#ffffff',
    textColor: 'text-black',
    showHomeAndBack: true
  }


  // 获取当前阶段的显示信息
  const getStageInfo = () => {
    switch (sprayStage) {
      case 'preparing':
        return {
          title: '机器正在调香',
          subtitle: `请将手伸进喷香口准备 (${countdown}s)`,
          buttonText: `调香中... ${countdown}s`,
          tipText: '🤖 正在为您调制专属香氛，请耐心等待'
        }
      case 'spraying':
        return {
          title: '机器正在喷香',
          subtitle: `请保持手部稳定 (${countdown}s)`,
          buttonText: `喷香中... ${countdown}s`,
          tipText: '💨 香氛正在喷洒，请勿移动手部，保持稳定'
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

        {/* 客服联系按钮 - 固定在右上角 */}
        <View 
          className="fixed right-4 z-50" 
          style={{ top: `${statusBarHeight + navBarHeight + 16}px` }}
        >
          <View className="flex flex-col items-end">
            {/* 提示文字 */}
            <View className="bg-black/70 text-white text-xs px-2 py-1 rounded-lg mb-2 mr-1">
              <Text>遇到问题，联系客服</Text>
            </View>
            
            {/* 客服按钮 */}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCallCustomerService}
              className="w-12 h-12 p-0 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-full shadow-lg"
            >
              <Image
                src={contact}
                className="w-6 h-6"
                mode="aspectFit"
              />
            </Button>
          </View>
        </View>

        {/* 状态提示区域 */}
        {sprayStage !== 'idle' && (
          <View className="mx-4 mb-4">
            <View className={`border rounded-2xl p-4 ${sprayStage === 'preparing' ? 'bg-orange-50 border-orange-200' : sprayStage === 'spraying' ? 'bg-blue-50 border-blue-200' : 'bg-green-50 border-green-200'}`}>
              <View className="text-center">
                <Text className={`text-lg block font-semibold mb-2 ${sprayStage === 'preparing' ? 'text-orange-800' : sprayStage === 'spraying' ? 'text-blue-800' : 'text-green-800'}`}>
                  {stageInfo.title}
                </Text>
                <Text className={`text-sm block ${sprayStage === 'preparing' ? 'text-orange-600' : sprayStage === 'spraying' ? 'text-blue-600' : 'text-green-600'}`}>
                  {stageInfo.subtitle}
                </Text>
                {countdown > 0 && (
                  <Text className={`text-2xl block font-bold mt-2 ${sprayStage === 'preparing' ? 'text-orange-700' : 'text-blue-700'}`}>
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
          <Button 
            size='lg' 
            onClick={handleSpray} 
            className={`w-full transition-all duration-200 ${
              isProcessing || sprayStage !== 'idle' 
                ? 'opacity-60 cursor-not-allowed' 
                : 'hover:scale-105 active:scale-95'
            }`}
            variant="primary"
            disabled={isProcessing || sprayStage !== 'idle'}
          >
            {isProcessing ? (
              <View className="flex items-center justify-center gap-2">
                <View className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></View>
                <Text>处理中...</Text>
              </View>
            ) : sprayStage === 'preparing' ? (
              '调香中...'
            ) : sprayStage === 'spraying' ? (
              '喷香中...'
            ) : sprayStage === 'completed' ? (
              '已完成'
            ) : (
              '点击喷香'
            )}
          </Button>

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
