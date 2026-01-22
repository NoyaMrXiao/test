import { View, Text, Image, ScrollView } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { AppContainer } from "@/components/layout";
import { getPerfumeHistory } from "@/business/actions/api_ll";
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
      className="flex flex-col items-center justify-center rounded-2xl  overflow-hidden active:opacity-90 transition-opacity"
      onClick={onClick}
    >
      <Image
        src={item.cover}
        mode="heightFix"
        lazyLoad
        className="h-40"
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

  const handleCardClick = (productInfo: PerfumeHistoryRecord) => {
    Taro.vibrateShort();
    if (productInfo.type === '1') {
      Taro.navigateTo({
        url: `/packageB/product/index?id=${productInfo.resultId}`,
      });
    } else {
      Taro.navigateTo({
        url: `/packageA/free-trial/index?productId=${productInfo.productId}`,
      });
    }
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
                id: item.productId?.toString() || '',
                title: item.productName,
                cover: item.productImage,
              }}
              onClick={() => handleCardClick(item)}
            />
          )) : <View className="flex justify-center items-center h-full">
            <Text className="text-text-secondary">暂无历史记录</Text>
          </View>}
        </View>
      </ScrollView>
    </AppContainer>
  );
}


