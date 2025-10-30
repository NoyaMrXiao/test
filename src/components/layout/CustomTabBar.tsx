// components/BottomTabBar.tsx
import { View, Text, Navigator, Image } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { tabbarHome, tabbarHomeActive, tabbarProfile, tabbarProfileActive } from '@/assets'
import { useTabHeight } from '@/usehooks/useTabHeight'

const tabs = [
  { id: 'home', label: '首页', path: '/pages/index/index', icon: tabbarHome, activeIcon: tabbarHomeActive },
  { id: 'my', label: '我的', path: '/pages/my/index', icon: tabbarProfile, activeIcon: tabbarProfileActive },
]

export default function BottomTabBar() {
  // 使用封装好的 hook 获取底部安全距离
  const tabHeight = useTabHeight()
  const router = useRouter()
  const currentPath = router.path

  return (
    <View
      id="bottomTabBar"
      style={{
        background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.00) 0%, rgba(255, 255, 255, 0.80) 29.33%, #FFF 100%)'
      }}
      className="fixed z-50 px-3 bottom-0 left-0 w-full "
    >
      {/* 主体内容 - 纯色背景 */}
      <View className="grid grid-cols-2">
        {tabs.map((tab) => (
          <Navigator
            key={tab.id}
            onClick={() => {
              Taro.vibrateShort()
            }}
            hoverClass="none"
            url={tab.path}
            openType="switchTab"
            className="flex gap-1 hover:scale-105 active:scale-110 transform transition-all duration-200 flex-col items-center rounded-lg py-1.5"
          >
            <Image src={currentPath === tab.path ? tab.activeIcon : tab.icon} className="w-8 h-8" />
            <Text
              className={`${currentPath === tab.path ? 'text-text-primary font-semibold' : 'text-text-secondary'} text-xs`}>
              {tab.label}
            </Text>
          </Navigator>
        ))}
      </View>
      {/* 底部安全距离 */}
      <View style={{ height: `${tabHeight}px` }}></View>
    </View>
  )
}