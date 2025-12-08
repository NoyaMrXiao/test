import { useState } from "react";
import { View, Text, Textarea, Image, ScrollView } from "@tarojs/components";
import Taro from "@tarojs/taro";
import tarotBg from "@/assets/tarot-bg.svg";
import { Button } from "@/components/ui/Button";

interface SuggestionGroup {
  title: string;
  subtitle: string;
  options: {
    label: string;
    text: string;
    image: string;
  }[];
}

const suggestionGroups: SuggestionGroup[] = [
  {
    title: "情绪",
    subtitle: "想让香气传递的心情",
    options: [
      {
        label: "放松",
        text: "我的情绪想要放松安定，适合在夜晚慢慢沉静",
        image: "https://images.unsplash.com/photo-1523419400521-218b0ca9f519?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "愉悦",
        text: "我的情绪想要愉悦轻盈，像周末出行的好心情",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "浪漫",
        text: "我的情绪想要浪漫温柔，带一点甜意的亲密感",
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "冷静",
        text: "我的情绪想要冷静理智，保持清爽的边界感",
        image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "治愈",
        text: "我的情绪想要治愈柔软，像植物园阳光晒过的气息",
        image: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "活力",
        text: "我的情绪想要活力明快，带柑橘气泡感的跳跃",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "安静",
        text: "我的情绪想要安静内敛，像图书馆旧木柜的味道",
        image: "https://images.unsplash.com/photo-1457694587812-e8bf29a43845?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "神秘",
        text: "我的情绪想要神秘深邃，带一点烟草和夜色感",
        image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=400&q=60"
      }
    ]
  },
  {
    title: "香水风格",
    subtitle: "希望的调性或个性",
    options: [
      {
        label: "花果香",
        text: "我想要花果香风格，明亮甜美但不过分腻",
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "东方木质",
        text: "我想要东方木质风格，带一点辛辣和烟感",
        image: "https://images.unsplash.com/photo-1509223197845-458d87318791?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "中性冷调",
        text: "我想要中性冷调风格，简洁克制的都市感",
        image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "清新海洋",
        text: "我想要清新海洋风格，轻盈洁净的空气感",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "辛香草本",
        text: "我想要辛香草本风格，迷迭香与罗勒的凉感",
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "琥珀东方",
        text: "我想要琥珀东方风格，甜暖树脂与香料的层次",
        image: "https://images.unsplash.com/photo-1509223197845-458d87318791?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "绿意苔藓",
        text: "我想要绿意苔藓风格，像湿润森林地面的青感",
        image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "香根岩兰",
        text: "我想要香根草/岩兰草风格，干净木质的烟感",
        image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=400&q=60"
      }
    ]
  },
  {
    title: "强度",
    subtitle: "存在感或留香需求",
    options: [
      {
        label: "淡香",
        text: "我想要淡香，若有若无更亲近肌肤",
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "中等",
        text: "我想要中等强度，保持6-8小时的柔和留香",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "浓郁",
        text: "我想要浓郁强度，前调有冲击力尾调包裹感强",
        image: "https://images.unsplash.com/photo-1509223197845-458d87318791?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "分层",
        text: "我想要分层强度，前调清爽后调慢慢变暖",
        image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "轻盈留香",
        text: "我想要轻盈留香，不打扰别人，近距离才闻得到",
        image: "https://images.unsplash.com/photo-1523419400521-218b0ca9f519?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "尾调突出",
        text: "我想要尾调突出，前调淡一些但后调温暖且有记忆点",
        image: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "瞬时爆发",
        text: "我想要瞬时爆发，前调有冲击力迅速拉开存在感",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "绵长扩散",
        text: "我想要绵长扩散，柔和却能持续一整天",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=60"
      }
    ]
  },
  {
    title: "使用场景",
    subtitle: "要在什么场合佩戴",
    options: [
      {
        label: "办公室",
        text: "我的场景是办公室，需要低调不打扰同事",
        image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "约会/聚会",
        text: "我的场景是约会或聚会，希望香气更有记忆点",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "运动/通勤",
        text: "我的场景是运动或通勤后，想要迅速清爽",
        image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "旅行",
        text: "我的场景是旅行，希望一瓶搞定多种需求",
        image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "正式场合",
        text: "我的场景是正式场合，需要精致克制的优雅",
        image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "夜间聚会",
        text: "我的场景是夜间聚会，想要偏浓郁且有记忆点",
        image: "https://images.unsplash.com/photo-1509223197845-458d87318791?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "居家放松",
        text: "我的场景是居家放松，陪伴阅读或休息",
        image: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?auto=format&fit=crop&w=400&q=60"
      },
      {
        label: "户外运动",
        text: "我的场景是户外运动，需要干净轻快的汗后清新感",
        image: "https://images.unsplash.com/photo-1523419400521-218b0ca9f519?auto=format&fit=crop&w=400&q=60"
      }
    ]
  }
];

const centerStyle = {
  width: "100%",
  maxWidth: "720px",
  margin: "0 auto"
};

