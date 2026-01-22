import { useState, useEffect } from 'react'

export interface TypewriterOptions {
  texts: string[]
  speed?: number
  deleteSpeed?: number
  pauseTime?: number
  loop?: boolean
}

export function useTypewriter({
  texts,
  speed = 100,
  deleteSpeed = 50,
  pauseTime = 2000,
  loop = true
}: TypewriterOptions) {
  const [currentText, setCurrentText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [currentCharIndex, setCurrentCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (!texts.length) return

    let timeout: NodeJS.Timeout

    const typewriterEffect = () => {
      const currentTextToShow = texts[currentIndex]

      if (!isDeleting && currentCharIndex <= currentTextToShow.length) {
        // 正在打字
        setCurrentText(currentTextToShow.substring(0, currentCharIndex))
        setCurrentCharIndex(prev => prev + 1)
        
        if (currentCharIndex >= currentTextToShow.length) {
          // 打字完成，暂停
          setIsPaused(true)
          timeout = setTimeout(() => {
            setIsPaused(false)
            setIsDeleting(true)
          }, pauseTime)
          return
        }
      } else if (isDeleting && currentCharIndex >= 0) {
        // 正在删除
        setCurrentText(currentTextToShow.substring(0, currentCharIndex))
        setCurrentCharIndex(prev => prev - 1)
        
        if (currentCharIndex < 0) {
          // 删除完成，切换到下一个文本
          setIsDeleting(false)
          setCurrentIndex(prev => (prev + 1) % texts.length)
          setCurrentCharIndex(0)
          
          if (!loop && currentIndex >= texts.length - 1) {
            return
          }
          
          timeout = setTimeout(typewriterEffect, 500)
          return
        }
      }

      if (!isPaused) {
        const currentSpeed = isDeleting ? deleteSpeed : speed
        timeout = setTimeout(typewriterEffect, currentSpeed)
      }
    }

    timeout = setTimeout(typewriterEffect, 1000)

    return () => {
      if (timeout) {
        clearTimeout(timeout)
      }
    }
  }, [texts, currentIndex, currentCharIndex, isDeleting, isPaused, speed, deleteSpeed, pauseTime, loop])

  return currentText
} 