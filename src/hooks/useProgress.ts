import { useState, useCallback, useEffect } from 'react'

export type ProductIndex = 0 | 1 | 2

export const useProductIndicator = (initialIndex: ProductIndex = 0) => {
  const [currentIndex, setCurrentIndex] = useState<ProductIndex>(initialIndex)

  // 当外部传入的 initialIndex 改变时，同步更新内部状态
  useEffect(() => {
    setCurrentIndex(initialIndex)
  }, [initialIndex])

  const setProductIndex = useCallback((index: ProductIndex) => {
    setCurrentIndex(index)
  }, [])

  const getIndicatorPosition = useCallback(() => {
    switch (currentIndex) {
      case 0:
        return 'w-1/3'
      case 1:
        return 'w-2/3'
      case 2:
        return 'w-full'
      default:
        return 'w-1/3'
    }
  }, [currentIndex])

  const getIndicatorLeft = useCallback(() => {
    switch (currentIndex) {
      case 0:
        return 'left-0'
      case 1:
        return 'left-1/3'
      case 2:
        return 'left-2/3'
      default:
        return 'left-0'
    }
  }, [currentIndex])

  return {
    currentIndex,
    setProductIndex,
    getIndicatorPosition,
    getIndicatorLeft
  }
}
