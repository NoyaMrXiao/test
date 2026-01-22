import { Text, TextProps } from '@tarojs/components'
import { ReactNode } from 'react'
import { cn } from '@/business/actions/util'

interface TypographyProps extends TextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'body1' | 'body2' | 'caption'
  color?: 'primary' | 'secondary' | 'neon' | 'pink' | 'green' | 'white'
  glow?: boolean
  children: ReactNode
}

export function Typography({
  variant = 'body1',
  color = 'primary',
  glow = false,
  className = '',
  children,
  ...props
}: TypographyProps) {
  const variantClasses = {
    h1: 'text-4xl font-bold leading-tight',
    h2: 'text-3xl font-bold leading-tight',
    h3: 'text-2xl font-bold leading-tight',
    h4: 'text-xl font-bold leading-tight',
    body1: 'text-base leading-normal',
    body2: 'text-sm leading-relaxed',
    caption: 'text-xs leading-normal'
  }
  
  const colorClasses = {
    primary: 'text-text-primary',
    secondary: 'text-text-secondary',
    neon: 'text-accent-neon',
    pink: 'text-accent-pink',
    green: 'text-accent-green',
    white: 'text-white'
  }
  
  const glowClasses = {
    primary: 'text-shadow-glow',
    secondary: 'text-shadow-glow',
    neon: 'text-shadow-neon',
    pink: 'text-shadow-pink',
    green: 'text-shadow-neon',
    white: 'text-shadow-glow'
  }

  return (
    <Text 
      className={cn(
        variantClasses[variant],
        colorClasses[color],
        glow && glowClasses[color],
        className
      )} 
      {...props}
    >
      {children}
    </Text>
  )
} 