import { about, contact, checkRight, re, serviceItem } from '../assets'

// 用户信息类型定义
export interface UserInfo {
  name: string
  status: string
  avatarUrl: string
  level: number
}

// 订单统计类型定义
export interface OrderStats {
  pending: number      // 待使用
  experience: number   // 喷香体验  
  purchase: number     // 香水购买
  completed: number    // 已完成
}

// 设置菜单项类型定义
export interface SettingItem {
  id: number
  title: string
  icon: string
  path: string
  description?: string
  openType?: string
}

// 默认用户信息
export const defaultUserInfo: UserInfo = {
  name: 'Sophia',
  status: '今日已使用香氛 ✅',
  avatarUrl: '/assets/images/user-avatar.jpg',
  level: 12
}

// 默认订单统计数据
export const defaultOrderStats: OrderStats = {
  pending: 2,      // 待使用
  experience: 1,   // 喷香体验  
  purchase: 15,    // 香水购买
  completed: 3     // 已完成
}

// 设置菜单项数据
export const settingItems: SettingItem[] = [
  {
    id: 1,
    title: '联系客服',
    icon: contact,
    path: '/pages/customer-service/index',
    openType: 'contact'
  },
  {
    id: 2,
    title: '用户协议',
    icon: serviceItem,
    path: '/pages/user-agreement/index',
  },
  {
    id: 3,
    title: '关于我们',
    icon: about,
    description: '关注公众号获取更多资讯',
    path: '/pages/about/index'
  }
] 
