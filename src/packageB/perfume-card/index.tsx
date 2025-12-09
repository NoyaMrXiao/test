import { View, Text, Image } from "@tarojs/components";
import { useMemo } from "react";
import Taro from "@tarojs/taro";
import tarotBg from "@/assets/tarot-bg.svg";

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
  const user = useMemo(() => {
    return Taro.getStorageSync("userInfo") || {};
  }, []);

  const avatar = user.avatarUrl || user.avatar || "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/avatar.webp";
  const nickname = user.nickName || user.nickname || "神秘旅人";

  return (
    <View className="relative min-h-screen bg-brand-green text-white overflow-hidden">
      <Image src={tarotBg} mode="aspectFill" className="absolute inset-0 w-full h-full" />
      <View className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/70" />
      <View className="absolute -left-10 top-24 w-48 h-48 rounded-full bg-brand-gold/15 blur-3xl" />
      <View className="absolute right-0 bottom-16 w-64 h-64 rounded-full bg-brand-mint/15 blur-3xl" />

      <View className="relative px-5 py-10 flex flex-col gap-6">
        {/* 顶部用户信息 */}
        <View className="flex items-center gap-3">
          <Image src={avatar} className="w-12 h-12 rounded-full object-cover border border-brand-gold/60 shadow-[0_6px_20px_rgba(0,0,0,0.35)]" />
          <View>
            <Text className="text-base block text-brand-ivory">{nickname}</Text>
            <Text className="text-xs text-brand-mint opacity-80">你的专属香味卡</Text>
          </View>
        </View>

        {/* 主卡片 - 弧形渐变 */}
        <View className="relative rounded-[28px] p-6 bg-gradient-to-br from-white/12 via-white/06 to-white/04 border border-brand-gold/25 shadow-[0_16px_40px_rgba(0,0,0,0.45)] overflow-hidden">
          <View className="absolute inset-0 opacity-30 pointer-events-none" style={{ background: 'radial-gradient(circle at 18% 20%, rgba(212,175,55,0.35), transparent 35%), radial-gradient(circle at 85% 10%, rgba(143,230,211,0.25), transparent 40%)' }} />
          <View className="absolute -left-8 bottom-6 w-40 h-40 border border-brand-gold/25 rounded-full opacity-40" />
          <View className="absolute right-4 top-4 px-3 py-1 rounded-full border border-brand-gold/30 bg-white/10 text-xs text-brand-ivory z-10">
            ID #{perfumeCard.id}
          </View>
          <View className="absolute -top-7 right-5 w-14 h-14 rounded-full border-2 border-brand-gold/60 overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.35)] z-10">
            <Image src={avatar} className="w-full h-full object-cover" />
          </View>

          <View className="relative z-10 flex flex-col gap-2">
            <Text className="text-3xl font-bold text-transparent bg-gradient-brand-title bg-clip-text leading-tight">{perfumeCard.name}</Text>
            <Text className="block text-sm text-brand-ivory/90">{perfumeCard.subtitle}</Text>
            <Text className="block text-sm text-brand-ivory mt-2 leading-relaxed">{perfumeCard.description}</Text>
            <View className="flex flex-wrap gap-2 mt-3">
              {perfumeCard.notes.map((note) => (
                <View key={note} className="px-3 py-1 rounded-full bg-white/12 border border-brand-gold/30 text-xs text-brand-ivory">
                  {note}
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* 香调金字塔 - 路线式布局 */}
        <View className="relative rounded-[28px] p-5 bg-white/10 backdrop-blur-md border border-brand-gold/20 shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
          <View className="flex items-center justify-between mb-4">
            <Text className="text-sm text-brand-ivory">香调金字塔</Text>
            <View className="flex items-center gap-1 text-xs text-brand-mint">
              <View className="w-2 h-2 rounded-full bg-brand-gold animate-ping" />
              <Text>旅程</Text>
            </View>
          </View>
          <View className="flex flex-col gap-3">
            <View className="flex items-center gap-3">
              <View className="w-2 h-2 rounded-full bg-brand-gold shadow-[0_0_10px_rgba(212,175,55,0.6)]" />
              <Text className="text-xs text-brand-mint">前调</Text>
              <View className="flex-1 h-[1px] bg-white/15" />
            </View>
            <Text className="block text-base text-brand-ivory leading-snug px-2">{perfumeCard.pyramid.top.join(" / ")}</Text>

            <View className="flex items-center gap-3">
              <View className="w-2 h-2 rounded-full bg-brand-gold shadow-[0_0_10px_rgba(212,175,55,0.6)]" />
              <Text className="text-xs text-brand-mint">中调</Text>
              <View className="flex-1 h-[1px] bg-white/15" />
            </View>
            <Text className="block text-base text-brand-ivory leading-snug px-2">{perfumeCard.pyramid.middle.join(" / ")}</Text>

            <View className="flex items-center gap-3">
              <View className="w-2 h-2 rounded-full bg-brand-gold shadow-[0_0_10px_rgba(212,175,55,0.6)]" />
              <Text className="text-xs text-brand-mint">后调</Text>
              <View className="flex-1 h-[1px] bg-white/15" />
            </View>
            <Text className="block text-base text-brand-ivory leading-snug px-2">{perfumeCard.pyramid.base.join(" / ")}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
