import { useState } from "react";
import { View, Text, Image } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { trackEvent } from "@/actions/api";
import { edit } from "@/assets";
import { useUserInfo } from "@/usehooks/useUser";
import { CustomTabBar } from "@/components/layout";
import { HomeTabContent } from "./tabs/HomeTabContent";
import { OrderTabContent } from "./tabs/OrderTabContent";
import { HistoryTabContent } from "./tabs/HistoryTabContent";
import { Badge } from "@/components/ui";

export default function My() {
  const { user } = useUserInfo();

  // 获取用户信息，如果不存在则使用默认值
  const displayName = user?.nickName || "未设置昵称";
  const displaySignature = user?.personalSignature || "未设置签名";
  const displayAvatar = user?.avatar || "";

  const handleEditProfile = () => {
    Taro.vibrateShort();
    trackEvent("点击编辑个人信息");
    Taro.navigateTo({
      url: "/pages/my/edit",
    });
  };

  const handleOrderTypeClick = (
    type: "purchase" | "experience",
    label: string
  ) => {
    Taro.vibrateShort();
    trackEvent("点击订单类型", {
      eventProperties: { type: label },
    });
    Taro.navigateTo({
      url: `/packageA/my-orders/index?tab=${type}`,
    });
  };

  const tabs = [
    {
      label: "主页",
      url: "/pages/my/index",
    }
  ] as const;

  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]["label"]>(
    "主页"
  );

  return (
    <>
      {/* 顶部用户信息区域 */}
      <View
        style={{
          background: "linear-gradient(180deg, #FFEEF5 0%, #FFF 91.75%)",
        }}
        className="relative flex flex-col justify-end z-10 h-56 bg-bg-primary px-6 pt-16 pb-8"
      >
        {/* 用户头像和信息 */}
        <View className="flex pb-4 flex-row items-center">
          <Image
            src={displayAvatar}
            className="w-16 h-16 rounded-full border-2 border-solid border-white/30"
            mode="aspectFill"
          />
          <View className="ml-4 flex-1">
            <Text className="text-text-primary text-xl block mb-1">
              {displayName}
            </Text>
            <View className="flex flex-row items-center gap-2">
              <Text className="text-text-primary text-base">
                {displaySignature}
              </Text>
              <View onClick={handleEditProfile}>
                <Image src={edit} className="w-4 h-4" mode="scaleToFill" />
              </View>
            </View>
          </View>
        </View>
        {/* <Badge>
          香氛达人
        </Badge> */}
      </View>
      {/* Tabs 区域 */}
      <View className="-mt-6">
        <View className="relative px-4 z-50 bg-white rounded-t-2xl py-4">
          <View className="flex flex-col items-start">
            <View className="flex mb-4 flex-row items-center gap-8 w-full">
              {tabs.map((tab) => (
                <Text
                  key={tab.label}
                  className={`text-base pb-1 block ${
                    activeTab === tab.label
                      ? "font-semibold text-text-primary border-b-2 border-solid border-text-primary"
                      : "text-text-secondary"
                  }`}
                  onClick={() => setActiveTab(tab.label)}
                >
                  {tab.label}
                </Text>
              ))}
            </View>

            {activeTab === "主页" && (
              <HomeTabContent onOrderTypeClick={handleOrderTypeClick} />
            )}

            {/* {activeTab === "订单" && <OrderTabContent />}

            {activeTab === "历史" && <HistoryTabContent />} */}
          </View>
        </View>
      </View>
      <CustomTabBar />
    </>
  );
}
