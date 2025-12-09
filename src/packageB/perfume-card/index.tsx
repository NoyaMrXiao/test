import { View, Text, Image } from "@tarojs/components";
import { useMemo } from "react";
import Taro from "@tarojs/taro";
import tarotBg from "@/assets/tarot-bg.svg";
import { AppContainer } from "@/components/layout";
import { Button } from "@/components";

const perfumeCard = {
  id: "5",
  name: "成长",
  subtitle: "沉稳的步伐",
  description: "保持耐心，你的投入会慢慢显现成果，过程本身就是礼物。",
  notes: ["稳进", "积累", "收获"],
  pyramid: {
    top: ["西柚", "佛手柑", "绿叶"],
    middle: ["白茶", "鸢尾", "雪松"],
    base: ["檀木", "岩兰草", "麝香"]
  }
};

export default function PerfumeCardPage() {
  const user = useMemo(() => Taro.getStorageSync("userInfo") || {}, []);
  const avatar = "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/avatar.webp";
  const nickname = user.nickName || user.nickname || "神秘旅人";

  return (
    <AppContainer 
    showNavigation
    navigationConfig={{
      title:'结果'
    }}
    className="relative min-h-screen bg-brand-green text-white overflow-hidden">
      <Image src={tarotBg} mode="aspectFill" className="absolute inset-0 w-full h-full" />
      <View className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/75" />
      <View className="absolute -left-16 top-10 w-56 h-56 rounded-full bg-brand-gold/12 blur-3xl" />
      <View className="absolute right-0 bottom-10 w-72 h-72 rounded-full bg-brand-mint/14 blur-3xl" />

      <View className="relative px-6 py-12 flex flex-col items-center gap-8">
        {/* 用户与引言 */}
        <View className="flex flex-col items-center gap-3 text-center">
          <Image src={avatar} className="w-16 h-16 rounded-full object-cover border-2 border-brand-gold/70 shadow-[0_8px_24px_rgba(0,0,0,0.45)]" />
          <Text className="text-sm text-brand-mint opacity-90">来自 {nickname} 的香味启示</Text>
        </View>

        {/* 主内容 - 去卡片化，居中 */}
        <View className="w-full max-w-xl text-center space-y-3">
          <Text className="block text-4xl font-bold text-transparent bg-gradient-brand-title bg-clip-text leading-snug">
            {perfumeCard.name}
          </Text>
          <Text className="block text-base text-brand-ivory/90">{perfumeCard.subtitle}</Text>
          <Text className="block text-sm text-brand-ivory mt-1 leading-relaxed px-2">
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

        {/* 香调呈现 - 圆环聚焦 */}
        <View className="relative w-full max-w-xl rounded-[30px] p-6 bg-white/10 backdrop-blur-md border border-brand-gold/25 shadow-[0_16px_40px_rgba(0,0,0,0.45)] overflow-hidden">
          <View className="absolute inset-0 opacity-25 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 35%, rgba(212,175,55,0.25), transparent 50%)' }} />
          <Text className="block text-center text-sm text-brand-ivory mb-3">香调旅程</Text>

          <View className="relative flex flex-col items-center gap-6 z-10">
            <View className="relative w-64 h-64">
              <View className="absolute inset-0 rounded-full border border-brand-gold/25" />
              <View className="absolute inset-6 rounded-full border border-brand-gold/20" />
              <View className="absolute inset-12 rounded-full border border-brand-gold/15" />

              <View className="absolute top-8 left-1/2 -translate-x-1/2 text-center space-y-1">
                <Text className="text-xs text-brand-mint">前调</Text>
                <Text className="block text-sm text-brand-ivory px-3 leading-snug">{perfumeCard.pyramid.top.join(" / ")}</Text>
              </View>

              <View className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center space-y-1">
                <Text className="text-xs text-brand-mint">中调</Text>
                <Text className="block text-sm text-brand-ivory px-3 leading-snug">{perfumeCard.pyramid.middle.join(" / ")}</Text>
              </View>

              <View className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center space-y-1">
                <Text className="text-xs text-brand-mint">后调</Text>
                <Text className="block text-sm text-brand-ivory px-3 leading-snug">{perfumeCard.pyramid.base.join(" / ")}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 香味描述 */}
        <View className="w-full max-w-xl text-center space-y-2 px-2">
          <Text className="block text-sm text-brand-ivory">香味描述</Text>
          <Text className="block text-sm text-brand-ivory/90 leading-relaxed">
            先是清透的柑橘与绿叶带来呼吸感，中段白茶与鸢尾柔化边缘，最后落在檀木与岩兰草的沉稳包裹里，像成长路上由轻盈到沉静的渐变。
          </Text>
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
              Taro.navigateBack();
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
