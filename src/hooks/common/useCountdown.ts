import { useState, useEffect, useCallback } from 'react'

interface UseCountdownOptions {
  initialTime: number // 初始时间（秒）
  onComplete?: () => void // 倒计时结束回调
  autoStart?: boolean // 是否自动开始
}

interface CountdownReturn {
  time: number // 剩余秒数
  formattedTime: string // 格式化的时间字符串 (MM:SS)
  isRunning: boolean // 是否正在运行
  start: () => void // 开始倒计时
  pause: () => void // 暂停倒计时
  reset: () => void // 重置倒计时
  isCompleted: boolean // 是否已完成
}

export function useCountdown({ 
  initialTime, 
  onComplete, 
  autoStart = true 
}: UseCountdownOptions): CountdownReturn {
  const [time, setTime] = useState(initialTime)
  const [isRunning, setIsRunning] = useState(autoStart)
  const [isCompleted, setIsCompleted] = useState(false)

  // 格式化时间为 MM:SS 格式
  const formatTime = useCallback((seconds: number): string => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
  }, [])

  const start = useCallback(() => {
    setIsRunning(true)
    setIsCompleted(false)
  }, [])

  const pause = useCallback(() => {
    setIsRunning(false)
  }, [])

  const reset = useCallback(() => {
    setTime(initialTime)
    setIsRunning(autoStart)
    setIsCompleted(false)
  }, [initialTime, autoStart])

  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null

    if (isRunning && time > 0) {
      intervalId = setInterval(() => {
        setTime(prevTime => {
          const newTime = prevTime - 1
          if (newTime <= 0) {
            setIsRunning(false)
            setIsCompleted(true)
            onComplete?.()
            return 0
          }
          return newTime
        })
      }, 1000)
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId)
      }
    }
  }, [isRunning, time, onComplete])

  return {
    time,
    formattedTime: formatTime(time),
    isRunning,
    start,
    pause,
    reset,
    isCompleted
  }
} 