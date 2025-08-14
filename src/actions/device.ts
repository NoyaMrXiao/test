import Taro from "@tarojs/taro"

const EXPIRE_TIME = 30 * 60 * 1000 // 30分钟（毫秒）

// 设置缓存
export function setCache(key: string, data: any) {
    try {
        const record = {
            value: data,
            expire: Date.now() + EXPIRE_TIME
        }
        Taro.setStorageSync(key, record)
    } catch (error) {
        console.error('设置缓存失败:', error)
    }
}

export function getCache<T = any>(key: string): T | null {
    try {
        const record = Taro.getStorageSync(key)
        
        // 如果没有记录或记录为空
        if (!record) {
            return null
        }
        
        // 如果记录不是对象类型或缺少必要属性
        if (typeof record !== 'object' || record === null || !record.hasOwnProperty('expire')) {
            console.warn(`缓存数据格式不正确，清除key: ${key}`)
            Taro.removeStorageSync(key)
            return null
        }
        
        // 检查是否过期
        if (Date.now() > record.expire) {
            Taro.removeStorageSync(key)
            return null
        }
        
        return record.value
    } catch (error) {
        console.error('获取缓存失败:', error)
        // 如果发生错误，尝试清除可能损坏的缓存
        try {
            Taro.removeStorageSync(key)
        } catch (removeError) {
            console.error('清除损坏缓存失败:', removeError)
        }
        return null
    }
}

// 清理所有过期或损坏的缓存
export function clearCorruptedCache() {
    try {
        const storageInfo = Taro.getStorageInfoSync()
        const keys = storageInfo.keys
        
        keys.forEach(key => {
            // 跳过系统关键数据
            if (key === 'token' || key === 'userInfo') {
                return
            }
            
            try {
                const data = Taro.getStorageSync(key)
                // 检查是否是我们的缓存格式
                if (data && typeof data === 'object' && data.hasOwnProperty('expire')) {
                    if (Date.now() > data.expire) {
                        console.log(`清理过期缓存: ${key}`)
                        Taro.removeStorageSync(key)
                    }
                }
            } catch (error) {
                console.warn(`清理损坏缓存: ${key}`, error)
                Taro.removeStorageSync(key)
            }
        })
    } catch (error) {
        console.error('清理缓存过程中出错:', error)
    }
}