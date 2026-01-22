import { View, Text, Image } from '@tarojs/components'
import { Button } from '@/components/ui/Button'
import { contact } from '@/assets'
import { handleOpenCustomerService } from '@/business/actions/util'

export interface CustomerServiceButtonProps {
  /** 按钮样式类型 */
  variant?: 'floating' | 'inline' | 'icon-only'
  /** 是否显示提示文字 */
  showTip?: boolean
  /** 提示文字内容 */
  tipText?: string
  /** 按钮位置（仅在 floating 模式下有效） */
  position?: {
    top?: string | number
    right?: string | number
    bottom?: string | number
    left?: string | number
  }
  /** 自定义样式类名 */
  className?: string
  /** 点击回调 */
  onClick?: () => void
  /** 按钮大小 */
  size?: 'sm' | 'md' | 'lg'
}

/**
 * 客服按钮组件
 * 支持多种展示形式：浮动按钮、内联按钮、纯图标按钮
 */
export function CustomerServiceButton({
  variant = 'floating',
  showTip = false,
  tipText = '遇到问题，联系客服',
  position = { right: '16px' },
  className = '',
  onClick,
  size = 'md'
}: CustomerServiceButtonProps) {
  
  const handleClick = () => {
    if (onClick) {
      onClick()
    } else {
      handleOpenCustomerService()
    }
  }

  // 根据 size 设置按钮尺寸
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-12 h-12',
    lg: 'w-14 h-14'
  }

  const iconSizes = {
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-7 h-7'
  }

  // 浮动按钮样式
  if (variant === 'floating') {
    const positionStyles = {
      top: position.top,
      right: position.right,
      bottom: position.bottom,
      left: position.left
    }

    return (
      <View 
        className={`fixed z-50 ${className}`}
        style={positionStyles}
      >
        <View className="flex flex-col items-end">
          {/* 提示文字 */}
          {showTip && (
            <View className="bg-black/70 text-white text-xs px-2 py-1 rounded-lg mb-2 mr-1">
              <Text>{tipText}</Text>
            </View>
          )}
          
          {/* 客服按钮 */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClick}
            className={`${sizeClasses[size]} p-0 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-full shadow-lg hover:shadow-xl transition-all`}
          >
            <Image
              src={contact}
              className={iconSizes[size]}
              mode="aspectFit"
            />
          </Button>
        </View>
      </View>
    )
  }

  // 内联按钮样式
  if (variant === 'inline') {
    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={handleClick}
        className={`${sizeClasses[size]} p-0 bg-white border border-gray-300 rounded-full shadow-sm hover:shadow-md transition-all ${className}`}
      >
        <Image
          src={contact}
          className={iconSizes[size]}
          mode="aspectFit"
        />
      </Button>
    )
  }

  // 纯图标按钮
  return (
    <View
      onClick={handleClick}
      className={`${sizeClasses[size]} rounded-full border border-gray-300 flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-all ${className}`}
    >
      <Image
        src={contact}
        className={iconSizes[size]}
        mode="aspectFit"
      />
    </View>
  )
}

