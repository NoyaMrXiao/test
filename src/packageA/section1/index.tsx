import { useEffect, useRef, useState } from "react";
import { View, Text, Image, Swiper, SwiperItem } from "@tarojs/components";
import { SectionContainer } from "@/components";
import { Input } from "@/components";
import Taro from "@tarojs/taro";
import { trackEvent } from "@/business/actions/api";
import { getStepOne } from "@/business/actions/api_ll2";
import { arrowRightWhite } from '@/assets'
import { changeLightEffect } from "@/business/actions/api_ll";

function CardItem({ img }: { img: string }) {
  return (
    <View className="w-full h-full flex items-center justify-center">
      <View
        className="relative w-full max-w-96"
        style={{ aspectRatio: "3 / 4" }}
      >
        <Image
          src={img}
          mode="aspectFill"
          className="w-full h-full rounded-3xl"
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
  const [stepOneMessage, setStepOneMessage] = useState("正在生成你的香气…");
  const [nextPrompt, setNextPrompt] = useState<string>("");
  const transitionTimer = useRef<NodeJS.Timeout | null>(null);

  const updateLocalSteps = (data: Record<string, any>) => {
    const existing = Taro.getStorageSync('stepsRecord') || {};
    Taro.setStorageSync('stepsRecord', { ...existing, ...data });
  };

  useEffect(() => {
    trackEvent("进入section1");
    return () => {
      if (transitionTimer.current) {
        clearTimeout(transitionTimer.current);
      }
    };
  }, []);

  const goToSection2 = async (prompt: string) => {
    if (isTransitioning) return;
    changeLightEffect(2);
    setPendingPrompt(prompt);
    setNextPrompt(prompt);
    updateLocalSteps({ step1Input: prompt });
    let targetPrompt = prompt;
    trackEvent("section1_进入过渡", { eventProperties: { prompt } });
    setIsTransitioning(true);

    try {
      const res = await getStepOne({ input: prompt });
      if (res?.responseOne) {
        setStepOneMessage(res.responseOne);
      }
      if (res?.responseTwo) {
        targetPrompt = res.responseTwo;
        setNextPrompt(res.responseTwo);
      }
      updateLocalSteps({
        step1Input: prompt,
        step1ResponseOne: res?.responseOne,
        step1ResponseTwo: res?.responseTwo,
      });
    } catch (error) {
      console.error('getStepOne error:', error);
      Taro.showToast({ title: '网络异常，请稍后再试', icon: 'none' });
    } finally {
      transitionTimer.current = setTimeout(() => {
        changeLightEffect(3);
        Taro.navigateTo({
          url: '/packageA/section2/index?prompt=' + encodeURIComponent(targetPrompt)
        });
      }, 1000);
    }
  };

  const card_prompts = [
    {
      prompt: "我想给 TA 做一个闻到会开心的气味",
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/card-png/Group%20749.webp'
    },
    {
      prompt: "有好闻、适合冬天的气味吗？",
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/card-png/Group%20750.webp'
    },
    {
      prompt: "我现在超开心！给我一个匹配的香",
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/card-png/Group%20751.webp'
    },
    {
      prompt: "有那种“闻到就像下雪”的味道吗？",
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/card-png/Group%20752.webp'
    },
    {
      prompt: "我不知道我要什么，帮我调一个？",
      img: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/card-png/Group%20753.webp'
    },
  ];

  const transitioningView = (
    <View className="min-h-screen flex flex-col pt-40 px-10 text-center space-y-4">
      <Text className="text-2xl  text-black font-semibold">
        "{stepOneMessage}"
      </Text>
      <Text className="text-sm text-gray-600">
        小偶正在根据你的感觉调整香气…
      </Text>
    </View>
  )

  const contentView = (
    <>
      {/* 标题 */}
      <View className="text-center flex flex-col gap-3 text-black my-8 px-6">
        <Text className="block text-2xl font-semibold leading-8">
          “说一句感觉，
          <Text className="block">我替你调香。”</Text>
        </Text>
        <Text className="text-xs text-[#7B7B7B]">
          告诉我一点现在的你，我来写下你的节日香气。
        </Text>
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
          {card_prompts.map((cardPrompt, index) => (
            <SwiperItem key={index}>
              <View
                onClick={() => {
                  goToSection2(cardPrompt.prompt)
                }}
                className="w-full h-full"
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
          className="text-center w-full mx-auto shadow-sm"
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
              <Image
                src={arrowRightWhite}
                className="w-6 h-6"
              />
            </View>
          )}
        </View>
      </View>
    </>
  )

  return (
    <SectionContainer subtitle="选择你的气味动机:" tag={1} >
      {isTransitioning ? transitioningView : contentView}
    </SectionContainer>
  );
}
