// components/BottomTabBar.tsx
import { View, Text, Navigator, Image } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { homeIcon, perfumeIcon, homeIconActive, perfumeIconActive, codeIcon } from '@/assets'
import { useTabHeight } from '@/usehooks/useTabHeight'
import { setCache } from '@/actions/qrcode'
import { bindMachine, trackEvent } from '@/actions/api'

const tabs = [
  { id: 'home', label: '首页', path: '/pages/index/index', icon: homeIcon, activeIcon: homeIconActive },
  { id: 'my-formula', label: '我的配方', path: '/pages/my-formulas/index', icon: perfumeIcon, activeIcon: perfumeIconActive },
]

export default function BottomTabBar() {
  // 使用封装好的 hook 获取底部安全距离
  const tabHeight = useTabHeight()
  const router = useRouter()
  const currentPath = router.path

  return (
    <View
      id="bottomTabBar"
      className="fixed z-50 px-3 bottom-0 left-0 w-full bg-bg-secondary"
    >
      <View className="grid grid-cols-3">
        <Navigator
          onClick={() => {
            Taro.vibrateShort()
          }}
          hoverClass="none"
          url={tabs[0].path}
          openType="switchTab"
          className="flex hover:scale-105 active:scale-110 transform transition-all duration-200 flex-col items-center rounded-lg py-1.5"
        >
          <Image src={currentPath === tabs[0].path ? tabs[0].activeIcon : tabs[0].icon} className="w-8 h-8" />
          <Text
            className={`${currentPath === tabs[0].path ? 'text-[#3E3936] font-semibold' : 'text-[#202020]'} text-xs`}>
            {tabs[0].label}
          </Text>
        </Navigator>
        <View className="flex flex-col items-center justify-center">
          <View
            onClick={() => {
              Taro.vibrateShort()
              trackEvent('小程序扫码体验', {
                pagePath: '/pages/index/index',
                eventProperties: {
                  entry_method: 'scan'
                }
              })

              // 显示扫码引导提示
              Taro.showModal({
                title: '扫码体验',
                content: '请将镜头对准机器上的二维码进行扫码，开始您的香氛体验！',
                confirmText: '开始扫码',
                cancelText: '取消',
                success: (res) => {
                  if (res.confirm) {
                    Taro.scanCode({
                      onlyFromCamera: true,
                      scanType: ['qrCode'],
                      success: (result) => {
                        console.log('扫码结果:', result)
                        // 处理扫码成功后的逻辑
                        Taro.showToast({
                          title: '扫码成功！',
                          icon: 'success'
                        })
                        bindMachine(result.result.split('?id=')[1])
                        setCache('qrCodeId', result.result.split('?id=')[1])
                        // 可以根据扫码结果跳转到相应页面
                        Taro.navigateTo({
                          url: `/pages/dev/index`
                        })
                      },
                      fail: (error) => {
                        console.log('扫码失败:', error)
                        if (error.errMsg.includes('cancel')) {
                          // 用户取消扫码，不显示错误提示
                          return
                        }
                        Taro.showToast({
                          title: '扫码失败，请重试',
                          icon: 'none'
                        })
                      }
                    })
                  }
                }
              })
            }}
            className="h-12 w-12 -translate-y-1.5 bg-black rounded-2xl flex items-center justify-center hover:scale-105 active:scale-110 transform transition-all duration-200 active:bg-blue-600">
            <Image src={codeIcon} className="w-8 h-8" />
          </View>
          <Text className="text-xs text-[#202020] mt-0.5 -translate-y-0.5">扫码体验</Text>
        </View>

        <Navigator
          onClick={() => {
            Taro.vibrateShort()
          }}
          hoverClass="none"
          url={tabs[1].path}
          openType="switchTab"
          className="flex hover:scale-105 active:scale-110 transform transition-all duration-200 flex-col items-center rounded-lg py-1.5"
        >
          <Image src={currentPath === tabs[1].path ? tabs[1].activeIcon : tabs[1].icon} className="w-8 h-8" />
          <Text
            className={`${currentPath === tabs[1].path ? 'text-[#3E3936] font-semibold' : 'text-[#202020]'} text-xs`}>
            {tabs[1].label}
          </Text>
        </Navigator>
      </View>
      {/* 底部安全距离 */}
      <View style={{ height: `${tabHeight}px` }}></View>
    </View>
  )
}