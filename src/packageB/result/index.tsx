import {
  View, Text, Image, Swiper, SwiperItem, ScrollView, Button as TaroButton,
} from "@tarojs/components";
import Taro from "@tarojs/taro";
import { useEffect, useMemo } from "react";
import { useNavBarInfo } from '@/hooks/useSystemInfo'
import { OnsiteTrialButton } from "../product/components/onsite-trial-button";
import { useScanQrcode } from "@/usehooks";
import { Button } from "@/components";
import { TabContain } from "@/components/layout";
import { trackEvent } from "@/actions/api";

const persona = {
  title: "你的气味人格是",
  name: "Syxma",
  tagline: "青草遥看近却无。",
  tags: ["轻跳意", "暖脉", "微光边", "被光托住", "暗涌感", "缓步心", "亮点处", "柔落点"],
  story: [
    "你的气质，像一束被悄悄提亮的心意，带着将见未见时的紧缩与跃动，却在被承接的那刻慢慢稳下来。",
    "光的象征，让这份期待变得柔和，从清新的明亮一路落入温暖而沉静的底调里。"
  ],
  image: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/bg-card.png"
};

const fragranceCard = {
  name: "竹下忘言对紫茶",
  subtitle: "全胜羽客醉流霞",
  tagline: "竹下忘言对紫茶,\n全胜羽客醉流霞",
  image: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/bg-card.png",
  pyramid: {
    top: ["蜜橘", "香柠檬"],
    middle: ["粉红胡椒", "茉莉"],
    base: ["亚麻", "琥珀"]
  },
  tags: ["澄澈", "留白", "雨后山径", "清晨茶室"],
  story: [
    "竹影疏疏，风从檐下穿过。案上一盏白瓷茶，氤氲的热气携着淡淡柑香，在阳光与尘埃之间慢慢升起。",
    "没有惊艳的甜，也没有轰烈的花，只是一种介于清醒与梦境之间的气味，像尘世中轻轻漂浮的一息。",
    "白茶的气息最先醒来，如清晨的露，带着微微的苦涩。那不是拒人千里的冷，而是一种“只可意会”的距离感，让人愿意靠近，又不敢打扰。",
    "柚子的香气随后来入，轻盈而透亮，如竹影摇曳间的一道光，把清冷化成温柔的流动；银针白毫的柔香与茉莉的幽香相融，仿佛思绪在阳光下渐渐舒展，连呼吸都变得从容。",
    "尾调的岩兰草（亚麻、琥珀）静静托住全局，如尘埃落定后的大地气息。它让人想到“心若止水”的境界：风仍在吹，世事仍纷扰，但你已不再被它裹挟。",
    "这支香像是一场内在的冥想——不为惊人，只为让心静下来，暂时不做任何决定。"
  ]
};

