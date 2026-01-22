import { View, ViewProps, Text } from '@tarojs/components'
import { ReactNode, useState, useRef } from 'react'
import { cn } from '@/business/actions/util'

export interface SwipeActionButton {
  text: string
  color?: 'primary' | 'success' | 'warning' | 'danger' | 'default'
  backgroundColor?: string
  onClick?: () => void
  icon?: ReactNode
}

interface SwipeActionProps extends ViewProps {
  actions: SwipeActionButton[]
  disabled?: boolean
  autoClose?: boolean
  threshold?: number
  children: ReactNode
  onOpen?: () => void
  onClose?: () => void
}

export function SwipeAction({
  actions,
  disabled = false,
  autoClose = true,
  threshold = 40,
  children,
  className = '',
  onOpen,
  onClose,
  ...props
}: SwipeActionProps) {
  const [offsetX, setOffsetX] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const [isMoving, setIsMoving] = useState(false)
  const startX = useRef(0)
  const startOffsetX = useRef(0)
  const actionWidthValue = 75 * actions.length // 每个按钮75px

  const handleTouchStart = (e: any) => {
    if (disabled) return
    
    const touch = e.touches[0]
    startX.current = touch.clientX
    startOffsetX.current = offsetX
    setIsMoving(true)
  }

  const handleTouchMove = (e: any) => {
    if (disabled || !isMoving) return
    
    const touch = e.touches[0]
    const deltaX = touch.clientX - startX.current
    let newOffset = startOffsetX.current + deltaX

    // 限制滑动范围：向右不能超过0，向左不能超过操作按钮宽度
    if (newOffset > 0) {
      newOffset = 0
    } else if (newOffset < -actionWidthValue) {
      newOffset = -actionWidthValue
    }

    setOffsetX(newOffset)
  }

  const handleTouchEnd = () => {
    if (disabled || !isMoving) return
    
    setIsMoving(false)
    
    // 判断是否超过阈值
    if (Math.abs(offsetX) > threshold) {
      // 打开
      setOffsetX(-actionWidthValue)
      if (!isOpen) {
        setIsOpen(true)
        onOpen?.()
      }
    } else {
      // 关闭
      setOffsetX(0)
      if (isOpen) {
        setIsOpen(false)
        onClose?.()
      }
    }
  }

  const handleActionClick = (action: SwipeActionButton, e: any) => {
    e.stopPropagation()
    action.onClick?.()
    
    if (autoClose) {
      setOffsetX(0)
      setIsOpen(false)
      onClose?.()
    }
  }

  const getButtonColor = (color?: string) => {
    const colors = {
      primary: '#3b82f6',
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
      default: '#6b7280'
    }
    return colors[color as keyof typeof colors] || colors.default
  }

  return (
    <View className={cn("relative overflow-hidden bg-white", className)} {...props}>
      {/* 操作按钮区域（背景层） */}
      <View className="absolute top-0 right-0 bottom-0 flex" style={{ width: `${actionWidthValue}px` }}>
        {actions.map((action, index) => (
          <View
            key={index}
            className="flex-1 flex flex-col items-center justify-center active:opacity-80 transition-opacity"
            style={{
              backgroundColor: action.backgroundColor || getButtonColor(action.color)
            }}
            onClick={(e) => handleActionClick(action, e)}
            catchMove
          >
            {action.icon && (
              <View className="mb-1">{action.icon}</View>
            )}
            <Text className="text-sm text-white font-medium">{action.text}</Text>
          </View>
        ))}
      </View>

      {/* 内容区域（前景层） */}
      <View
        className="relative bg-white"
        style={{
          transform: `translateX(${offsetX}px)`,
          transition: isMoving ? 'none' : 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        catchMove
      >
        {children}
      </View>
    </View>
  )
}

// 带组合的 SwipeAction，支持多个联动
interface SwipeActionGroupProps {
  children: ReactNode
  className?: string
}

export function SwipeActionGroup({
  children,
  className = ''
}: SwipeActionGroupProps) {
  return (
    <View className={cn("space-y-0", className)}>
      {children}
    </View>
  )
}

