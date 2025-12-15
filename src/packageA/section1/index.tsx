import { useEffect, useRef, useState } from "react";
import { View, Text, Image, Swiper, SwiperItem } from "@tarojs/components";
import { SectionContainer } from "@/components";
import { Input } from "@/components";
import Taro from "@tarojs/taro";

function CardItem({ img }: { img: string }) {
  return (
    <View className="w-full flex-col items-center justify-center">
      <View className="relative">
        <Image
          src={img}
          mode="widthFix"
          className="w-full scale-110 rounded-3xl"
        />
      </View>
    </View>
  );
}

export default function Section1() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputFocused, setInputFocused] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<string>("");
  const transitionTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (transitionTimer.current) {
        clearTimeout(transitionTimer.current);
      }
    };
  }, []);

  const goToSection2 = (prompt: string) => {
    if (isTransitioning) return;
    setPendingPrompt(prompt);
    setIsTransitioning(true);
    transitionTimer.current = setTimeout(() => {
      Taro.navigateTo({
        url: '/packageA/section2/index?prompt=' + encodeURIComponent(prompt)
      });
      setIsTransitioning(false);
    }, 3000);
  };

  const card_prompts = [
    {
      prompt: "我想给 TA 做一个闻到会开心的气味",
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/card/Group%20749.svg'
    },
    {
      prompt: "有好闻、适合冬天的气味吗？",
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/card/Group%20750.svg'
    },
    {
      prompt: "我现在超开心！给我一个匹配的香",
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/card/Group%20751.svg'
    },
    {
      prompt: "有那种“闻到就像下雪”的味道吗？",
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/card/Group%20752.svg'
    },
    {
      prompt: "我不知道我要什么，帮我调一个？",
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/card/Group%20753.svg'
    },
  ];
  const transitioningView = (
    <View className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#f9f6f1] via-white to-[#f3f2ee] px-10 text-center space-y-4">
      <Text className="text-base text-gray-900">
        好，我会把这种冷空气感放进你的节日气味。
      </Text>
      <Text className="text-sm text-gray-600">
        小偶正在根据你的感觉调整香气…
      </Text>
    </View>
  )

  const contentView = (
    <>
      {/* 标题 */}
      <View className="text-center text-black my-8 px-6">
        <Text className="block text-2xl font-semibold leading-8">
          “说一句感觉，
          <Text className="block">我替你调香。”</Text>
        </Text>
        <Text className="mt-3 text-xs text-[#7B7B7B]">
          告诉我一点现在的你，我来写下你的节日香气。
        </Text>
      </View>

      {/* 卡片滑动区域 */}
      <View className="mx-auto w-full px-6">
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
          {card_prompts.map((cardPrompt, index) => (
            <SwiperItem key={index}>
              <View
                onClick={() => {
                  goToSection2(cardPrompt.prompt)
                }}
                className="w-full h-full"
                style={{
                  transform: `scale(${currentIndex === index ? 1 : 0.94})`,
                  transition: "transform 300ms ease",
                }}
              >
                <CardItem
                  img={cardPrompt.img}
                />
              </View>
            </SwiperItem>
          ))}
        </Swiper>
        {/* 指示器 */}
        <View className="mt-6 flex justify-center gap-2">
          {card_prompts.map((_, index) => (
            <View
              key={index}
              className={`h-2 w-2 rounded-full transition-all ${currentIndex === index ? "bg-gray-800 w-6" : "bg-gray-300/60 w-2"}`}
            />
          ))}
        </View>
      </View>
      <View className="max-w-80 flex items-center gap-3 mx-auto mt-8 px-6">
        <Input
          className="text-center w-full mx-auto bg-white shadow-sm"
          placeholder="写一句你现在的感受…"
          value={inputValue}
          onInput={(e) => setInputValue(e.detail.value)}
          onFocus={() => setInputFocused(true)}
          onBlur={() => setInputFocused(false)}
        />
        <View className="shrink-0">
          {inputValue !== '' && (
            <View
              onClick={() => goToSection2(inputValue)}
              className="w-12 h-12 text-xl rounded-full bg-black text-white flex items-center justify-center shadow-md active:scale-95 transition-all">
              ➜
            </View>
          )}
        </View>
      </View>
    </>
  )

  return (
    <SectionContainer tag={1} className="bg-gradient-to-b from-[#f9f6f1] via-white to-[#f3f2ee]">
      {isTransitioning ? transitioningView : contentView}
    </SectionContainer>
  );
}
