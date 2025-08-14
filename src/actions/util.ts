// utils/cn.ts
import Taro from '@tarojs/taro';
import { clsx, ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(...inputs))
}

// 获取高度
export const getNavBarInfo = () => {
  const menuButton = Taro.getMenuButtonBoundingClientRect();
  const systemInfo = Taro.getSystemInfoSync();
  console.log('menuButton', Taro.getSystemSetting())
  console.log('systemInfo', systemInfo)
  const statusBarHeight = systemInfo.statusBarHeight || 20;
  const navBarHeight = (menuButton.top - statusBarHeight) * 2 + menuButton.height;
  const totalHeight = statusBarHeight + navBarHeight;
  return {
    statusBarHeight,
    navBarHeight,
    menuButtonHeight: menuButton.height,
    menuButtonTop: menuButton.top,
    totalHeight,
    menuButtonBottom: menuButton.bottom,
  };
};

// 订单状态,1:待支付 2:待使用 3:已使用 4:已取消
export const getOrderStatus = (status: number) => {
  switch (status) {
    case 1:
      return '待支付'
    case 2:
      return '待使用'
    case 3:
      return '已使用'
    case 4:
      return '已取消'
  }
}

export function cleanData(rawString: string) {
  console.log('rawString', rawString)
  if (!rawString || typeof rawString !== 'string') {
    console.error('输入数据无效:', rawString);
    return null;
  }

  // 去掉前缀
  const cleaned = rawString.trim().replace(/^data:\s*/, '');

  let result;
  try {
    result = JSON.parse(cleaned);
  } catch (e) {
    console.error('JSON解析失败:', e, cleaned);
    return null;
  }

  return {
    status: result.status,
    message: result.message
  };
}