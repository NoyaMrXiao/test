import { View, Text, Image } from "@tarojs/components";
import { useState } from "react";
import Taro from "@tarojs/taro";
import { AppContainer } from "@/components/layout";
import { checkRight } from "@/assets";
import { trackEvent } from "@/business/actions/api";
import { CONTACT_INFO } from "@/data/config";
import { Button } from "@/components/ui";
import { OfficialAccount } from "@tarojs/components";

interface SettingItem {
  id: string;
  title: string;
  path?: string;
  onClick?: () => void;
}

export default function Settings() {
  const [showOfficialAccount, setShowOfficialAccount] = useState(false);
  // 处理我的资料点击
  const handleProfileClick = () => {
    Taro.vibrateShort();
    trackEvent("点击我的资料", {
      pagePath: "/pages/my/settings",
      elementId: "settings_profile"
    });
    Taro.navigateTo({
      url: "/pages/my/edit"
    });
  };

  // 处理关于点击
  const handleAboutClick = () => {
    Taro.vibrateShort();
    trackEvent("点击关于", {
      pagePath: "/pages/my/settings",
      elementId: "settings_about"
    });
    // 显示公众号组件
    setShowOfficialAccount(true);
  };

  // 处理用户须知点击
  const handleNoticeClick = () => {
    Taro.vibrateShort();
    trackEvent("点击用户须知", {
      pagePath: "/pages/my/settings",
      elementId: "settings_notice"
    });
    // 跳转到用户须知页面
    Taro.navigateTo({
      url: "/pages/my/notice"
    });
  };

  // 处理隐私政策点击
  const handlePrivacyClick = () => {
    Taro.vibrateShort();
    trackEvent("点击隐私政策", {
      pagePath: "/pages/my/settings",
      elementId: "settings_privacy"
    });
    Taro.navigateTo({
      url: "/packageB/others/privacy-policy"
    });
  };

  // 处理用户协议点击
  const handleAgreementClick = () => {
    Taro.vibrateShort();
    trackEvent("点击用户协议", {
      pagePath: "/pages/my/settings",
      elementId: "settings_agreement"
    });
    Taro.navigateTo({
      url: "/packageB/others/user-agreement"
    });
  };

  // 处理联系客服点击
  const handleContactClick = () => {
    Taro.vibrateShort();
    trackEvent("点击联系客服", {
      pagePath: "/pages/my/settings",
      elementId: "settings_contact"
    });
    Taro.showModal({
      title: "联系客服",
      content: `客服电话：${CONTACT_INFO.PHONE}\n客服邮箱：${CONTACT_INFO.EMAIL}\n\n工作时间：工作日 9:00-18:00`,
      showCancel: true,
      cancelText: "取消",
      confirmText: "拨打",
      success: (res) => {
        if (res.confirm) {
          Taro.makePhoneCall({
            phoneNumber: CONTACT_INFO.PHONE,
            fail: (err) => {
              console.error("拨打电话失败:", err);
              Taro.showToast({
                title: "拨打电话失败",
                icon: "none"
              });
            }
          });
        }
      }
    });
  };

  // 处理退出登录点击
  const handleLogoutClick = () => {
    Taro.vibrateShort();
    trackEvent("点击退出登录", {
      pagePath: "/pages/my/settings",
      elementId: "settings_logout"
    });
    Taro.showModal({
      title: "退出登录",
      content: "确定要退出登录吗？",
      showCancel: true,
      cancelText: "取消",
      confirmText: "退出",
      confirmColor: "#FF3B30",
      success: (res) => {
        if (res.confirm) {
          // 清除本地存储的登录信息
          Taro.removeStorageSync("token");
          Taro.removeStorageSync("userInfo");
          
          // 清除其他相关缓存
          Taro.removeStorageSync("qrCodeId");
          
          trackEvent("退出登录成功", {
            pagePath: "/pages/my/settings",
            elementId: "settings_logout_success"
          });

          Taro.showToast({
            title: "已退出登录",
            icon: "success",
            duration: 1500
          });

          // 延迟跳转到首页
          setTimeout(() => {
            Taro.reLaunch({
              url: "/pages/index/index"
            });
          }, 1500);
        }
      }
    });
  };

  const settingItems: SettingItem[] = [
    {
      id: "profile",
      title: "我的资料",
      onClick: handleProfileClick
    },
    {
      id: "about",
      title: "关于",
      onClick: handleAboutClick
    },
    {
      id: "notice",
      title: "用户须知",
      onClick: handleNoticeClick
    },
    {
      id: "privacy",
      title: "隐私政策",
      onClick: handlePrivacyClick
    },
    {
      id: "agreement",
      title: "用户协议",
      onClick: handleAgreementClick
    },
    {
      id: "contact",
      title: "联系客服",
      onClick: handleContactClick
    }
  ];

  return (
    <AppContainer
      showNavigation={true}
      navigationConfig={{
        title: "设置",
        showBack: true,
      }}
      className="h-screen bg-bg-primary px-4"
    >
      {/* 品牌名称区域 */}
      <View className="flex flex-col items-center justify-center py-12">
        <Text className="text-6xl font-bold text-text-primary mb-2">偶的</Text>
        <Text className="text-xl text-text-secondary" style={{ fontFamily: "serif" }}>
          Ode
        </Text>
      </View>

      {/* 设置列表 */}
      <View className="mt-4">
        {settingItems.map((item, index) => (
          <View key={item.id}>
            <View
              className="flex flex-row items-center justify-between px-4 py-2 active:opacity-80 transition-opacity"
              onClick={item.onClick}
            >
              <Text className="text-base text-text-primary">{item.title}</Text>
              <Image src={checkRight} className="w-6 h-6" mode="scaleToFill" />
            </View>
            {index < settingItems.length - 1 && (
              <View className="h-px bg-border-tertiary mx-4 mb-2" />
            )}
          </View>
        ))}
      </View>

      {/* 退出登录按钮 */}
      <View className="mt-8 px-4">
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          onClick={handleLogoutClick}
        >
          退出登录
        </Button>
      </View>

      {/* 底部占位空间 */}
      <View className="h-20" />

      {/* 公众号组件 - 当点击关于时显示 */}
      {showOfficialAccount && (
        <View className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <View className="relative bg-white rounded-lg mx-4 p-6 max-w-sm w-full">
            <View className="flex flex-col items-center mb-4">
              <Text className="text-lg font-bold text-text-primary mb-2">关于</Text>
              <Text className="text-sm text-text-secondary text-center mb-4">
                ODE - AI个性化香水定制
              </Text>
              <Text className="text-xs text-text-secondary text-center mb-4">
                版本：1.0.0
              </Text>
              <Text className="text-sm text-text-secondary text-center mb-4">
                关注公众号获取更多资讯
              </Text>
            </View>
            
            {/* 公众号组件 */}
            <View className="w-full mb-4">
                <OfficialAccount>
                  点击关注
                </OfficialAccount>
            </View>
            {/* gh_cd84a693212e */}

            {/* 关闭按钮 */}
            <Button
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => {
                setShowOfficialAccount(false);
                trackEvent("关闭关于弹窗", {
                  pagePath: "/pages/my/settings",
                  elementId: "close_about_modal"
                });
              }}
            >
              我知道了
            </Button>
          </View>
        </View>
      )}
    </AppContainer>
  );
}

