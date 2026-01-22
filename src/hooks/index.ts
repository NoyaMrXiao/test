// 通用
export { useCountdown } from './common/useCountdown'
export { useLoadingHandler } from './common/useLoadingHandler'

// 数据请求与分页
export { useFetch } from './data/useFetch'
export { usePageData, useListData } from './data/usePageData'

// 布局与导航
export { useNavBarInfo } from './layout/useNavHeight'
export { useTabHeight } from './layout/useTabHeight'
export { useTabBar } from './layout/useTabBar'

// 订单
export { useCreateOrder } from './order/useCreateOrder'
export type { CreateOrderParams, CreateOrderResponse, OrderSuccessParams } from './order/useCreateOrder'

// 用户
export { useUserInfo } from './user/useUser'

// 扫码与设备
export { useScanQrcode } from './scan/useScanQrcode'
export type { ScanSuccessParams, ScanTrackingInfo, ScanQrcodeConfig } from './scan/useScanQrcode'
export { useScanDetection, useIsScanEntry } from './scan/useScanDetection'
export { useScan } from './scan/useScan'
export { useQrcodeId } from './scan/useQrcodeId'
export { getFingerprint } from './scan/useQrcodeModel'

// 交互与动画
export { useTypewriter } from './ui/useTypewriter'
export { useProductIndicator } from './ui/useProgress'
export type { ProductIndex } from './ui/useProgress'
