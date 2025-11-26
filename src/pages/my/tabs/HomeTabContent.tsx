import { useEffect, useState } from "react";
import { View, Text, Image, ScrollView } from "@tarojs/components";
import { checkRight } from "@/assets";
import { CONTACT_INFO } from "@/data/config";
import { doneIcon, pendingPaymentIcon, recieveIcon, sendIcon } from "@/assets";
import Taro from "@tarojs/taro";
import { trackEvent } from "@/actions/api";
import { PerfumeHistoryRecord, PerfumeHistoryResponse } from "@/types/index_ll";
import { getPerfumeHistory } from "@/actions/api_ll";

export interface HomeTabContentProps {
  onOrderTypeClick: (
    type: "purchase" | "experience",
    label: string
  ) => void;
}

const labels = [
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


const datas = [
  {
    title: '海洋',
    ImageUrl: "https://odebusiness.oss-cn-beijing.aliyuncs.com/ode_mini_new/2025/11/12/1d39dac2-a13a-4bfa-a8d7-9ac8b166ee3f.png"
  }, {
    title: '海洋',
    ImageUrl: "https://odebusiness.oss-cn-beijing.aliyuncs.com/ode_mini_new/2025/11/12/1d39dac2-a13a-4bfa-a8d7-9ac8b166ee3f.png"
  },
  {
    title: '海洋',
    ImageUrl: "https://odebusiness.oss-cn-beijing.aliyuncs.com/ode_mini_new/2025/11/12/1d39dac2-a13a-4bfa-a8d7-9ac8b166ee3f.png"
  }
]
export function HomeTabContent(props: HomeTabContentProps) {

  const [isNoticeExpanded, setIsNoticeExpanded] = useState(false);
  const [perfumeHistory, setPerfumeHistory] = useState<PerfumeHistoryRecord[]>([]);
  
  useEffect(() => {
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

  // 处理用户须知点击（展开/收起）
  // 默认折叠状态
  
  const handleNoticeClick = () => {
    Taro.vibrateShort();
    const newExpandedState = !isNoticeExpanded;
    setIsNoticeExpanded(newExpandedState);
    trackEvent("点击用户须知", {
      pagePath: "/pages/my/index",
      elementId: "user_notice_card",
      eventProperties: {
        expanded: newExpandedState
      }
    });
  };

  const handleHistoryClick = (productId: number) => {
    Taro.vibrateShort();
    // path: "/packageA/free-trial/index?index=" + currentIndex,

    Taro.navigateTo({
      url: `/packageA/free-trial/index?productId=${productId}`,
    });
  };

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
            onClick={() => handleHistoryClick(res.productId)}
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
                  className="flex  items-center flex-col gap-1 active:opacity-80 transition-opacity"
                  onClick={() => handleOrderStatusClick(item.status, item.label)}
                >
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


      {/* 用户须知 */}
      <View
        className="p-3 mt-3 bg-white border border-solid border-border-tertiary rounded-lg w-full py-2 active:opacity-80 transition-opacity"
      >
        <View 
          className="flex mb-2 items-center justify-between"
          onClick={handleNoticeClick}
        >
          <View className="flex  items-center gap-2">
            <Text className="text-black font-bold text-base">用户须知</Text>
          </View>
          <View 
            className="flex items-center"
            style={{
              transform: isNoticeExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
              transition: 'transform 0.3s ease'
            }}
          >
            <Image 
              src={checkRight} 
              className="w-6 h-6" 
              mode="scaleToFill"
            />
          </View>
        </View>

        {isNoticeExpanded && (
        <ScrollView scrollY className="h-96">
          <View className="text-sm text-text-secondary leading-relaxed space-y-4">
            {/* 购买须知标题 */}
            <Text className="block font-bold text-base mb-2">【购买须知】</Text>

            {/* 一、现场试闻体验服务 */}
            <View className="mb-4">
              <Text className="block font-semibold mb-2">
                一、现场试闻体验服务
              </Text>
              <Text className="block mb-2">
                本服务为现场智能试闻体验，付款成功后您将获得一次试闻机会，试闻时间限制为3分钟，期间最多可试闻5次，超过3分钟或试闻次数达到5次后系统将自动结束本次服务。
              </Text>
              <Text className="block mb-2">
                本服务为即时体验类消费，付款成功即视为服务开始交付，因此一经付款概不退款。如需继续体验或超时/超次后仍需试闻，需重新扫码付款购买新的试闻服务。
              </Text>
              <Text className="block mb-2">
                试闻时请按照机器屏幕提示操作，可将试香纸放置于出香口处，点击喷香按钮进行体验，建议您在付款前确认已做好试闻准备，合理规划试闻次数和时间以获得最佳体验效果。
              </Text>
              <Text className="block">
                如遇机器故障导致无法正常出香或其他技术问题影响您的正常使用，请立即联系现场工作人员或拨打客服电话
                <Text className="font-semibold">{CONTACT_INFO.PHONE}</Text>
                处理，我们将在核实情况后为您重新提供服务或退款。
              </Text>
            </View>

            {/* 二、定制香水产品 */}
            <View className="mb-4">
              <Text className="block font-semibold mb-2">二、定制香水产品</Text>
              <Text className="block mb-2">
                本商品为基于用户气味档案的个人定制香水产品，每瓶香水均根据您在平台上的对话记录、偏好数据及AI算法生成的专属配方进行调配，具有唯一性。
              </Text>
              <Text className="block mb-2">
                下单后将在1-2个工作日内开始调配，调配及质检周期为5-8个工作日，发货后物流配送时效通常为2-3个工作日。
              </Text>
              <Text className="block mb-2">
                由于定制香水为个性化商品，一经调配完成即无法二次销售，因此除产品质量问题外，不支持七天无理由退货。如收到的商品存在瓶身破损、漏液、香水变质、异味或与订单规格不符等质量问题，请在签收后48小时内联系客服申请售后，我们将在确认问题后为您重新调配或全额退款。
              </Text>
              <Text className="block mb-2">
                因个人主观感受（如不喜欢味道、和想象中不一样等）不属于质量问题，不支持退换货。
              </Text>
              <Text className="block mb-2">
                收到香水后，建议在阴凉干燥处静置24小时后再使用，香水应存放于避光、阴凉、干燥的环境中，避免阳光直射和高温，建议存放温度为15-25℃，开封后开封后请在6-12个月内使用完毕。
              </Text>
              <Text className="block mb-2">
                首次使用建议先在手腕内侧少量试喷，观察是否有过敏反应，如有不适请立即停用。香水为化妆品类产品，请勿口服，避免接触眼睛及伤口，孕妇、哺乳期妇女、过敏体质者使用前请咨询医生，请放置于儿童接触不到的地方。
              </Text>
              <Text className="block mb-2">
                您的气味档案及定制配方属于个人隐私信息，我们承诺严格保密，不会向第三方泄露，配方数据仅用于为您调配香水及优化服务体验。
              </Text>
            </View>

            {/* 联系方式 */}
            <View className="mb-4">
              <Text className="block mb-2">
                如对商品有任何问题，可通过在线客服（工作日9:00-18:00）、客服邮箱
                <Text className="font-semibold">{CONTACT_INFO.EMAIL}</Text>
                或客服电话
                <Text className="font-semibold">{CONTACT_INFO.PHONE}</Text>
                联系我们，我们承诺在收到您的咨询后24小时内回复。
              </Text>
              <Text className="block mb-2">
                下单即视为您已阅读并同意本购买须知的全部内容。
              </Text>
              <Text className="block">
                本须知最终解释权归"ode偶的"品牌所有。
              </Text>
            </View>
          </View>
        </ScrollView>
        )}
      </View>
    </>
  );
}


