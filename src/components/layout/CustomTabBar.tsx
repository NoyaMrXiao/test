// components/BottomTabBar.tsx
import { View, Text, Navigator, Image } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { useTabHeight } from '@/usehooks/useTabHeight'
import { BookOpen, Store, House, UserRound } from 'lucide-taro-react'

const tabs = [
  { id: 'home', label: '首页', path: '/pages/index/index', icon: House, activeIcon: House },
  { id: 'mall', label: '商城', path: '/pages/mall/index', icon: Store, activeIcon: Store },
  { id: 'atlas', label: '图鉴', path: '/pages/atlas/index', icon: BookOpen, activeIcon: BookOpen },
  { id: 'my', label: '我的', path: '/pages/my/index', icon: UserRound, activeIcon: UserRound },
]

export default function BottomTabBar() {
  // 使用封装好的 hook 获取底部安全距离
  const tabHeight = useTabHeight()
  const router = useRouter()
  const currentPath = router.path

  return (
    <View
      id="bottomTabBar"
      className="fixed z-50 bottom-0 left-0 w-full"
    >
      {/* 磨砂玻璃容器 */}
      <View
        style={{
          background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.00) 0%, rgba(255, 255, 255, 0.75) 20%, rgba(255, 255, 255, 0.95) 100%)',
        }}
        className="px-3"
      >
        {/* Tab 内容 */}
        <View className="grid grid-cols-4 rounded-t-2xl">
          {tabs.map((tab) => (
            <Navigator
              key={tab.id}
              onClick={() => {
                Taro.vibrateShort()
              }}
              hoverClass="none"
              url={tab.path}
              openType="switchTab"
              className="flex gap-1 hover:scale-105 active:scale-110 transform transition-all duration-200 flex-col items-center rounded-lg py-2"
            >
              {currentPath === tab.path ? <tab.activeIcon className="w-6  h-6" /> : <tab.icon color='gray' className="w-6 h-6" />}
              <Text
                className={`${currentPath === tab.path ? 'text-text-primary font-semibold' : 'text-text-secondary'} text-xs`}>
                {tab.label}
              </Text>
            </Navigator>
          ))}
        </View>
        {/* 底部安全距离 */}
        <View style={{ height: `${tabHeight}px` }} className="bg-white/60"></View>
      </View>
    </View>
  )
}