export default function ResultPage() {
  const { statusBarHeight, navBarHeight, menuButtonTop, totalHeight, menuButtonBottom } = useNavBarInfo()
  const { qrcodeId, scanQrcode, loadQrcodeFromCache } = useScanQrcode();

  useEffect(() => {
    Taro.setNavigationBarTitle({ title: "气味人格" });
    trackEvent('进入result_page');
  }, []);



  return (
    <View className="min-h-screen bg-gradient-to-b from-[#f6f8fb] via-[#f8fbff] to-[#f0f4ff] text-black relative overflow-hidden pb-16">
      <Swiper className="h-screen" vertical indicatorDots={false} >
        {/* 人格页 */}
        <SwiperItem>
          <View className="absolute inset-0 pointer-events-none">
            <View className="absolute -left-16 top-16 w-72 h-72 rounded-full bg-[#d4af37]/15 blur-3xl" />
            <View className="absolute right-0 top-10 w-60 h-60 rounded-full bg-[#8fe6d3]/14 blur-3xl" />
          </View>

          <View className="relative h-screen px-5 flex flex-col items-center pb-20">
            <View style={{ height: `${statusBarHeight}px` }}></View>
            <View className="w-full flex items-center justify-between">
              <TaroButton
                onClick={() => trackEvent('result_点击分享')}
                className="px-4 py-2 rounded-full bg-white shadow-sm border border-black/5 flex items-center gap-2 active:scale-95"
                openType='share'
              >
                <Text className="text-lg">↗</Text>
                <Text className="text-sm text-gray-800">分享我的气味人格</Text>
              </TaroButton>
            </View>

            <View className="text-center mt-7 space-y-2">
              <Text className="block text-2xl font-bold">{persona.title}</Text>
              <Image src={persona.image} mode="aspectFill" className="w-40 mt-8 h-40 mx-auto rounded-full border border-black/10 " />
              <Text className="block text-2xl font-semibold mt-2">{persona.name}</Text>
              <Text className="block text-lg mt-1" style={{ color: "#333" }}>
                “{persona.tagline}”
              </Text>
            </View>

            <View className="flex my-8 flex-wrap justify-center gap-2 px-4">
              {persona.tags.map((tag) => (
                <View key={tag} className="px-3 py-1 rounded-full bg-white shadow-sm border border-black/5">
                  <Text className="text-xs text-gray-700">{tag}</Text>
                </View>
              ))}
            </View>

            <View className="w-full text-center px-6 space-y-3 leading-relaxed mt-2">
              {persona.story.map((line, idx) => (
                <Text key={idx} className="block text-sm text-gray-800">
                  {line}
                </Text>
              ))}
            </View>

            <View className="flex absolute bottom-8 justify-center items-center py-4 animate-fade-in-delay-8">
              <View className="flex flex-col items-center">
                <Text className="text-xs text-gray-400 tracking-wide animate-bounce-subtle">
                  向上滑动体验你的专属香水
                </Text>
                <View className="flex flex-col items-center space-y-1 animate-bounce">
                  <Text className="text-2xl text-black">↑</Text>
                </View>
              </View>
            </View>
          </View>
        </SwiperItem>

        {/* 香味卡页 */}
        <SwiperItem>
          <View className="h-full flex flex-col bg-white">
            <ScrollView scrollY className="flex-1 relative h-screen">
              <View style={{ height: `${totalHeight}px` }}></View>
              <View className="px-5 py-8 flex flex-col items-center gap-2">
                <Text className="block text-2xl font-semibold">{persona.name},</Text>
                <Text className="block text-base  font-bold">你的气味香卡是</Text>
                <Text className="block pt-1 text-3xl font-semibold">「{fragranceCard.name}」</Text>
                <View className="w-full flex justify-center">
                  <Image
                    src={fragranceCard.image}
                    mode="widthFix"
                    className="w-2/3 "
                  />
                </View>

                <Text className="block text-2xl text-black mt-1">{fragranceCard.tagline}</Text>

                <View className="w-full max-w-lg my-4">
                  <View className="grid grid-cols-3 text-center gap-3">
                    <View className="space-y-2">
                      <Text className="text-xs text-gray-500">Top</Text>
                      {fragranceCard.pyramid.top.map((item) => (
                        <Text key={item} className="block text-sm text-gray-800">
                          {item}
                        </Text>
                      ))}
                    </View>
                    <View className="space-y-2 border-l border-r border-gray-200">
                      <Text className="text-xs text-gray-500">Middle</Text>
                      {fragranceCard.pyramid.middle.map((item) => (
                        <Text key={item} className="block text-sm text-gray-800">
                          {item}
                        </Text>
                      ))}
                    </View>
                    <View className="space-y-2">
                      <Text className="text-xs text-gray-500">Base</Text>
                      {fragranceCard.pyramid.base.map((item) => (
                        <Text key={item} className="block text-sm text-gray-800">
                          {item}
                        </Text>
                      ))}
                    </View>
                  </View>
                </View>

                <View className="flex flex-wrap justify-center gap-2 mt-2">
                  {fragranceCard.tags.map((tag) => (
                    <View key={tag} className="px-3 py-1 rounded-full bg-gray-100 border border-gray-200">
                      <Text className="text-xs text-gray-700">{tag}</Text>
                    </View>
                  ))}
                </View>

                <View
                  style={{ lineHeight: '32px' }}
                  className="w-full  text-center space-y-2 leading-relaxed text-sm text-gray-800 mt-4">
                  {fragranceCard.story.map((line, idx) => (
                    <Text key={idx} className="block">
                      {line}
                    </Text>
                  ))}
                </View>
              </View>
              <View className="h-32" />
              <View className="px-5 py-2 w-full fixed bottom-0 flex items-center justify-between gap-3 bg-white">
                <TabContain >
                  <View className="w-full gap-2 flex justify-between">
                    <Button
                      onClick={() => {
                        Taro.navigateTo({
                          url: '/packageB/share-page/index'
                        })
                      }}
                      size="lg"
                    >
                      分享结果
                    </Button>
                    {
                      qrcodeId ?
                        <OnsiteTrialButton
                          productId={'12'}
                          productName={'cest la vie 香水'}
                          productSubtitleOrDescription={
                            '一瓶专为你调制的气味，陪伴你走过每一个重要时刻。'
                          }
                          productImage={'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/product-cestlavie.png'}
                        />
                        :
                        <Button
                          size="lg"
                          className="flex-1 flex items-center justify-center"
                          onClick={() => {
                            trackEvent('result_点击扫码绑定');
                            scanQrcode({
                              pagePath: "/packageB/product/index",
                              elementId: "click_scan_qrcode",
                              eventProperties: {
                                // productName: product?.name || "",
                              },
                            });
                          }}
                          variant="outline"
                        >
                          扫码绑定设备
                        </Button>
                    }
                  </View>
                </TabContain>
              </View>
            </ScrollView>
          </View>
        </SwiperItem>
      </Swiper>
    </View>
  );
}
