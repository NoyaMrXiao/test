import { View, Text, Image, ScrollView } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { AppContainer } from "@/components/layout";
import { trackEvent } from "@/actions/api";
import { getPerfumeHistory } from "@/actions/api_ll";
import { useEffect, useState } from "react";
import { PerfumeHistoryRecord } from "@/types/index_ll";

interface HistoryItem {
  id: string;
  title: string;
  cover: string;
}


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
  const [perfumeHistory, setPerfumeHistory] = useState<PerfumeHistoryRecord[]>([]);
  
  useEffect(() => {
    getPerfumeHistory(1, 100, false).then((res) => {
      setPerfumeHistory(res.records || []);
    });
  }, []);

  const handleCardClick = (productId: number) => {
    Taro.vibrateShort();
    Taro.navigateTo({
      url: `/packageA/free-trial/index?productId=${productId}`,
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
          {perfumeHistory.length > 0 ? perfumeHistory.map((item) => (
            <HistoryCard
              key={item.productId}
              item={{
                id: item.productId.toString(),
                title: item.productName,
                cover: item.productImage,
              }}
              onClick={() => handleCardClick(item.productId)}
            />
          )) : <View className="flex justify-center items-center h-full">
            <Text className="text-text-secondary">暂无历史记录</Text>
          </View>}
        </View>
      </ScrollView>
    </AppContainer>
  );
}


