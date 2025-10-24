import { Button as TaroButton, ButtonProps } from '@tarojs/components'
import { ReactNode } from 'react'
import { cn } from '@/actions/util'

interface UIButtonProps extends Omit<ButtonProps, 'size'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'premium' | 'success' | 'warning' | 'fragrance' | 'glass'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  icon?: ReactNode
  fullWidth?: boolean
  children: ReactNode
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  fullWidth = false,
  disabled,
  className = '',
  children,
  ...props
}: UIButtonProps) {
  const baseClasses = 'font-semibold flex items-center justify-center transition-all duration-300 border-none outline-none cursor-pointer active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2'
  
  const variantClasses = {
    primary: 'bg-black text-white hover:bg-gray-800 focus:ring-blue-500 shadow-md hover:shadow-lg',
    secondary: 'bg-gray-500 text-white hover:bg-gray-700 focus:ring-gray-500 shadow-md hover:shadow-lg',
    outline: 'bg-transparent border-solid border-2 border-[#D5D5D5] text-black hover:bg-[#F6F6F4] hover:border-[#D5D5D5] hover:text-black focus:ring-blue-500 transition-all duration-200',
    ghost: 'bg-transparent text-gray-700 hover:bg-gray-100 hover:text-gray-900 focus:ring-gray-500 transition-all duration-200',
    premium: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-600 hover:to-orange-600 focus:ring-amber-500 shadow-lg hover:shadow-xl',
    success: 'bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-500 shadow-md hover:shadow-lg',
    warning: 'bg-orange-500 text-white hover:bg-orange-600 focus:ring-orange-500 shadow-md hover:shadow-lg',
    fragrance: 'bg-purple-600 text-white hover:bg-purple-700 focus:ring-purple-500 shadow-lg hover:shadow-xl',
    glass: 'bg-white/20 backdrop-blur-md border border-white/30 text-gray-800 hover:bg-white/30 hover:border-white/40 focus:ring-white/50 shadow-lg hover:shadow-xl'
  }
  
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs h-8 rounded-full',
    md: 'px-6 py-2.5 text-sm h-10 rounded-full',
    lg: 'px-8 py-3 text-base h-12 rounded-full'
  }
  
  const disabledClasses = 'opacity-50 cursor-not-allowed bg-gray-300 text-gray-500 hover:bg-gray-300 active:scale-100 shadow-none'
  
  const finalClasses = [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    fullWidth ? 'w-full' : '',
    disabled ? disabledClasses : '',
    className
  ].filter(Boolean).join(' ')

  return (
    <TaroButton
      className={cn(finalClasses, className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
      )}
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </TaroButton>
  )
} 