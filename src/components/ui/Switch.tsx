import { View, Switch as TaroSwitch, SwitchProps as TaroSwitchProps } from '@tarojs/components'
import { ReactNode, useState } from 'react'
import { Typography } from './Typography'
import { cn } from '@/business/actions/util'

interface SwitchProps extends Omit<TaroSwitchProps, 'onChange'> {
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'primary'
  size?: 'sm' | 'md' | 'lg'
  label?: string
  labelPosition?: 'left' | 'right'
  description?: string
  children?: ReactNode
}

export function Switch({
  checked: controlledChecked,
  defaultChecked = false,
  onChange,
  variant = 'primary',
  size = 'md',
  disabled = false,
  label,
  labelPosition = 'right',
  description,
  children,
  className = '',
  color,
  ...props
}: SwitchProps) {
  const [uncontrolledChecked, setUncontrolledChecked] = useState(defaultChecked)
  
  const isControlled = controlledChecked !== undefined
  const checked = isControlled ? controlledChecked : uncontrolledChecked

  // 颜色映射（基于 Taro Switch 的 color 属性）
  const variantColors = {
    default: '#1aad19',  // 微信默认绿色
    success: '#10b981',  // emerald-500
    warning: '#f59e0b',  // amber-500
    danger: '#ef4444',   // red-500
    primary: '#3b82f6'   // blue-500
  }

  // 尺寸样式（通过 transform 缩放实现）
  const sizeStyles = {
    sm: {
      transform: 'scale(0.8)',
      transformOrigin: labelPosition === 'left' ? 'right center' : 'left center'
    },
    md: {},
    lg: {
      transform: 'scale(1.2)',
      transformOrigin: labelPosition === 'left' ? 'right center' : 'left center'
    }
  }

  const handleChange = (e: any) => {
    const newChecked = e.detail.value
    
    if (!isControlled) {
      setUncontrolledChecked(newChecked)
    }
    onChange?.(newChecked)
  }

  const switchElement = (
    <View
      className={cn(
        "inline-flex",
        size !== 'md' && "transition-transform duration-200"
      )}
      style={sizeStyles[size]}
    >
      <TaroSwitch
        checked={checked}
        disabled={disabled}
        color={color || variantColors[variant]}
        onChange={handleChange}
        className={cn(
          "m-0",
          disabled && "opacity-50"
        )}
        {...props}
      />
    </View>
  )

  const labelElement = (label || description || children) && (
    <View className="flex-1 min-w-0">
      {label ? (
        <View>
          <Typography
            variant="body1"
            color={disabled ? 'secondary' : 'primary'}
            className={cn("font-medium", disabled && "opacity-50")}
          >
            {label}
          </Typography>
          {description && (
            <Typography
              variant="caption"
              color="secondary"
              className={cn("mt-0.5 block", disabled && "opacity-50")}
            >
              {description}
            </Typography>
          )}
        </View>
      ) : (
        children
      )}
    </View>
  )

  if (!label && !description && !children) {
    return switchElement
  }

  return (
    <View className={cn("flex items-center gap-3", className)}>
      {labelPosition === 'left' && labelElement}
      {switchElement}
      {labelPosition === 'right' && labelElement}
    </View>
  )
} 