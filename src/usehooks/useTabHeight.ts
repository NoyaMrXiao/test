import { useMemo } from 'react'
import Taro from '@tarojs/taro'

/**
 * 获取底部安全距离的 hook
 * @returns {number} 底部安全距离高度（单位：px）
 */
export function useTabHeight(): number {
  const tabHeight = useMemo(() => {
    const systemInfo = Taro.getSystemInfoSync()
    // 获取底部安全区域高度
    if (systemInfo.safeArea && systemInfo.screenHeight) {
      return systemInfo.screenHeight - systemInfo.safeArea.bottom
    }
    // 如果获取失败，返回默认值
    return 22
  }, [])

  return tabHeight
}

export default useTabHeight 