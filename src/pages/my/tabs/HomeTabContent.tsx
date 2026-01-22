import { useEffect, useState } from "react";
import { View, Text, Image, ScrollView } from "@tarojs/components";
import { checkRight } from "@/assets";
import { doneIcon, pendingPaymentIcon, recieveIcon, sendIcon } from "@/assets";
import Taro from "@tarojs/taro";
import { trackEvent } from "@/business/actions/api";
import { OrderStatusCountSummary, PerfumeHistoryRecord } from "@/types/index_ll";
import { getPerfumeHistory, getOrderStatusCount } from "@/business/actions/api_ll";

export interface HomeTabContentProps {
  onOrderTypeClick: (
    type: "purchase" | "experience",
    label: string
  ) => void;
}

type OrderStatusKey = 'pending_payment' | 'pending_shipment' | 'pending_receive' | 'completed'

const labels: Array<{
  label: string
  icon: string
  status: OrderStatusKey
}> = [
    {
      label: '待付款',
      icon: pendingPaymentIcon,
      status: 'pending_payment'
    }, {
      label: '待发货',
      icon: sendIcon,
      status: 'pending_shipment'
    }, {
      label: '待收货',
      icon: recieveIcon,
      status: 'pending_receive'
    }, {
      label: '已完成',
      icon: doneIcon,
      status: 'completed'
    }
  ]


