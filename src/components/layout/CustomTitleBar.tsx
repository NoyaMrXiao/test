import { View, Text, Image } from '@tarojs/components'
import { useNavBarInfo } from '@/hooks/useSystemInfo'
import { bottle } from '@/assets'

interface CustomTitleBarProps {
  /** 标题文本 */
  title: string
  /** 左侧图标 */
  icon?: string
  /** 图标尺寸 */
  iconSize?: 'sm' | 'md' | 'lg'
  /** 标题样式 */
  titleStyle?: 'default' | 'large' | 'bold'
  /** 背景色 */
  backgroundColor?: string
  /** 文字颜色 */
  textColor?: string
  /** 是否显示返回按钮 */
  showBack?: boolean
  /** 返回按钮点击事件 */
  onBack?: () => void
  /** 右侧内容 */
  rightContent?: React.ReactNode
  /** 自定义样式类名 */
  className?: string
}

export function CustomTitleBar({
  backgroundColor = '',
  showBack = false,
  rightContent,
  className = ''
}: CustomTitleBarProps) {
  const { statusBarHeight, navBarHeight } = useNavBarInfo()

  return (
    <View
      className={`fixed top-0 left-0 bg-bg-secondary right-0 z-50 ${backgroundColor} ${className}`}
      style={{
        paddingTop: statusBarHeight + 'px',
        height: (statusBarHeight + navBarHeight) + 'px'
      }}
    >
      <View
        className="flex w-full justify-center px-3"
        style={{
          height: `${navBarHeight}px`
        }}
      >
        {/* 左侧区域 */}
        <View className="absolute left-3 flex items-center gap-2">
          {showBack && (
            <Image src={bottle} className="w-8 h-8" />
          )}
          <Text className="text-gray-600 text-sm leading-tight">正在了解您的香水偏好......</Text>
        </View>

        {/* 右侧区域 */}
        {rightContent && (
          <View className="absolute right-3 flex flex-col items-center">
            {rightContent}
          </View>
        )}
      </View>
    </View>
  )
} 