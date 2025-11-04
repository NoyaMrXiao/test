/**
 * 日期时间工具函数
 */

/**
 * 格式化时间字符串
 * 兼容 iOS 系统，自动处理 "yyyy-MM-dd HH:mm:ss" 格式
 * 
 * @param timeString 时间字符串，支持 "yyyy-MM-dd HH:mm:ss" 格式
 * @param format 输出格式，可选值：
 *   - 'default': "yyyy-MM-dd HH:mm" (默认)
 *   - 'dot': "yyyy.MM.dd HH:mm" (订单详情页使用)
 * @returns 格式化后的时间字符串
 */
export function formatTime(
  timeString?: string | null,
  format: 'default' | 'dot' = 'default'
): string {
  if (!timeString) return ''
  
  try {
    // iOS 兼容性处理：将 "yyyy-MM-dd HH:mm:ss" 格式转换为 "yyyy-MM-ddTHH:mm:ss" 格式
    // iOS 只支持特定格式，需要将空格替换为 T
    let normalizedTime = timeString.trim()
    
    // 匹配 "yyyy-MM-dd HH:mm:ss" 或 "yyyy-MM-dd HH:mm" 格式，将第一个空格替换为 T
    if (/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}/.test(normalizedTime)) {
      normalizedTime = normalizedTime.replace(/\s+/, 'T')
    }
    
    const date = new Date(normalizedTime)
    
    // 检查日期是否有效
    if (isNaN(date.getTime())) {
      // 如果解析失败，尝试直接返回原字符串
      return timeString
    }
    
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')
    
    // 根据格式返回
    if (format === 'dot') {
      return `${year}.${month}.${day} ${hours}:${minutes}`
    }
    
    // 默认格式
    return `${year}-${month}-${day} ${hours}:${minutes}`
  } catch {
    return timeString
  }
}

/**
 * 格式化日期（只显示日期，不显示时间）
 * 
 * @param timeString 时间字符串
 * @param format 输出格式，可选值：
 *   - 'default': "yyyy-MM-dd" (默认)
 *   - 'dot': "yyyy.MM.dd"
 *   - 'slash': "yyyy/MM/dd"
 * @returns 格式化后的日期字符串
 */
export function formatDate(
  timeString?: string | null,
  format: 'default' | 'dot' | 'slash' = 'default'
): string {
  if (!timeString) return ''
  
  try {
    let normalizedTime = timeString.trim()
    
    // iOS 兼容性处理
    if (/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}/.test(normalizedTime)) {
      normalizedTime = normalizedTime.replace(/\s+/, 'T')
    }
    
    const date = new Date(normalizedTime)
    
    if (isNaN(date.getTime())) {
      return timeString
    }
    
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    
    switch (format) {
      case 'dot':
        return `${year}.${month}.${day}`
      case 'slash':
        return `${year}/${month}/${day}`
      default:
        return `${year}-${month}-${day}`
    }
  } catch {
    return timeString
  }
}

