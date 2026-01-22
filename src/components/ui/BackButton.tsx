import React from 'react'
import { View, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { chevronLeft } from '@/assets'
import { cn } from '@/business/actions/util'

/**
 * 返回按钮组件
 * 
 * 提供多种现代化的视觉效果，包括液态玻璃、霓虹发光等特效
 * 支持自定义尺寸、样式变体和点击事件
 * 
 * @example
 * // 基础用法
 * <BackButton />
 * 
 * // 液态玻璃效果
 * <BackButton variant="glass" />
 * 
 * // 动态液态效果
 * <BackButton variant="liquid" size="lg" />
 * 
 * // 霓虹发光效果
 * <BackButton variant="neon" />
 * 
 * // 自定义点击事件
 * <BackButton onClick={() => console.log('自定义返回')} />
 */

interface BackButtonProps {
  /** 自定义类名 */
  className?: string
  /** 自定义图标尺寸 */
  iconSize?: string
  /** 自定义点击事件，默认调用 Taro.navigateBack() */
  onClick?: () => void
  /** 按钮尺寸变体 */
  size?: 'sm' | 'md' | 'lg'
  /** 
   * 按钮样式变体
   * - default: 标准白色背景
   * - ghost: 半透明白色背景
   * - outline: 透明背景带边框
   * - glass: 液态玻璃效果（浅色）
   * - glass-dark: 液态玻璃效果（深色）
   * - glass-colorful: 彩色渐变液态玻璃
   * - liquid: 动态液态效果带脉冲动画
   * - neon: 霓虹发光效果
   */
  variant?: 'default' | 'ghost' | 'outline' | 'glass' | 'glass-dark' | 'glass-colorful' | 'liquid' | 'neon'
}

export function BackButton({
  className = '',
  iconSize,
  onClick,
  size = 'md',
  variant = 'default'
}: BackButtonProps) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10'
  }

  const iconSizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  }

  const variantClasses = {
    default: 'bg-white shadow-sm border border-gray-100',
    ghost: 'bg-white/80 backdrop-blur-sm',
    outline: 'bg-transparent border-2 border-white/30',
    glass: 'bg-white/20 backdrop-blur-md border border-white/30 shadow-lg hover:bg-white/30 hover:border-white/40 transition-all duration-300',
    'glass-dark': 'bg-black/20 backdrop-blur-md border border-white/20 shadow-xl hover:bg-black/30 hover:border-white/30 transition-all duration-300',
    'glass-colorful': 'bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-blue-500/20 backdrop-blur-md border border-white/30 shadow-lg hover:from-purple-500/30 hover:via-pink-500/30 hover:to-blue-500/30 transition-all duration-300',
    liquid: 'bg-gradient-to-br from-cyan-400/30 via-blue-500/20 to-purple-600/30 backdrop-blur-xl border border-white/20 shadow-2xl hover:from-cyan-400/40 hover:via-blue-500/30 hover:to-purple-600/40 hover:shadow-cyan-200/25 transition-all duration-500 animate-pulse',
    neon: 'bg-black/40 backdrop-blur-lg border border-cyan-400/50 shadow-lg shadow-cyan-400/25 hover:border-cyan-300 hover:shadow-cyan-300/40 hover:bg-black/50 transition-all duration-300'
  }

  const iconColorClasses = {
    default: 'brightness-0 opacity-70',
    ghost: 'brightness-0 opacity-70',
    outline: 'brightness-0 invert opacity-90',
    glass: 'brightness-0 invert opacity-90',
    'glass-dark': 'brightness-0 invert opacity-90',
    'glass-colorful': 'brightness-0 invert opacity-90',
    liquid: 'brightness-0 invert opacity-90 drop-shadow-sm',
    neon: 'brightness-0 invert opacity-90 filter drop-shadow-[0_0_2px_#00ffff]'
  }

  const handleClick = () => {
    if (onClick) {
      onClick()
    } else {
      Taro.navigateBack()
    }
  }

  return (
    <View
      className={cn(
        'rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 active:scale-95 hover:shadow-md',
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      onClick={handleClick}
    >
      <Image
        src={chevronLeft}
        className={cn(
          iconSize || iconSizeClasses[size],
          iconColorClasses[variant]
        )}
      />
    </View>
  )
} 