// utils/cn.ts
import { CUSTOMER_SERVICE_PHONE, QIYE_WX } from '@/data/config';
import Taro from '@tarojs/taro';
import { clsx, ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(...inputs))
}

// 获取高度
export const getNavBarInfo = () => {
  const menuButton = Taro.getMenuButtonBoundingClientRect();
  const systemInfo = Taro.getWindowInfo();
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

// 订单状态,1:待支付 2:已支付 3:已使用/已完成 4:已取消
export const getOrderStatus = (status: number) => {
  switch (status) {
    case 1:
      return '待支付'
    case 2:
      return '已支付'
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


export const handleCallCustomerService = () => {
  Taro.makePhoneCall({
    phoneNumber: CUSTOMER_SERVICE_PHONE,
    success: () => {
      console.log('拨打电话成功')
    },
    fail: (err) => {
      console.error('拨打电话失败:', err)
      Taro.showToast({
        title: '拨打电话失败',
        icon: 'none'
      })
    }
  })
}

export const handleOpenCustomerService = () => {
  Taro.openCustomerServiceChat({
    extInfo: { url: QIYE_WX.WX_URL },
    corpId: QIYE_WX.WX_CORP_ID,
  })  
}