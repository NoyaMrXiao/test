import { useState } from "react";
import { View, Text, Image, ScrollView, Input } from "@tarojs/components";
import Taro, { useDidShow } from "@tarojs/taro";
import { trackEvent } from "@/actions/api";
import { useUserInfo } from "@/usehooks/useUser";
import { CustomTabBar } from "@/components/layout";
import { HomeTabContent } from "./tabs/HomeTabContent";
import { Badge } from "@/components/ui";
import { useNavBarInfo } from "@/hooks/useSystemInfo";
import { Button } from "@/components/ui/Button";

export default function My() {
  const { user, refreshUser } = useUserInfo();
  const [userInfo, setUserInfo] = useState<string>("");
  // 页面显示时刷新用户信息（从编辑页面返回时会触发）
  useDidShow(() => {
    refreshUser();
  });

  // 获取用户信息，如果不存在则使用默认值
  const displayName = user?.nickName || "未设置昵称";
  // 兼容 personalSignature 和 signature 字段
  const displaySignature = user?.personalSignature || user?.signature || "未设置签名";
  const displayAvatar = user?.avatar || "";
  const { statusBarHeight, navBarHeight } = useNavBarInfo();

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

  const [activeTab] = useState<(typeof tabs)[number]["label"]>("主页");

  return (
    <>
      <ScrollView
        scrollY
        style={{ height: "100vh" }}
        className="bg-bg-primary pb-24"
      >
        {/* 顶部用户信息区域 */}
        <View
          style={{
            background: "linear-gradient(180deg, #FFEEF5 0%, #FFF 91.75%)",
            paddingTop: `${statusBarHeight + navBarHeight + 16}px`,
          }}
          className="relative flex justify-between items-center z-10 bg-bg-primary px-6 pb-8"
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
              </View>
            </View>
          </View>
          <Badge
            onClick={handleEditProfile}
            size="sm" variant="primary">
            编辑
          </Badge>
        </View>
        {/* Tabs 区域 */}
        <View className="relative translate-y-[-32px] px-4 z-50 bg-bg-secondary rounded-t-4xl py-4">
          <View className="flex flex-col items-start">
            {activeTab === "主页" && (
              <HomeTabContent onOrderTypeClick={handleOrderTypeClick} />
            )}

            {/* {activeTab === "订单" && <OrderTabContent />}

              {activeTab === "历史" && <HistoryTabContent />} */}
          </View>
        </View>
      <Text>{userInfo}</Text>

      </ScrollView>
      <CustomTabBar />
    </>
  );
}
