// components/BottomTabBar.tsx
import { View, Text, Navigator, Image } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { useTabHeight } from '@/hooks'
import { TAB_CONFIG, type TabConfig } from '@/config/tabBar'
import { cart, contact, navHome, tag } from '@/assets'

const iconMap: Record<TabConfig['iconKey'], { icon: string; activeIcon: string }> = {
  home: { icon: navHome, activeIcon: navHome },
  mall: { icon: cart, activeIcon: cart },
  atlas: { icon: tag, activeIcon: tag },
  my: { icon: contact, activeIcon: contact },
}

export default function BottomTabBar() {
  const tabs = TAB_CONFIG.filter((tab) => tab.enabled).map((tab) => ({
    id: tab.id,
    label: tab.label,
    path: `/${tab.pagePath}`,
    icon: iconMap[tab.iconKey].icon,
    activeIcon: iconMap[tab.iconKey].activeIcon,
  }))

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
        <View
          className="grid rounded-t-2xl"
          style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}
        >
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
              {/* <Image
                src={currentPath === tab.path ? tab.activeIcon : tab.icon}
                className={`w-6 h-6 ${currentPath === tab.path ? 'opacity-100' : 'opacity-60'}`}
              /> */}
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
