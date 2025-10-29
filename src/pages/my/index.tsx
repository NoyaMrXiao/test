import { View, Text, Image, ScrollView } from '@tarojs/components'
import { useState } from 'react'
import Taro from '@tarojs/taro'
import { AppContainer } from '@/components/layout'
import { trackEvent } from '@/actions/api'
import { toship, shipping, pending, checkRight, empty } from '@/assets'
import { edit } from '@/assets'

export default function My() {
  const [userInfo] = useState({
    avatarUrl: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/avatar-default.png',
    nickName: '未设置签名',
    signature: ''
  })

  const orderStats = [
    { id: 1, icon: pending, label: '待支付', count: 0, path: '/packageA/my-orders/index?type=pending' },
    { id: 2, icon: toship, label: '待发货', count: 0, path: '/packageA/my-orders/index?type=toship' },
    { id: 3, icon: shipping, label: '待收货', count: 0, path: '/packageA/my-orders/index?type=shipping' },
  ]

  // 模拟订单数据
  const orderList = []

  const handleEditProfile = () => {
    Taro.vibrateShort()
    trackEvent('点击编辑个人信息')
    Taro.navigateTo({
      url: '/pages/my/edit'
    })
  }

  const handleScanCode = () => {
    Taro.vibrateShort()
    trackEvent('点击扫码')
    Taro.scanCode({
      success: (res) => {
        console.log('扫码结果:', res)
      }
    })
  }

  const handleSettings = () => {
    Taro.vibrateShort()
    trackEvent('点击设置')
    Taro.showToast({
      title: '功能开发中',
      icon: 'none'
    })
  }

  const handleOrderNav = (path: string, label: string) => {
    Taro.vibrateShort()
    trackEvent('点击订单快捷入口', {
      eventProperties: { type: label }
    })
    Taro.navigateTo({ url: path })
  }

  const handleViewAllOrders = () => {
    Taro.vibrateShort()
    trackEvent('查看全部订单')
    Taro.navigateTo({
      url: '/packageA/my-orders/index'
    })
  }

  return (
    <AppContainer
      showNavigation={false}
      showTabBar={true}
      className='h-screen'
    >
        {/* 顶部用户信息区域 */}
        <View className="relative flex flex-col justify-end z-10 h-56 bg-gradient-to-br from-gray-700 via-gray-600 to-gray-500 px-6 pt-16 pb-8">
          {/* 用户头像和信息 */}
          <View className="flex pb-4 flex-row items-center">
            <Image
              src='http://odefonts.oss-cn-shanghai.aliyuncs.com/users/cmemkihb40000tr3dki6ggtiq/images/1757473937232_wip5t6.jpg'
              className="w-16 h-16 rounded-full border-2 border-solid border-white/30"
              mode="aspectFill"
            />
            <View className="ml-4 flex-1">
              <Text className="text-text-primary text-xl block mb-1">NAME</Text>
              <View className="flex flex-row items-center gap-2">
                <Text className="text-text-primary text-base">{userInfo.nickName}</Text>
                <View onClick={handleEditProfile}>
                  <Image src={edit} className="w-4 h-4" mode="scaleToFill" />
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* 订单卡片区域 */}
        <View className="-mt-6">
          <View className="relative px-4 z-50 bg-white rounded-t-2xl border border-solid border-border-primary py-4">
            {/* 订单状态快捷入口 */}
            <View className="flex items-center justify-between">

              <Text className='text-lg  font-bold'>
                订单
              </Text>
              <View 
              onClick={handleViewAllOrders}
              className="flex items-center gap-1">
                <Text className='text-text-secondary text-sm'>全部</Text>
                <Image src={checkRight} className="w-4 h-4" mode="scaleToFill" />
              </View>
            </View>

            <View className="flex mt-4 flex-row justify-around">
              {orderStats.map((item) => (
                <View
                  key={item.id}
                  className="flex flex-col items-center gap-2 active:scale-95 transition-transform"
                  onClick={() => handleOrderNav(item.path, item.label)}
                >
                  <Image src={item.icon} className="w-8 h-8" mode="scaleToFill" />
                  <Text className="text-text-primary text-xs">{item.label}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* 订单列表 */}
        <View className="px-4 mt-4 pb-24">
          {orderList.length > 0 ? (
            <View className="grid grid-cols-2 gap-3">
              {orderList.map((order) => (
                <View
                  key={order.id}
                  className="bg-white rounded-md overflow-hidden active:scale-98 transition-transform"
                  onClick={() => {
                    Taro.vibrateShort()
                    Taro.navigateTo({
                      url: `/packageA/my-orders/order-detail?id=${order.id}`
                    })
                  }}
                >
                  <Image
                    src={order.image}
                    className="w-full h-40"
                    mode="aspectFill"
                  />
                  <View className="p-3">
                    <Text className="text-black text-sm font-bold block mb-1">
                      {order.title}
                    </Text>
                    <Text className="text-gray-400 text-xs block">
                      {order.date}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          ) : (
            <View className="flex flex-col items-center justify-center py-16 px-6">
              <Image
                src={empty}
                className="w-32 h-32 mb-6 opacity-60"
                mode="aspectFit"
              />
              <Text className="text-text-secondary text-base mb-2 block">
                暂无订单记录
              </Text>
              <Text className="text-text-tertiary text-xs text-center block mb-6">
                快去选购你的专属香氛吧
              </Text>
              <View
                className="bg-primary px-8 py-3 rounded-full active:scale-95 transition-transform"
                onClick={() => {
                  Taro.vibrateShort()
                  trackEvent('空状态-去逛逛')
                  Taro.switchTab({ url: '/pages/products/index' })
                }}
              >
                <Text className="text-white text-sm block">
                  去逛逛
                </Text>
              </View>
            </View>
          )}
        </View>
    </AppContainer>
  )
}