export default function UserInput() {
  const [value, setValue] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const canProceed = value.trim().length > 0;

  const handleSuggestionClick = (text: string) => {
    Taro.vibrateShort();
    setValue((prev) => {
      if (!prev.trim()) return text;
      if (prev.includes(text)) return prev;
      return `${prev} ${text}`;
    });
    // 自动切换到下一个 tab
    setActiveIndex((prev) => (prev + 1) % suggestionGroups.length);
  };

  const handleTabClick = (index: number) => {
    Taro.vibrateShort();
    setActiveIndex(index);
  };

  const handleNext = () => {
    if (!canProceed) {
      Taro.showToast({ title: "请先输入内容", icon: "none" });
      return;
    }
    Taro.vibrateShort();
    Taro.navigateTo({
      url: "/pages/draw-card/index"
    });
  };

  return (
    <View
      className="relative bg-brand-green"
    >
      <View className="relative h-screen px-5 py-8">
        <Image
          src={tarotBg}
          mode="aspectFill"
          className="absolute top-0 left-0 w-full h-full"
        />
        {/* <View className="absolute inset-0 opacity-40 pointer-events-none">
          <View
            className="absolute -left-10 -top-10 w-64 h-64 rounded-full blur-3xl"
            style={{ filter: "blur(60px)", background: "rgba(212, 175, 55, 0.18)" }}
          />
          <View
            className="absolute right-0 bottom-0 w-72 h-72 rounded-full blur-3xl"
            style={{ filter: "blur(80px)", background: "rgba(15, 76, 58, 0.2)" }}
          />
        </View> */}

        <View className="relative flex flex-col min-h-screen items-center justify-center gap-2">
          <View className="w-full pb-8 text-center space-y-2" style={centerStyle}>
            <Text className="text-2xl font-semibold" style={{ color: "#F6E7C5", letterSpacing: 1 }}>
              一句话描述你的香水需求
            </Text>
          </View>

          <View className="w-full flex justify-center px-4 box-border" style={centerStyle}>
            <Textarea
              className="min-h-[200px] rounded-2xl px-4 py-3 text-base shadow-neutral"
              placeholder="例如：想要一支适合冬夜的温暖木质调"
              value={value}
              onInput={(e) => setValue(e.detail.value)}
              style={{
                width: "100%",
                maxWidth: "720px",
                margin: "0 auto",
                boxSizing: "border-box",
                backgroundColor: "rgba(9, 40, 30, 0.7)",
                color: "#F6F2E6",
                border: "1px solid rgba(212, 175, 55, 0.28)",
                boxShadow: "0 10px 30px rgba(0,0,0,0.25)"
              }}
              cursorSpacing={30}
              autoFocus={false}
              showConfirmBar={false}
              maxlength={200}
              placeholderStyle="color:#9AB7A1;font-size:14px;"
            />
          </View>

          <View className="w-full flex justify-center px-4 box-border" style={centerStyle}>
            <Button
              fullWidth
              size="lg"
              variant="premium"
              disabled={!canProceed}
              onClick={handleNext}
              className="h-12 rounded-2xl"
              style={{
                background: "linear-gradient(120deg, #D4AF37, #0F4C3A)",
                color: "#0C1E16",
                boxShadow: "0 14px 30px rgba(0,0,0,0.28)"
              }}
            >
              下一步
            </Button>
          </View>

          <View className="w-full pt-4 space-y-6" style={centerStyle}>
            <View className="flex items-center justify-between overflow-x-auto hide-scrollbar">
              {suggestionGroups.map((group, idx) => (
                <View
                  key={group.title}
                  className="mr-3 px-4 py-2 rounded-full border text-sm whitespace-nowrap"
                  style={
                    idx === activeIndex
                      ? {
                          background: "linear-gradient(120deg, #D4AF37, #0F4C3A)",
                          color: "#0C1E16",
                          borderColor: "transparent",
                        //   boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
                          fontWeight: "600"
                        }
                      : {
                          background: "rgba(255,255,255,0.04)",
                          color: "#E5E0CF",
                          borderColor: "rgba(212,175,55,0.3)",
                        //   boxShadow: "0 6px 20px rgba(0,0,0,0.18)"
                        }
                  }
                  onClick={() => handleTabClick(idx)}
                >
                  {group.title}
                </View>
              ))}
            </View>

            {suggestionGroups[activeIndex] && (
              <View className="w-full space-y-3">
                <ScrollView
                  scrollY
                  className="w-full"
                  style={{ height: "280px" }}
                  enhanced
                  showScrollbar={false}
                >
                  <View className="grid grid-cols-2 gap-3 w-full">
                    {suggestionGroups[activeIndex].options.map((option) => (
                      <View
                        key={option.text}
                        className="flex flex-col items-center gap-2 px-3 py-3 rounded-2xl text-sm active:scale-95"
                        style={{
                          background: "transparent",
                          border: "none",
                          color: "#EDE6D3",
                          boxShadow: "none",
                          width: "100%",
                          minWidth: "0",
                          boxSizing: "border-box"
                        }}
                        onClick={() => handleSuggestionClick(option.text)}
                      >
                        <Image
                          src={option.image}
                          mode="aspectFill"
                          className="w-24 h-24 rounded-xl object-cover flex-shrink-0"
                          style={{ border: "none" }}
                        />
                        <Text className="flex-1 text-base leading-tight" style={{ color: "#F6F2E6" }}>
                          {option.label}
                        </Text>
                      </View>
                    ))}
                  </View>
                </ScrollView>
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
  );
}
