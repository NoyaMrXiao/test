import { useMemo, useState } from "react";
import { ScrollView, View, Text, Image } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { CONTACT_INFO } from "@/data/config";
import {
  defaultOrders,
  tabOptions,
  type Order,
  type TabOption,
} from "@/data/orderData";
import { trackEvent } from "@/business/actions/api";

interface OrderSummary {
  total: number;
  experience: number;
  purchase: number;
  completed: number;
  cancelled: number;
}

const STATUS_STYLES: Record<
  Order["status"],
  { text: string; background: string; color: string }
> = {
  completed: {
    text: "已完成",
    background: "bg-success/10",
    color: "text-success",
  },
  shipped: {
    text: "已发货",
    background: "bg-info/10",
    color: "text-info",
  },
  pending: {
    text: "处理中",
    background: "bg-warning/10",
    color: "text-warning",
  },
  cancelled: {
    text: "已取消",
    background: "bg-error/10",
    color: "text-error",
  },
};

function formatCurrency(value: number) {
  return `¥${value.toFixed(2)}`;
}

function matchFilter(order: Order, filter: TabOption["key"]) {
  if (filter === "all") {
    return true;
  }
  if (filter === "completed") {
    return order.status === "completed";
  }
  if (filter === "cancelled") {
    return order.status === "cancelled";
  }
  return order.type === filter;
}

function buildSummary(orders: Order[]): OrderSummary {
  return orders.reduce(
    (acc, order) => {
      if (order.type === "experience") {
        acc.experience += 1;
      }
      if (order.type === "purchase") {
        acc.purchase += 1;
      }
      if (order.status === "completed") {
        acc.completed += 1;
      }
      if (order.status === "cancelled") {
        acc.cancelled += 1;
      }
      acc.total += 1;
      return acc;
    },
    {
      total: 0,
      experience: 0,
      purchase: 0,
      completed: 0,
      cancelled: 0,
    } as OrderSummary
  );
}

