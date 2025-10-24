import { trackEvent } from "./api"
import { setCache } from "./qrcode"
import Taro from "@tarojs/taro"
export const onScanQrcode = () => {
    // 扫码绑定设备
    trackEvent('促销页面扫码绑定设备', {
        pagePath: '/pages/dev/components/PromotionPage',
        elementId: 'promotion_page_scan_qrcode',
        eventProperties: {
        },
    })
    Taro.scanCode({
        success: (res) => {
            console.log('扫码结果:', res)
            // 处理扫码结果，可能需要调用API绑定设备
            获取结果result: "https://app.leeloong.cn/wx/?id=72"
            // 获取id
            const id = res.result.split('?id=')[1]
            console.log('id', id)
            // 调用绑定设备接口
            setCache('qrCodeId', id)
            setQrcodeId(id)
        },
        fail: (err) => {
            console.error('扫码失败:', err)
            Taro.showToast({
                title: '扫码失败',
                icon: 'none'
            })
        }
    })
}