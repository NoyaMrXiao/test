import { View, Text, Image, ViewProps } from '@tarojs/components'
import { ReactNode, createContext, useContext, useState } from 'react'
import { cn } from '@/business/actions/util'
import CheckIcon from '@/assets/icons/check.svg'

// ===== Context =====
interface CheckboxContextValue {
  checked: boolean
  disabled: boolean
  onCheckedChange: (checked: boolean) => void
}

const CheckboxContext = createContext<CheckboxContextValue | null>(null)

const useCheckboxContext = () => {
  const context = useContext(CheckboxContext)
  if (!context) {
    throw new Error('Checkbox compound components must be used within Checkbox')
  }
  return context
}

// ===== Root Component =====
interface CheckboxProps extends Omit<ViewProps, 'onChange'> {
  checked?: boolean
  defaultChecked?: boolean
  disabled?: boolean
  onCheckedChange?: (checked: boolean) => void
  children?: ReactNode
}

export function Checkbox({
  checked: controlledChecked,
  defaultChecked = false,
  disabled = false,
  onCheckedChange,
  className = '',
  children,
  ...props
}: CheckboxProps) {
  const [uncontrolledChecked, setUncontrolledChecked] = useState(defaultChecked)
  
  const isControlled = controlledChecked !== undefined
  const checked = isControlled ? controlledChecked : uncontrolledChecked

  const handleChange = (newChecked: boolean) => {
    if (disabled) return
    
    if (!isControlled) {
      setUncontrolledChecked(newChecked)
    }
    onCheckedChange?.(newChecked)
  }

  const handleClick = () => {
    if (!disabled) {
      handleChange(!checked)
    }
  }

  return (
    <CheckboxContext.Provider value={{ checked, disabled, onCheckedChange: handleChange }}>
      <View 
        className={cn(
          "inline-flex items-center gap-2",
          !disabled && "cursor-pointer",
          disabled && "opacity-50 cursor-not-allowed",
          className
        )}
        onClick={handleClick}
        {...props}
      >
        {children}
      </View>
    </CheckboxContext.Provider>
  )
}

// ===== Indicator Component =====
interface CheckboxIndicatorProps extends ViewProps {
  variant?: 'default' | 'rounded' | 'circle'
  size?: 'sm' | 'md' | 'lg'
  color?: 'primary' | 'success' | 'warning' | 'premium'
}

function CheckboxIndicator({
  variant = 'default',
  size = 'md',
  color = 'primary',
  className = '',
  ...props
}: CheckboxIndicatorProps) {
  const { checked, disabled } = useCheckboxContext()

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  }

  const variantClasses = {
    default: 'rounded',
    rounded: 'rounded-md',
    circle: 'rounded-full'
  }

  const colorClasses = {
    primary: {
      unchecked: 'border-solid border-gray-300 bg-white',
      checked: 'border-solid border-black bg-black'
    },
    success: {
      unchecked: 'border-solid border-gray-300 bg-white',
      checked: 'border-solid border-emerald-500 bg-emerald-500'
    },
    warning: {
      unchecked: 'border-solid border-gray-300 bg-white',
      checked: 'border-solid border-orange-500 bg-orange-500'
    },
    premium: {
      unchecked: 'border-solid border-gray-300 bg-white',
      checked: 'border-solid border-purple-600 bg-gradient-to-br from-purple-600 to-pink-500'
    }
  }

  return (
    <View
      className={cn(
        "flex items-center justify-center border-solid border-2 transition-all duration-200 active:scale-95",
        sizeClasses[size],
        variantClasses[variant],
        checked ? colorClasses[color].checked : colorClasses[color].unchecked,
        !disabled && "hover:border-gray-400",
        className
      )}
      {...props}
    >
      {checked && (
        <Image
          src={CheckIcon}
          className={cn(
            size === 'sm' && 'w-3 h-3',
            size === 'md' && 'w-3.5 h-3.5',
            size === 'lg' && 'w-4 h-4'
          )}
          mode="aspectFit"
        />
      )}
    </View>
  )
}

// ===== Label Component =====
interface CheckboxLabelProps extends ViewProps {
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
}

function CheckboxLabel({
  size = 'md',
  className = '',
  children,
  ...props
}: CheckboxLabelProps) {
  const { disabled } = useCheckboxContext()

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  }

  return (
    <Text
      className={cn(
        "select-none",
        sizeClasses[size],
        disabled ? "text-gray-400" : "text-gray-900",
        className
      )}
      {...props}
    >
      {children}
    </Text>
  )
}

// ===== Description Component =====
interface CheckboxDescriptionProps extends ViewProps {
  children: ReactNode
}

function CheckboxDescription({
  className = '',
  children,
  ...props
}: CheckboxDescriptionProps) {
  const { disabled } = useCheckboxContext()

  return (
    <Text
      className={cn(
        "text-xs block mt-1",
        disabled ? "text-gray-300" : "text-gray-500",
        className
      )}
      {...props}
    >
      {children}
    </Text>
  )
}

// ===== Export Compound Components =====
Checkbox.Indicator = CheckboxIndicator
Checkbox.Label = CheckboxLabel
Checkbox.Description = CheckboxDescription

export { CheckboxIndicator, CheckboxLabel, CheckboxDescription }

