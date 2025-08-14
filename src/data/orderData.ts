// 订单类型定义
export interface Order {
  id: number
  orderNumber: string
  perfumeName: string
  type: 'experience' | 'purchase'
  typeText: string
  status: 'completed' | 'shipped' | 'cancelled' | 'pending'
  statusText: string
  createTime: string
  price: number
  imageUrl: string
}

// 订单详情类型定义
export interface OrderDetail {
  id: number
  orderNumber: string
  perfumeName: string
  type: 'experience' | 'purchase'
  typeText: string
  status: 'completed' | 'shipped' | 'pending' | 'cancelled'
  statusText: string
  createTime: string
  price: number
  imageUrl: string
  description: string
  shippingAddress?: string
  trackingNumber?: string
}

// 物流步骤类型定义
export interface ShippingStep {
  step: string
  status: 'completed' | 'current' | 'pending'
  time: string
}

// 标签页类型定义
export interface TabOption {
  key: 'all' | 'experience' | 'purchase' | 'completed' | 'cancelled'
  label: string
}

// 默认订单数据
export const defaultOrders: Order[] = [
  {
    id: 1,
    orderNumber: 'NF202403001',
    perfumeName: '午夜花香',
    type: 'experience',
    typeText: '喷香体验',
    status: 'completed',
    statusText: '已完成',
    createTime: '2024-03-1514:23',
    price: 9.9,
    imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=200&h=200&fit=crop&crop=center'
  },
  {
    id: 2,
    orderNumber: 'NF202402001',
    perfumeName: '柑橘爆发',
    type: 'purchase',
    typeText: '香水购买',
    status: 'shipped',
    statusText: '已发货',
    createTime: '2024-02-20 09:15',
    price: 198.0,
    imageUrl: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=200&h=200&fit=crop&crop=center'
  },
  {
    id: 3,
    orderNumber: 'NF202401001',
    perfumeName: '海洋微风',
    type: 'experience',
    typeText: '喷香体验',
    status: 'completed',
    statusText: '已完成',
    createTime: '2024-01-10 16:42',
    price: 12.8,
    imageUrl: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59d32?w=200&h=200&fit=crop&crop=center'
  },
  {
    id: 4,
    orderNumber: 'NF202312001',
    perfumeName: '森林私语',
    type: 'purchase',
    typeText: '香水购买',
    status: 'cancelled',
    statusText: '已取消',
    createTime: '2023-12-05 11:30',
    price: 259.0,
    imageUrl: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=200&h=200&fit=crop&crop=center'
  }
]

// 订单详情数据
export const orderDetailData: Record<string, OrderDetail> = {
  '1': {
    id: 1,
    orderNumber: 'NF202403001',
    perfumeName: '午夜花香',
    type: 'experience',
    typeText: '喷香体验',
    status: 'completed',
    statusText: '已完成',
    createTime: '2024-03-15 20:30',
    price: 9.9,
    imageUrl: '/assets/images/perfume-midnight.jpg',
    description: '深邃神秘的夜晚花香，融合茉莉与玫瑰的优雅',
  },
  '2': {
    id: 2,
    orderNumber: 'NF202402001',
    perfumeName: '柑橘爆发',
    type: 'purchase',
    typeText: '香水购买',
    status: 'shipped',
    statusText: '已发货',
    createTime: '2024-02-20 14:15',
    price: 198.0,
    imageUrl: '/assets/images/perfume-citrus.jpg',
    description: '清新活力的柑橘调香水，带来阳光般的温暖',
    shippingAddress: '北京市朝阳区工体北路88号',
    trackingNumber: 'SF202402001'
  },
  '3': {
    id: 3,
    orderNumber: 'NF202401001',
    perfumeName: '海洋微风',
    type: 'experience',
    typeText: '喷香体验',
    status: 'completed',
    statusText: '已完成',
    createTime: '2024-01-10 16:45',
    price: 12.8,
    imageUrl: '/assets/images/perfume-ocean.jpg',
    description: '清新海洋调，带来海风般的清爽感受',
  },
  '4': {
    id: 4,
    orderNumber: 'NF202312001',
    perfumeName: '森林私语',
    type: 'purchase',
    typeText: '香水购买',
    status: 'cancelled',
    statusText: '已取消',
    createTime: '2023-12-05 10:20',
    price: 259.0,
    imageUrl: '/assets/images/perfume-forest.jpg',
    description: '神秘森林调，木质香调带来深沉的自然气息',
  }
}

// 默认物流步骤数据
export const defaultShippingSteps: ShippingStep[] = [
  { step: '订单确认', status: 'completed', time: '2024-02-20 14:15' },
  { step: '商品出库', status: 'completed', time: '2024-02-21 09:30' },
  { step: '运输中', status: 'current', time: '2024-02-21 15:45' },
  { step: '派送中', status: 'pending', time: '' },
  { step: '已签收', status: 'pending', time: '' }
]

// 标签页配置
export const tabOptions: TabOption[] = [
  { key: 'all', label: '全部' },
  { key: 'experience', label: '喷香体验' },
  { key: 'purchase', label: '香水购买' },
  { key: 'completed', label: '已完成' },
  { key: 'cancelled', label: '已取消' }
] 