export function OrderTabContent() {
  const [activeFilter, setActiveFilter] =
    useState<TabOption["key"]>("all");
  const [orders] = useState<Order[]>(defaultOrders);

  const summary = useMemo(() => buildSummary(orders), [orders]);

  const filteredOrders = useMemo(
    () => orders.filter((order) => matchFilter(order, activeFilter)),
    [activeFilter, orders]
  );

  const handleViewDetail = (orderId: number) => {
    Taro.vibrateShort();
    trackEvent("查看订单详情", {
      eventProperties: { orderId },
    });
    Taro.navigateTo({
      url: `/packageB/order-detail/index?id=${orderId}`,
    });
  };

  const handleContact = () => {
    Taro.vibrateShort();
    trackEvent("联系人工客服");
    if (!CONTACT_INFO.PHONE) {
      Taro.showToast({
        title: "客服暂不可用",
        icon: "none",
      });
      return;
    }
    Taro.makePhoneCall({
      phoneNumber: CONTACT_INFO.PHONE,
    });
  };

  return (
    <View className="w-full py-4">
      <View className="bg-white rounded-3xl px-4 py-5 shadow-down-neutral border border-solid border-border-primary">
        <Text className="text-base text-text-primary font-semibold block">
          订单概览
        </Text>
        <View className="grid grid-cols-2 gap-3 mt-4">
          <View className="bg-bg-tertiary rounded-2xl px-3 py-3">
            <Text className="text-xs text-text-secondary block">
              总订单
            </Text>
            <Text className="text-2xl font-semibold text-text-primary mt-1">
              {summary.total}
            </Text>
            <Text className="text-xs text-text-tertiary block mt-1">
              {summary.completed} 个已完成
            </Text>
          </View>
          <View className="bg-bg-tertiary rounded-2xl px-3 py-3">
            <Text className="text-xs text-text-secondary block">
              香水购买
            </Text>
            <Text className="text-2xl font-semibold text-text-primary mt-1">
              {summary.purchase}
            </Text>
            <Text className="text-xs text-text-tertiary block mt-1">
              {summary.cancelled} 个已取消
            </Text>
          </View>
          <View className="bg-bg-tertiary rounded-2xl px-3 py-3">
            <Text className="text-xs text-text-secondary block">
              喷香体验
            </Text>
            <Text className="text-2xl font-semibold text-text-primary mt-1">
              {summary.experience}
            </Text>
            <Text className="text-xs text-text-tertiary block mt-1">
              今日 0 次
            </Text>
          </View>
          <View className="bg-bg-tertiary rounded-2xl px-3 py-3">
            <Text className="text-xs text-text-secondary block">
              进行中
            </Text>
            <Text className="text-2xl font-semibold text-text-primary mt-1">
              {summary.total - summary.completed - summary.cancelled}
            </Text>
            <Text className="text-xs text-text-tertiary block mt-1">
              含体验与购买
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        scrollX
        showScrollbar={false}
        className="mt-4 w-full whitespace-nowrap"
      >
        <View className="flex gap-2 min-w-full pr-4">
          {tabOptions.map((tab) => {
            const isActive = tab.key === activeFilter;
            return (
              <View
                key={tab.key}
                className={`px-4 py-2 rounded-full border border-solid ${
                  isActive
                    ? "bg-gradient-primary text-white border-transparent"
                    : "border-border-primary text-text-secondary"
                }`}
                onClick={() => setActiveFilter(tab.key)}
              >
                <Text className="text-sm">{tab.label}</Text>
              </View>
            );
          })}
        </View>
      </ScrollView>

      <View className="mt-4 space-y-4">
        {filteredOrders.length === 0 && (
          <View className="bg-white rounded-3xl px-6 py-10 border border-solid border-border-primary text-center">
            <Text className="text-base text-text-primary block font-semibold">
              暂无该状态的订单
            </Text>
            <Text className="text-sm text-text-secondary block mt-2">
              可以前往首页体验或购买，新的订单会出现在这里
            </Text>
          </View>
        )}
        {filteredOrders.map((order) => {
          const statusStyle = STATUS_STYLES[order.status];
          return (
            <View
              key={order.id}
              className="bg-white rounded-3xl px-4 py-4 border border-solid border-border-primary shadow-down-neutral"
            >
              <View className="flex items-center justify-between">
                <Text className="text-xs text-text-tertiary">
                  订单号：{order.orderNumber}
                </Text>
                <View
                  className={`px-2 py-1 rounded-full ${statusStyle.background}`}
                >
                  <Text className={`text-xs ${statusStyle.color}`}>
                    {statusStyle.text}
                  </Text>
                </View>
              </View>

              <View className="flex gap-3 mt-4">
                <Image
                  src={order.imageUrl}
                  mode="aspectFill"
                  className="w-20 h-20 rounded-2xl object-cover bg-bg-secondary"
                />
                <View className="flex-1">
                  <View className="flex items-center gap-2 mb-1">
                    <Text className="text-base text-text-primary font-semibold block">
                      {order.perfumeName}
                    </Text>
                    <Text className="text-xs px-2 py-0.5 rounded-full border border-solid border-border-secondary text-text-secondary">
                      {order.typeText}
                    </Text>
                  </View>
                  <Text className="text-xs text-text-tertiary block">
                    {order.createTime}
                  </Text>
                  <Text className="text-lg text-text-primary font-semibold mt-3 block">
                    {formatCurrency(order.price)}
                  </Text>
                </View>
              </View>

              <View className="mt-4 flex items-center justify-between">
                <View className="flex items-center gap-2">
                  <View
                    className="px-4 py-2 rounded-full border border-solid border-border-primary text-xs text-text-secondary active:opacity-80 transition-opacity"
                    onClick={handleContact}
                  >
                    联系客服
                  </View>
                  <View
                    className="px-4 py-2 rounded-full border border-solid border-text-primary text-xs text-text-primary active:opacity-80 transition-opacity"
                    onClick={() => handleViewDetail(order.id)}
                  >
                    查看详情
                  </View>
                </View>
                <Text className="text-xs text-text-tertiary">
                  金额含配送及税费
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}


