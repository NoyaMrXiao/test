export const DEFAULT_COUNTDOWN = 10
export const CLICK_SPRAY_DELAY = 2000

export const QIYE_WX = {
    WX_URL: 'https://work.weixin.qq.com/kfid/kfc167474ad3fa6b1c3',
    WX_CORP_ID: 'ww2e4638e826d39495'
}

// 地图API配置
export const MAP_CONFIG = {
    // 腾讯地图API配置
    TENCENT_MAP: {
        API_KEY: 'YOUR_TENCENT_MAP_KEY',
        REVERSE_GEOCODE_URL: 'https://apis.map.qq.com/ws/geocoder/v1/',
        GEOCODE_URL: 'https://apis.map.qq.com/ws/geocoder/v1/'
    },
    // 高德地图API配置（备用）
    AMAP: {
        API_KEY: '5339257d7d88dba6282ba0fd74b79558',
        REVERSE_GEOCODE_URL: 'https://restapi.amap.com/v3/geocode/regeo',
        GEOCODE_URL: 'https://restapi.amap.com/v3/geocode/geo'
    }
} 
 
// 电话和邮箱
export const CONTACT_INFO = {
    PHONE: '18515020990',
    EMAIL: '441326917@qq.com'
}

// 向后兼容：客服电话（从 CONTACT_INFO 导出）
export const CUSTOMER_SERVICE_PHONE = CONTACT_INFO.PHONE