export function HomeTabContent(props: HomeTabContentProps) {
  const [perfumeHistory, setPerfumeHistory] = useState<PerfumeHistoryRecord[]>([]);
  const [orderStatusCount, setOrderStatusCount] = useState<OrderStatusCountSummary>({
    pendingReceive: 0,
    pendingPayment: 0,
    pendingShipment: 0,
    completed: 0
  });
  useEffect(() => {
    getOrderStatusCount(false).then((res) => {
      setOrderStatusCount(res);
    });
    getPerfumeHistory(1, 5, false).then((res) => {
      setPerfumeHistory(res.records || []);
    });
  }, []);

  // 处理我的历史 - 全部按钮点击
  const handleHistoryAllClick = () => {
    Taro.vibrateShort();
    trackEvent("点击我的历史全部", {
      pagePath: "/pages/my/index",
      elementId: "my_history_all"
    });
    // 跳转到历史页面
    Taro.navigateTo({
      url: "/pages/my/history"
    });
  };

  // 处理整瓶购买订单点击
  const handlePurchaseOrderClick = () => {
    Taro.vibrateShort();
    trackEvent("点击整瓶购买订单", {
      pagePath: "/pages/my/index",
      elementId: "purchase_order_card"
    });
    props.onOrderTypeClick("purchase", "整瓶购买订单");
  };

  // 处理订单状态点击
  const handleOrderStatusClick = (status: string, label: string) => {
    Taro.vibrateShort();
    trackEvent("点击订单状态", {
      pagePath: "/pages/my/index",
      elementId: `order_status_${status}`,
      eventProperties: {
        status: status,
        label: label
      }
    });
    // 跳转到订单页面，tab=purchase（整瓶购买订单）
    Taro.navigateTo({
      url: `/packageA/my-orders/index?tab=purchase&status=${status}`
    });
  };

  // 处理现场体验订单点击
  const handleExperienceOrderClick = () => {
    Taro.vibrateShort();
    trackEvent("点击现场体验订单", {
      pagePath: "/pages/my/index",
      elementId: "experience_order_card"
    });
    props.onOrderTypeClick("experience", "现场体验订单");
  };

  // 处理设置点击
  const handleSettingsClick = () => {
    Taro.vibrateShort();
    trackEvent("点击设置", {
      pagePath: "/pages/my/index",
      elementId: "settings_card"
    });
    Taro.navigateTo({
      url: "/pages/my/settings"
    });
  };

  const handleHistoryClick = (productInfo?: PerfumeHistoryRecord) => {
    Taro.vibrateShort();
    // path: "/packageA/free-trial/index?index=" + currentIndex,

    if (productInfo?.type === '1') {
      Taro.navigateTo({
        url: `/packageB/product/index?id=${productInfo?.resultId}`,
      });
    } else {
      Taro.navigateTo({
        url: `/packageA/free-trial/index?productId=${productInfo?.productId}`,
      });
    }
  };

  const statusCountMap: Record<OrderStatusKey, number> = {
    pending_payment: orderStatusCount.pendingPayment,
    pending_shipment: orderStatusCount.pendingShipment,
    pending_receive: orderStatusCount.pendingReceive,
    completed: orderStatusCount.completed
  }

  return (
    <>
      <View
        className="flex flex-row items-center justify-between w-full py-2 active:opacity-80 transition-opacity"
        onClick={handleHistoryAllClick}
      >
        <View className="flex items-center gap-2">
          <Text className="text-text-primary font-bold text-lg">我的历史</Text>
        </View>
        <View className="flex items-center">
          <Text className="text-sm text-text-secondary">全部</Text>
          <Image src={checkRight} className="w-6 h-6" mode="scaleToFill" />
        </View>
      </View>

      <ScrollView
        scrollX
        className="w-full"
        style={{ whiteSpace: 'nowrap' }} // 关键：让子元素横向排列
      >

        {perfumeHistory.length > 0 ? perfumeHistory.map((res, index) => (
          <View
            key={index}
            onClick={() => handleHistoryClick(res)}
            className="inline-block  items-center"
          >
            <Image
              src={res.productImage}
              className="h-40 w-40 mb-1"
              mode="aspectFit"
            />
            <View className="text-xs text-center">{res.productName || '海洋'}</View>
          </View>
        )) : <View className="flex justify-center items-center h-16">
          <Text className="text-text-secondary text-sm">暂无历史记录</Text>
        </View>}

      </ScrollView>

      {/* 整瓶购买订单 */}
      <View
        className="p-3 mb-3 mt-3 bg-white border border-solid border-border-tertiary rounded-lg w-full py-2 active:opacity-80 transition-opacity"
      >
        <View
          className="flex mb-3 items-center justify-between"
          onClick={handlePurchaseOrderClick}
        >
          <View className="flex  items-center gap-2">
            <Text className="text-black font-bold text-base">整瓶购买订单</Text>
          </View>
          <View className="flex items-center">
            <Image src={checkRight} className="w-6 h-6" mode="scaleToFill" />
          </View>
        </View>

        <View className="grid grid-cols-4">
          {
            labels.map(
              item => (
                <View
                  key={item.label}
                  className="relative flex items-center flex-col gap-1 active:opacity-80 transition-opacity"
                  onClick={() => handleOrderStatusClick(item.status, item.label)}
                >
                  {
                    statusCountMap[item.status] !== 0 && (
                      <View className="absolute right-4 -top-2 flex items-center justify-center h-5 w-5 text-center rounded-full bg-red-500 text-white text-xs">
                        {statusCountMap[item.status]}
                      </View>
                    )
                  }
                  <Image src={item.icon} className="h-7 mb-1 w-7" />
                  <View className="text-sm">{item.label}</View>
                </View>
              )
            )
          }
        </View>
      </View>

      {/* 现场体验订单 */}
      <View
        className="p-3 bg-white border border-solid border-border-tertiary rounded-lg flex flex-row items-center justify-between w-full py-2 active:opacity-80 transition-opacity"
        onClick={handleExperienceOrderClick}
      >
        <View className="flex  items-center gap-2">
          <Text className="text-black font-bold text-base">现场体验订单</Text>
        </View>
        <View className="flex items-center">
          <Image src={checkRight} className="w-6 h-6" mode="scaleToFill" />
        </View>
      </View>

      {/* 设置 */}
      <View
        className="p-3 mt-3 bg-white border border-solid border-border-tertiary rounded-lg flex flex-row items-center justify-between w-full py-2 active:opacity-80 transition-opacity"
        onClick={handleSettingsClick}
      >
        <View className="flex  items-center gap-2">
          <Text className="text-black font-bold text-base">设置</Text>
        </View>
        <View className="flex items-center">
          <Image src={checkRight} className="w-6 h-6" mode="scaleToFill" />
        </View>
      </View>
    </>
  );
}


