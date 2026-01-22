import { View, ViewProps } from '@tarojs/components'
import { ReactNode } from 'react'
import { cn } from '@/business/actions/util'
import { Card } from './Card'
import { Typography } from './Typography'
import { Button } from './Button'

interface ModalProps extends ViewProps {
  visible: boolean
  title?: string
  onClose?: () => void
  onConfirm?: () => void
  onCancel?: () => void
  confirmText?: string
  cancelText?: string
  variant?: 'default' | 'glass' | 'premium'
  size?: 'sm' | 'md' | 'lg'
  position?: 'center' | 'bottom'
  showCloseButton?: boolean
  maskClosable?: boolean
  children?: ReactNode
}

export function Modal({
  visible,
  title,
  onClose,
  onConfirm,
  onCancel,
  confirmText = '确认',
  cancelText = '取消',
  variant = 'default',
  size = 'md',
  position = 'center',
  showCloseButton = false,
  maskClosable = true,
  children,
  className = '',
  ...props
}: ModalProps) {
  if (!visible) return null

  const sizeClasses = {
    sm: 'max-w-xs',
    md: 'max-w-sm',
    lg: 'max-w-md'
  }
  const positionClasses = {
    center: 'items-center justify-center',
    bottom: 'items-end justify-center pb-4'
  }

  const handleMaskClick = () => {
    if (maskClosable && onClose) {
      onClose()
    }
  }

  const handleModalClick = (e: any) => {
    e.stopPropagation()
  }

  const handleCancel = () => {
    onCancel?.()
    onClose?.()
  }

  const handleConfirm = () => {
    onConfirm?.()
    onClose?.()
  }

  return (
    <View 
      className={cn(
        "fixed inset-0 z-highest flex p-4 bg-black/70 backdrop-blur-sm",
        positionClasses[position]
      )}
      onClick={handleMaskClick}
      {...props}
    >
      <View 
        className={cn(
          "w-full transform transition-all duration-300 relative",
          sizeClasses[size],
          className
        )}
        onClick={handleModalClick}
      >
        <Card variant={variant} padding="lg" className="relative">
          {/* 关闭按钮 */}
          {showCloseButton && (
            <View 
              className={cn(
                "absolute top-4 right-4 w-8 h-8",
                "flex items-center justify-center rounded-full",
                "bg-glass-bg hover:bg-glass-bg-light",
                "cursor-pointer transition-colors duration-200"
              )}
              onClick={onClose}
            >
              <Typography variant="body1" color="secondary">✕</Typography>
            </View>
          )}

          {/* 标题 */}
          {title && (
            <View className={cn("mb-6")}>
              <Typography variant="h3" color="neon" glow className="text-center">
                {title}
              </Typography>
            </View>
          )}

          {/* 内容 */}
          {children && (
            <View className={cn("mb-6")}>
              {children}
            </View>
          )}

          {/* 操作按钮 */}
          {(onConfirm || onCancel) && (
            <View className={"flex items-center gap-2"}>
              {onCancel && (
                <Button
                  variant="outline"
                  size="md"
                  className="whitespace-nowrap mx-auto w-full max-w-48"
                  onClick={handleCancel}
                >
                  {cancelText}
                </Button>
              )}
              {onConfirm && (
                <Button
                  variant="primary"
                  size="md"
                  className="whitespace-nowrap mx-auto w-full max-w-48"
                  onClick={handleConfirm}
                >
                  {confirmText}
                </Button>
              )}
            </View>
          )}
        </Card>
      </View>
    </View>
  )
} 
