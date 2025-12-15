import { useState } from "react";
import { View, Text, Image, Swiper, SwiperItem } from "@tarojs/components";
import { SectionContainer } from "@/components";

const cardPlaceholders = Array.from({ length: 4 });

const cardbg = "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/card-bg.svg"

function CardItem({ index }: { index: number }) {
  return (
    <View className=" h-full flex-col items-center justify-center gap-3">
      <View
        style={{
        }}
        className="relative">
        <Image
          src={cardbg}
          className="w-72 h-60 rounded-3xl"
        />
      </View>
    </View>
  );
}

export default function Section1() {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <SectionContainer className="">
      {/* 标题 */}
      <View className="text-center text-black my-8">
        <Text className="block text-center text-2xl font-semibold">“说一句感觉，<Text className="block">
          我替你调香。”
        </Text> </Text>
        <Text className="mt-4 text-xs text-[#7B7B7B]">告诉我一点现在的你，我来写下你的节日香气。</Text>
      </View>

      {/* 卡片滑动区域 */}
      <View className="mx-auto w-full">
        <Swiper
          className="w-full"
          style={{ height: "520px" }}
          current={currentIndex}
          onChange={(e) => setCurrentIndex(e.detail.current)}
          previousMargin="40px"
          nextMargin="40px"
        >
          {cardPlaceholders.map((_, index) => (
            <SwiperItem key={index}>
              <View className="flex h-full items-center justify-center">
                <View
                  className="w-full h-full rounded-3xl shadow-xl"
                  style={{
                    aspectRatio: "1 / 1",
                    transform: `scale(${currentIndex === index ? 1 : 0.94})`,
                    transition: "transform 300ms ease",
                  }}
                >
                  <CardItem index={index} />
                </View>
              </View>
            </SwiperItem>
          ))}
        </Swiper>
        {/* 指示器 */}
        <View className="mt-6 flex justify-center gap-2">
          {cardPlaceholders.map((_, index) => (
            <View
              key={index}
              className={`h-2 w-2 rounded-full ${currentIndex === index ? "bg-white" : "bg-white/40"}`}
            />
          ))}
        </View>
      </View>
    </SectionContainer>
  );
}
