import { View, Text, Image, ScrollView } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { AppContainer } from "@/components/layout";
import { trackEvent } from "@/actions/api";

interface HistoryItem {
  id: string;
  title: string;
  cover: string;
}

const HISTORY_ITEMS: HistoryItem[] = [
  {
    id: "HT20241124001",
    title: "秋日雨后",
    cover:
      "https://odebusiness.oss-cn-beijing.aliyuncs.com/ode_mini_new/2025/11/12/1d39dac2-a13a-4bfa-a8d7-9ac8b166ee3f.png",
  },
  {
    id: "HT20241112009",
    title: "无垠海岸",
    cover:
      "https://odebusiness.oss-cn-beijing.aliyuncs.com/ode_mini_new/2024/10/10/4afef824-44ba-4d6f-bfe1-90da69157442.png",
  },
  {
    id: "HT20241028002",
    title: "午夜花园",
    cover:
      "https://odebusiness.oss-cn-beijing.aliyuncs.com/ode_mini_new/2024/10/10/6c9cf506-f4b7-4c81-8e3f-4f3a4938c42b.png",
  },
  {
    id: "HT20241005006",
    title: "雪夜松林",
    cover:
      "https://odebusiness.oss-cn-beijing.aliyuncs.com/ode_mini_new/2024/10/10/a74a938a-aa9a-4b71-bfae-2ec8a3c6a3ad.png",
  },
];

function HistoryCard(props: { item: HistoryItem; onClick: () => void }) {
  const { item, onClick } = props;

  return (
    <View
      className="flex flex-col rounded-2xl  overflow-hidden active:opacity-90 transition-opacity"
      onClick={onClick}
    >
      <Image
        src={item.cover}
        mode="aspectFill"
        lazyLoad
        className="w-full h-40"
      />
      <View className="p-3 text-center">
        <Text className="block text-base font-semibold text-text-primary">
          {item.title}
        </Text>
      </View>
    </View>
  );
}

export default function MyHistory() {
  const handleCardClick = (item: HistoryItem) => {
    Taro.vibrateShort();
    trackEvent("点击历史香水卡片", {
      pagePath: "/pages/my/history",
      elementId: "history_card",
      eventProperties: {
        historyId: item.id,
        title: item.title,
      },
    });
    Taro.showToast({
      title: "敬请期待更多详情",
      icon: "none",
      duration: 1200,
    });
  };

  return (
    <AppContainer
      showNavigation
      navigationConfig={{
        title: "我的历史",
        showBack: true,
      }}
      className="bg-bg-primary min-h-screen px-4 py-4"
    >
      <ScrollView scrollY className="h-full pb-6" enableFlex>
        <View className="grid grid-cols-2 gap-4 mt-4 pb-10">
          {HISTORY_ITEMS.map((item) => (
            <HistoryCard
              key={item.id}
              item={item}
              onClick={() => handleCardClick(item)}
            />
          ))}
        </View>
      </ScrollView>
    </AppContainer>
  );
}


