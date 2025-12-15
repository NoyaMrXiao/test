import { useState } from "react";
import { View, Text, Image, Swiper, SwiperItem } from "@tarojs/components";
import { SectionContainer } from "@/components";
import { Button, Input } from "@/components";
import Taro from "@tarojs/taro";

const cardPlaceholders = Array.from({ length: 4 });

const cardbg = "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/card-bg.svg"

function CardItem({ index }: { index: number }) {
  return (
    <View className="w-full flex-col items-center justify-center">
      <View
        style={{
        }}
        className="relative">
        <Image
          src={cardbg}
          mode="widthFix"
          className="w-full scale-125 rounded-3xl"
        />
        <View
          style={{}}
          className="max-w-40 absolute top-1/4 left-1/4 text-base font-bold"
        >
          我想给 TA 做一个闻到会开心的气味
        </View>
        <View
          style={{
            transform: "rotate(5deg)",
          }}
          className="w-40 z-20 h-44 absolute right-0 -bottom-1/3 ">
          <Image
            src="https://odefonts.oss-cn-shanghai.aliyuncs.com/static/bg/image%20403.png"
            className="inset-0 w-full h-full rounded-3xl"
          />

          <Button size="sm" className="bg-white absolute bottom-4 right-2 w-20  text-black">
            试一下
          </Button>
        </View>
      </View>
    </View>
  );
}

export default function Section1() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputFocused, setInputFocused] = useState(false);
  const [inputValue, setInputValue] = useState("");

  return (
    <SectionContainer tag={1} className="">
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
          style={{ height: "360px" }}
          current={currentIndex}
          circular
          onChange={(e) => {
            setCurrentIndex(e.detail.current)
            Taro.vibrateShort();
          }}
          previousMargin="60px"
          nextMargin="60px"
        >
          {cardPlaceholders.map((_, index) => (
            <SwiperItem key={index}>
              <View
                className="w-full h-full"
                style={{
                  transform: `scale(${currentIndex === index ? 1 : 0.94})`,
                  transition: "transform 300ms ease",
                }}
              >
                <CardItem index={index} />
              </View>
            </SwiperItem>
          ))}
        </Swiper>
        {/* 指示器 */}
        <View className="mt-6 flex justify-center gap-2">
          {cardPlaceholders.map((_, index) => (
            <View
              key={index}
              className={`h-2 w-2 rounded-full ${currentIndex === index ? "bg-gray-300" : "bg-gray-300/40"}`}
            />
          ))}
        </View>
      </View>
      <View className="max-w-60 flex items-center gap-2 mx-auto mt-8">
        <Input
          className="text-center w-60 mx-auto"
          placeholder="写一句你现在的感受…"
          value={inputValue}
          onInput={(e) => setInputValue(e.detail.value)}
          onFocus={() => setInputFocused(true)}
          onBlur={() => setInputFocused(false)}
        />
        <View>
          {inputValue !== '' && (
            <View 
            onClick={()=>Taro.navigateTo({
              url:'/packageA/section2/index'
            })}
            className="w-12 h-12 text-xl  rounded-full bg-white text-black flex items-center justify-center">
              ➜
            </View>
          )}
        </View>
      </View>
    </SectionContainer>
  );
}
