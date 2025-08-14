import { View, Image, ViewProps } from '@tarojs/components'
import { ReactNode } from 'react'
import { Typography } from './Typography'

interface AvatarProps extends ViewProps {
  src?: string
  alt?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  shape?: 'circle' | 'square'
  variant?: 'default' | 'neon' | 'pink' | 'green'
  placeholder?: string
  icon?: ReactNode
  bordered?: boolean
  onClick?: () => void
}

export function Avatar({
  src,
  alt,
  size = 'md',
  shape = 'circle',
  variant = 'default',
  placeholder,
  icon,
  bordered = false,
  onClick,
  className = '',
  ...props
}: AvatarProps) {
  const sizeClasses = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-12 h-12 text-base',
    lg: 'w-16 h-16 text-lg',
    xl: 'w-20 h-20 text-xl'
  }

  const shapeClasses = {
    circle: 'rounded-full',
    square: 'rounded-xl'
  }

  const borderClasses = {
    default: 'border-2 border-glass-border',
    neon: 'border-2 border-accent-neon shadow-neon',
    pink: 'border-2 border-accent-pink shadow-pink',
    green: 'border-2 border-accent-green shadow-green'
  }

  const backgroundClasses = {
    default: 'bg-glass-bg',
    neon: 'bg-gradient-to-br from-accent-neon/20 to-accent-neon/10',
    pink: 'bg-gradient-to-br from-accent-pink/20 to-accent-pink/10',
    green: 'bg-gradient-to-br from-accent-green/20 to-accent-green/10'
  }

  const baseClasses = [
    'relative flex items-center justify-center overflow-hidden transition-all duration-300',
    sizeClasses[size],
    shapeClasses[shape],
    bordered ? borderClasses[variant] : '',
    backgroundClasses[variant],
    onClick ? 'cursor-pointer hover:scale-105' : '',
    className
  ].filter(Boolean).join(' ')

  const getInitials = (name: string) => {
    if (!name) return ''
    const parts = name.split(' ')
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase()
    }
    return name[0].toUpperCase()
  }

  const renderContent = () => {
    // 如果有图片，显示图片
    if (src) {
      return (
        <Image
          src={src}
          className="w-full h-full object-cover"
          mode="aspectFill"
        />
      )
    }

    // 如果有图标，显示图标
    if (icon) {
      return (
        <View className="flex items-center justify-center w-full h-full">
          {icon}
        </View>
      )
    }

    // 如果有占位符文字，显示首字母
    if (placeholder) {
      return (
        <Typography 
          variant="body1" 
          color={variant === 'default' ? 'secondary' : variant}
          glow={variant !== 'default'}
          className="font-bold"
        >
          {getInitials(placeholder)}
        </Typography>
      )
    }

    // 默认显示用户图标
    return (
      <Typography 
        variant="body1" 
        color={variant === 'default' ? 'secondary' : variant}
        glow={variant !== 'default'}
        className="font-bold"
      >
        👤
      </Typography>
    )
  }

  return (
    <View 
      className={baseClasses} 
      onClick={onClick}
      {...props}
    >
      {renderContent()}
      
      {/* 悬浮效果 */}
      {variant !== 'default' && (
        <View className={`absolute inset-0 ${shapeClasses[shape]} pointer-events-none opacity-0 hover:opacity-20 transition-opacity duration-300 ${
          variant === 'neon' ? 'bg-accent-neon' :
          variant === 'pink' ? 'bg-accent-pink' :
          variant === 'green' ? 'bg-accent-green' :
          ''
        }`} />
      )}
    </View>
  )
} 