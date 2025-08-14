import { View, ViewProps } from '@tarojs/components'
import { ReactNode } from 'react'
import { Typography } from './Typography'

interface SwitchProps extends ViewProps {
  checked?: boolean
  onChange?: (checked: boolean) => void
  variant?: 'default' | 'neon' | 'pink' | 'green'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  label?: string
  labelPosition?: 'left' | 'right'
  children?: ReactNode
}

export function Switch({
  checked = false,
  onChange,
  variant = 'neon',
  size = 'md',
  disabled = false,
  label,
  labelPosition = 'right',
  children,
  className = '',
  ...props
}: SwitchProps) {
  const sizeClasses = {
    sm: {
      container: 'w-10 h-5',
      thumb: 'w-4 h-4',
      translate: 'translate-x-5'
    },
    md: {
      container: 'w-12 h-6',
      thumb: 'w-5 h-5',
      translate: 'translate-x-6'
    },
    lg: {
      container: 'w-14 h-7',
      thumb: 'w-6 h-6',
      translate: 'translate-x-7'
    }
  }

  const variantClasses = {
    default: {
      active: 'bg-gray-600',
      inactive: 'bg-gray-400',
      thumb: 'bg-white'
    },
    neon: {
      active: 'bg-accent-neon shadow-neon',
      inactive: 'bg-glass-bg border border-glass-border',
      thumb: 'bg-white shadow-neon'
    },
    pink: {
      active: 'bg-accent-pink shadow-pink',
      inactive: 'bg-glass-bg border border-glass-border',
      thumb: 'bg-white shadow-pink'
    },
    green: {
      active: 'bg-accent-green shadow-green',
      inactive: 'bg-glass-bg border border-glass-border',
      thumb: 'bg-white shadow-green'
    }
  }

  const handleToggle = () => {
    if (disabled) return
    onChange?.(!checked)
  }

  const switchElement = (
    <View
      className={`
        relative inline-flex items-center cursor-pointer transition-all duration-300 rounded-full
        ${sizeClasses[size].container}
        ${checked ? variantClasses[variant].active : variantClasses[variant].inactive}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}
      `}
      onClick={handleToggle}
      {...props}
    >
      {/* 滑块 */}
      <View
        className={`
          absolute left-0.5 top-0.5 rounded-full transition-all duration-300
          ${sizeClasses[size].thumb}
          ${variantClasses[variant].thumb}
          ${checked ? sizeClasses[size].translate : 'translate-x-0'}
          ${disabled ? '' : 'hover:shadow-lg'}
        `}
      />
      
      {/* 发光效果 */}
      {checked && variant !== 'default' && (
        <View
          className={`
            absolute inset-0 rounded-full opacity-30 animate-pulse
            ${variantClasses[variant].active}
          `}
        />
      )}
    </View>
  )

  const labelElement = (label || children) && (
    <View className="flex-1">
      {label ? (
        <Typography
          variant="body1"
          color={disabled ? 'secondary' : 'primary'}
          className={`font-medium ${disabled ? 'opacity-50' : ''}`}
        >
          {label}
        </Typography>
      ) : (
        children
      )}
    </View>
  )

  if (!label && !children) {
    return switchElement
  }

  return (
    <View className={`flex items-center gap-3 ${className}`}>
      {labelPosition === 'left' && labelElement}
      {switchElement}
      {labelPosition === 'right' && labelElement}
    </View>
  )
} 