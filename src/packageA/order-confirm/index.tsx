import { View, Text, Image } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { useState, useEffect } from 'react'
import { AppContainer } from '@/components/layout'
import { Button } from '@/components'
import wechat from '@/assets/wechat.svg'
import { request } from '@/actions/api'
import { routes } from '@/data/route'
import { ExperienceOrderInfo, RequestMethod, WechatPayParams } from '@/types'
import { usePageData } from '@/usehooks/usePageData'


export default function OrderConfirm() {
  const router = useRouter()
  const { data: orderData } = usePageData<ExperienceOrderInfo>({
    url: routes.launched.getExperienceOrderDetail.path.replace(':id', router.params?.orderId as string),
    method: routes.launched.getExperienceOrderDetail.method as RequestMethod,
  })
  const [payData, setPayData] = useState<WechatPayParams | null>(null)


  console.log('orderData', orderData)

  const [countdown, setCountdown] = useState(14 * 60 + 25) // 14分25秒


  // 获取微信支付参数
  const getWechatPayParamsAndHandlePayment = async () => {

    const bodyData = {
      "orderId": orderData?.orderNumber,
      "body": orderData?.perfumeName,
      "totalFee": orderData?.price!,
      "openid": "oiZQE7UjAYhJBP4A_zBVbGkJ6Ie4",
      "attach": {
        "userId": orderData?.userId,
        "orderType": "EXPERIENCE_SPRAY"
      },
      "product_id": orderData?.recipe?.id
    }

    console.log('正在发送请求获取微信支付参数', bodyData)
    const res = await request<{
      appId: string
      timeStamp: string
      nonceStr: string
      package: string
      signType: string
      paySign: string
    }>({
      url: routes.launched.wepay.path,
      options: {
        method: routes.launched.wepay.method as RequestMethod,
        data: bodyData
      }
    })
    console.log('res', res)
    if (res) {
      setPayData(res)
      handlePayment(res)
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      if (orderData) {
        console.log('正在发送请求获取微信支付参数', orderData)
        await getWechatPayParamsAndHandlePayment()
      }
    }
    fetchData()
  }, [orderData])

  // 格式化倒计时显示
  const formatCountdown = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handlePayment = async (payData: WechatPayParams) => {
    const res = await Taro.requestPayment({
      timeStamp: payData.timeStamp.toString(),
      nonceStr: payData.nonceStr,
      package: payData.package,
      paySign: payData.paySign,
      signType: payData.signType as 'RSA' | 'MD5'
    });

    console.log('res', res)
    if (res.errMsg === 'requestPayment:ok') {
      Taro.showToast({
        title: '支付成功',
        icon: 'success'
      })
      setTimeout(() => {
        Taro.navigateTo({
          url: `/packageA/spray/index?recipeId=${router.params?.recipeId}`
        })
      }, 1000)
    } else {
      console.log('支付失败')
    }
  }

  const navigationConfig = {
    title: '支付订单',
    showBack: true,
    backgroundColor: '#ffffff',
    textColor: 'text-black',
    onBack: () => { Taro.navigateBack() }
  }




  return (
    <AppContainer
      showNavigation={true}
      navigationConfig={navigationConfig}
      backgroundColor="#f5f5f5"
      className="flex relative bg-white flex-col h-screen"
    >

      {/* 支付信息区域 */}
      <View className="px-4 py-8 text-center">
        {/* 支付倒计时 */}
        <Text className="text-gray-500 text-sm mb-4">
          支付剩余时间 {formatCountdown(countdown)}
        </Text>

        {/* 支付金额 */}
        <Text className="text-black block text-4xl font-light mb-4">
          ¥{(orderData?.price ? orderData?.price / 100 : 0).toFixed(2)}
        </Text>

        {/* 商家信息 */}
        <Text className="text-gray-500 text-sm">
          DIODE香氛定制·{orderData?.perfumeName}({orderData?.recipe?.type})-{orderData?.orderNumber}
        </Text>
      </View>

      {/* 分割空间 */}
      <View className="h-4 bg-gray-50" />

      {/* 支付方式选择 */}
      <View className="bg-white mx-4 rounded-full">
        <View className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
          <View className="flex items-center gap-3">
            <Image src={wechat} className="w-6 h-6" />
            <Text className="text-black text-base">微信支付</Text>
          </View>
          <View className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
            <Text className="text-white text-sm">✓</Text>
          </View>
        </View>
      </View>



      {/* 底部支付按钮 */}
      <View className="absolute bottom-5 left-0 right-0">
        <View className="p-4 ">
          <Button
            size="lg"
            variant="primary"
            onClick={() => handlePayment(payData!)}
          >
            确认支付
          </Button>
        </View>
      </View>
    </AppContainer>
  )
} 