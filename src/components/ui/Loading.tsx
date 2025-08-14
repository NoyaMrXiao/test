import { View, ViewProps } from '@tarojs/components'
import { Typography } from './Typography'

interface LoadingProps extends ViewProps {
  type?: 'spinner' | 'dots' | 'pulse' | 'bars' | 'neon-ring'
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'neon' | 'pink' | 'green'
  text?: string
  fullScreen?: boolean
  overlay?: boolean
}

export function Loading({
  type = 'neon-ring',
  size = 'md',
  variant = 'neon',
  text,
  fullScreen = false,
  overlay = false,
  className = '',
  ...props
}: LoadingProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  }

  const variantClasses = {
    default: 'border-gray-400',
    neon: 'border-accent-neon',
    pink: 'border-accent-pink',
    green: 'border-accent-green'
  }

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  }

  const renderLoader = () => {
    const baseClasses = sizeClasses[size]
    
    switch (type) {
      case 'spinner':
        return (
          <View 
            className={`${baseClasses} border-2 border-t-transparent rounded-full animate-spin ${variantClasses[variant]}`}
          />
        )
      
      case 'dots':
        return (
          <View className="flex gap-1">
            {[0, 1, 2].map(i => (
              <View
                key={i}
                className={`w-2 h-2 rounded-full animate-bounce ${
                  variant === 'neon' ? 'bg-accent-neon shadow-neon' :
                  variant === 'pink' ? 'bg-accent-pink shadow-pink' :
                  variant === 'green' ? 'bg-accent-green shadow-green' :
                  'bg-gray-400'
                }`}
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </View>
        )
      
      case 'pulse':
        return (
          <View 
            className={`${baseClasses} rounded-full animate-pulse ${
              variant === 'neon' ? 'bg-accent-neon shadow-neon' :
              variant === 'pink' ? 'bg-accent-pink shadow-pink' :
              variant === 'green' ? 'bg-accent-green shadow-green' :
              'bg-gray-400'
            }`}
          />
        )
      
      case 'bars':
        return (
          <View className="flex gap-1 items-end">
            {[0, 1, 2, 3].map(i => (
              <View
                key={i}
                className={`w-1 animate-bounce ${
                  variant === 'neon' ? 'bg-accent-neon shadow-neon' :
                  variant === 'pink' ? 'bg-accent-pink shadow-pink' :
                  variant === 'green' ? 'bg-accent-green shadow-green' :
                  'bg-gray-400'
                }`}
                style={{ 
                  height: `${12 + i * 4}px`,
                  animationDelay: `${i * 0.1}s`
                }}
              />
            ))}
          </View>
        )
      
      case 'neon-ring':
      default:
        return (
          <View className="relative">
            <View 
              className={`${baseClasses} border-2 border-transparent rounded-full`}
              style={{
                borderImage: `conic-gradient(from 0deg, transparent, ${
                  variant === 'neon' ? '#00ffff' :
                  variant === 'pink' ? '#ff00ff' :
                  variant === 'green' ? '#00ff00' :
                  '#999'
                }) 1`,
                animation: 'spin 1s linear infinite'
              }}
            />
            <View 
              className={`${baseClasses} absolute inset-0 border-2 border-transparent rounded-full opacity-50`}
              style={{
                borderImage: `conic-gradient(from 180deg, transparent, ${
                  variant === 'neon' ? '#00ffff' :
                  variant === 'pink' ? '#ff00ff' :
                  variant === 'green' ? '#00ff00' :
                  '#999'
                }) 1`,
                animation: 'spin 1.5s linear infinite reverse'
              }}
            />
          </View>
        )
    }
  }

  const content = (
    <View className={`flex flex-col items-center justify-center gap-4 ${className}`} {...props}>
      {renderLoader()}
      {text && (
        <Typography 
          variant="body2" 
          color={variant === 'default' ? 'secondary' : variant}
          glow={variant !== 'default'}
          className={`${textSizeClasses[size]} font-medium`}
        >
          {text}
        </Typography>
      )}
    </View>
  )

  if (fullScreen) {
    return (
      <View className="fixed inset-0 z-highest flex items-center justify-center bg-black/80 backdrop-blur-sm">
        {content}
      </View>
    )
  }

  if (overlay) {
    return (
      <View className="absolute inset-0 z-high flex items-center justify-center bg-black/50 backdrop-blur-sm">
        {content}
      </View>
    )
  }

  return content
} 