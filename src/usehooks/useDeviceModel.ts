import Taro from "@tarojs/taro"

function generateShortId() {
    // 生成8位随机ID
    return Math.random().toString(36).substr(2, 8)
}

export function getFingerprint() {
    try {
        const sysInfo = Taro.getWindowInfo()
        const deviceInfo = Taro.getDeviceInfo()
        const accountInfo = Taro.getAccountInfoSync()
        
        // 安全地获取系统信息，提供默认值
        const {
            brand = deviceInfo.brand,
            model = deviceInfo.model, 
            system = deviceInfo.system,
            platform = deviceInfo.platform
        } = deviceInfo || {}
        
        const appId = accountInfo?.miniProgram?.appId || 'unknown'

        // 拼接关键信息
        const raw = `${brand}|${model}|${system}|${platform}|${appId}`
        
        // 优化哈希算法，生成更短的哈希值
        let hash = 0
        for (let i = 0; i < raw.length; i++) {
            hash = ((hash << 5) - hash) + raw.charCodeAt(i)
            hash = hash & hash // 转换为32位整数
        }
        
        // 转换为16进制并取前8位
        const shortHash = Math.abs(hash).toString(16).slice(0, 8)
        
        // 获取或生成短ID
        let shortId = Taro.getStorageSync('deviceShortId')
        if (!shortId) {
            shortId = generateShortId()
            Taro.setStorageSync('deviceShortId', shortId)
        }

        // 生成更短的指纹格式：fp_哈希8位_随机8位
        return `fp_${shortHash}_${shortId}`
        
    } catch (error) {
        console.error('生成指纹失败:', error)
        
        // 失败时的备用方案
        let fallbackId = Taro.getStorageSync('fallbackDeviceId')
        if (!fallbackId) {
            fallbackId = 'fb_' + Date.now().toString(36) + '_' + generateShortId()
            Taro.setStorageSync('fallbackDeviceId', fallbackId)
        }
        
        return fallbackId
    }
}

