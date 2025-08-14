import React from 'react'
import { View, Text } from '@tarojs/components'

interface ProgressProps {
  variant?: 'linear' | 'circular'
  progress: number // 0-100
  size?: 'sm' | 'md' | 'lg'
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'neon'
  showText?: boolean
  thickness?: number
  className?: string
}

interface CircularProgressProps {
  percentage: number // 0-100
  size?: number
  strokeWidth?: number
  color?: string
  backgroundColor?: string
  showText?: boolean
  textColor?: string
  className?: string
}

export function Progress({
  variant = 'linear',
  progress,
  size = 'md',
  color = 'primary',
  showText = false,
  thickness,
  className = ''
}: ProgressProps) {
  if (variant === 'circular') {
    const sizeMap = { sm: 60, md: 80, lg: 100 }
    const strokeMap = { sm: 4, md: 6, lg: 8 }
    
    return (
      <CircularProgress
        percentage={progress}
        size={sizeMap[size]}
        strokeWidth={thickness || strokeMap[size]}
        color={getColorValue(color)}
        showText={showText}
        className={className}
      />
    )
  }

  // 线性进度条的原有实现...
  const sizeClasses = {
    sm: 'h-1',
    md: 'h-2', 
    lg: 'h-3'
  }
  
  const colorClasses = {
    primary: 'bg-accent-blue',
    secondary: 'bg-gray-400',
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    error: 'bg-red-500',
    neon: 'bg-accent-neon'
  }

  return (
    <View className={`w-full bg-gray-200 rounded-full overflow-hidden ${className}`}>
      <View 
        className={`${sizeClasses[size]} ${colorClasses[color]} transition-all duration-300 ease-out rounded-full`}
        style={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }}
      />
      {showText && (
        <Text className="text-xs text-center mt-1 text-gray-600">
          {Math.round(progress)}%
        </Text>
      )}
    </View>
  )
}

export function CircularProgress({
  percentage,
  size = 80,
  strokeWidth = 6,
  color = '#2A61FC',
  backgroundColor = '#E5E7EB',
  showText = true,
  textColor = '#374151',
  className = ''
}: CircularProgressProps) {
  // 计算圆的参数
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (percentage / 100) * circumference
  
  return (
    <View className={`relative ${className}`} style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        {/* 背景圆环 */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={backgroundColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        
        {/* 进度圆环 */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          style={{
            transition: 'stroke-dashoffset 0.6s ease-in-out'
          }}
        />
      </svg>
      
      {/* 中心文字 */}
      {showText && (
        <View className="absolute inset-0 flex items-center justify-center">
          <Text 
            className="font-semibold"
            style={{ 
              color: textColor,
              fontSize: size > 60 ? '14px' : '12px'
            }}
          >
            {Math.round(percentage)}%
          </Text>
        </View>
      )}
    </View>
  )
}

// 辅助函数：获取颜色值
function getColorValue(color: string): string {
  const colorMap = {
    primary: '#2A61FC',
    secondary: '#6B7280',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    neon: '#00FFFF'
  }
  return colorMap[color] || colorMap.primary
} 