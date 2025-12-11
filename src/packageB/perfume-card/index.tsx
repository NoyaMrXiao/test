import { View, Text, Image, ScrollView } from "@tarojs/components";
import { useMemo } from "react";
import Taro from "@tarojs/taro";
import tarotBg from "@/assets/tarot-bg.svg";
import { AppContainer } from "@/components/layout";
import { Button } from "@/components";

const perfumeCard = {
  id: "7",
  name: "竹下忘言对紫茶",
  subtitle: "全胜羽客醉流霞",
  description: "柑橘与白茶的清亮开场，层层过渡到暖木与琥珀的沉静，像一盏落在竹影间的茶。",
  notes: ["澄澈", "留白", "雨后山径", "清晨茶室"],
  pyramid: {
    top: ["蜜橘", "香柠檬"],
    middle: ["粉红胡椒", "茉莉"],
    base: ["亚麻", "琥珀"]
  },
  story: [
    "竹影疏疏，风从檐下穿过。案上一盏白瓷茶，氤氲的热气携着淡淡柑香，在阳光与尘埃之间慢慢升起。",
    "没有惊艳的甜，也没有轰烈的花，只是一种介于清醒与梦境之间的气味，像尘世中轻轻漂浮的一息。",
    "白茶的气息最先醒来，如清晨的露，带着微微的苦涩。那不是拒人千里的冷，而是一种“只可意会”的距离感，让人愿意靠近，又不敢打扰。",
    "柚子的香气随后来入，轻盈而透亮，如竹影摇曳间的一道光，把清冷化成温柔的流动；而当空气开始发热，银针白毫的柔香与茉莉的幽香相融，仿佛思绪在阳光下渐渐舒展，一切都变得柔和了，连呼吸都带上了从容。",
    "尾调的岩兰草静静托住全局，如尘埃落定后的大地气息。它让人想到“心若止水”的境界：风仍在吹，世事仍纷扰，但你已不再被它裹挟。",
    "这支香不是为任何场合准备的，它只属于那些懂得与自己相处的人。在一盏茶的香气里，时间不再前行，你终于可以，暂时不做任何决定。这支香像是一场内在的冥想——不为惊人，只为让心静下来。"
  ]
};

export default function PerfumeCardPage() {
  const user = useMemo(() => Taro.getStorageSync("userInfo") || {}, []);
  const customAvatar = Taro.getStorageSync("customAvatar");
  const avatar = customAvatar || user.avatarUrl || user.avatar || "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/avatar.webp";
  const nickname = user.nickName || user.nickname || "神秘旅人";

  return (
    <AppContainer
      showNavigation
      navigationConfig={{ title: "结果" }}
      className="relative min-h-screen bg-brand-green text-white overflow-hidden"
    >
      <Image src={tarotBg} mode="aspectFill" className="absolute inset-0 w-full h-full" />
      <View className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/75" />
      <View className="absolute -left-16 top-10 w-56 h-56 rounded-full bg-brand-gold/12 blur-3xl" />
      <View className="absolute right-0 bottom-10 w-72 h-72 rounded-full bg-brand-mint/14 blur-3xl" />

      <View className="relative px-6 py-10 flex flex-col items-center gap-6">
        {/* 用户与引言 */}
        <View className="flex flex-col items-center gap-3 text-center">
          <Image src={avatar} className="w-16 h-16 rounded-full object-cover border-2 border-brand-gold/70 shadow-[0_8px_24px_rgba(0,0,0,0.45)]" />
          <Text className="text-sm text-brand-mint opacity-90">来自 {nickname} 的香味启示</Text>
        </View>

        <View className="w-full flex-1 max-w-3xl">
          <ScrollView scrollY className="h-full" enableFlex>
            <View className="flex flex-col items-center gap-10 pb-12">
              {/* 主内容 */}
              <View className="w-full text-center space-y-3 px-2">
                <Text className="block text-4xl font-bold text-transparent bg-gradient-brand-title bg-clip-text leading-snug">
                  {perfumeCard.name}
                </Text>
                <Text className="block text-base text-brand-ivory/90">{perfumeCard.subtitle}</Text>
                <Text className="block text-sm text-brand-ivory mt-1 leading-relaxed">
                  {perfumeCard.description}
                </Text>
                <View className="flex flex-wrap justify-center gap-2 mt-2">
                  {perfumeCard.notes.map((note) => (
                    <View key={note} className="px-3 py-1 rounded-full bg-white/50 border border-brand-gold/30 text-xs text-brand-ivory">
                      {note}
                    </View>
                  ))}
                </View>
              </View>

              {/* 香调呈现 */}
              <View className="w-full max-w-xl bg-white/10 backdrop-blur-md border border-brand-gold/25 rounded-[30px] p-6 shadow-[0_16px_40px_rgba(0,0,0,0.45)] relative overflow-hidden">
                <View className="absolute inset-0 opacity-25 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 35%, rgba(212,175,55,0.25), transparent 50%)' }} />
                <Text className="block text-center text-sm text-brand-ivory mb-5">香调旅程</Text>
                <View className="grid grid-cols-3 gap-4 text-center relative z-10">
                  <View className="space-y-2">
                    <Text className="text-xs text-brand-mint">Top</Text>
                    {perfumeCard.pyramid.top.map((item) => (
                      <Text key={item} className="block text-sm text-brand-ivory">{item}</Text>
                    ))}
                  </View>
                  <View className="space-y-2">
                    <Text className="text-xs text-brand-mint">Middle</Text>
                    {perfumeCard.pyramid.middle.map((item) => (
                      <Text key={item} className="block text-sm text-brand-ivory">{item}</Text>
                    ))}
                  </View>
                  <View className="space-y-2">
                    <Text className="text-xs text-brand-mint">Base</Text>
                    {perfumeCard.pyramid.base.map((item) => (
                      <Text key={item} className="block text-sm text-brand-ivory">{item}</Text>
                    ))}
                  </View>
                </View>
              </View>

              {/* 香味描述长文 */}
              <View className="w-full max-w-xl text-center space-y-3 px-2">
                <Text className="block text-sm text-brand-ivory">香味描述</Text>
                {perfumeCard.story.map((line, idx) => (
                  <Text key={idx} className="block text-sm text-brand-ivory/90 leading-relaxed">
                    {line}
                  </Text>
                ))}
              </View>
            </View>
          </ScrollView>
        </View>

        {/* CTA */}
        <View className="w-full max-w-xl mt-2 flex flex-col gap-3">
          <Button
            fullWidth
            variant="premium"
            size="lg"
            className="rounded-full"
            onClick={() => {
              Taro.vibrateShort();
            }}
          >
            立即体验
          </Button>
          <Button
            fullWidth
            variant="outline"
            size="lg"
            className="rounded-full flex items-center justify-center gap-2 border-brand-gold text-brand-ivory"
            onClick={() => {
              Taro.vibrateShort();
              Taro.showShareMenu({
                withShareTicket: true,
                showShareItems: ['shareAppMessage', 'shareTimeline']
              });
            }}
          >
            分享给好友
          </Button>
        </View>
      </View>
    </AppContainer>
  );
}
