import { View, Text, Swiper, SwiperItem, Image } from "@tarojs/components";
import { useState, useEffect, useRef } from "react";
import Taro from "@tarojs/taro";
import { Button } from "@/components/ui/Button";
import { tarotCardBack, tarotBg } from "@/assets";

interface FragranceCard {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  notes: string[];
  image?: string;
}

// 卡片背面配置
const cardBackConfigs: Record<string, {
  gradient: string[];
  keyword: string;
  symbol: string;
  overlay: string;
}> = {
  "1": {
    gradient: ['#1a5f4a', '#0F4C3A', '#2d7a5f'],
    keyword: '纯净',
    symbol: '🌿',
    overlay: 'rgba(34, 139, 34, 0.3)',
  },
  "2": {
    gradient: ['#4a1a5f', '#3a0f4c', '#6b2d7a'],
    keyword: '魅力',
    symbol: '💫',
    overlay: 'rgba(138, 43, 226, 0.3)',
  },
  "3": {
    gradient: ['#5f3a1a', '#4c2f0f', '#7a4d2d'],
    keyword: '治愈',
    symbol: '🔥',
    overlay: 'rgba(255, 140, 0, 0.3)',
  },
  "4": {
    gradient: ['#5f1a3a', '#4c0f2f', '#7a2d4d'],
    keyword: '神秘',
    symbol: '✨',
    overlay: 'rgba(255, 20, 147, 0.3)',
  },
  "5": {
    gradient: ['#1a3a5f', '#0f2f4c', '#2d4d7a'],
    keyword: '安神',
    symbol: '🌙',
    overlay: 'rgba(70, 130, 180, 0.3)',
  },
};

// 更新后的香味卡片数据
const fragranceCards: FragranceCard[] = [
  {
    id: "1",
    name: "可能性",
    subtitle: "轻盈的未来",
    description: "你正接近一个全新的起点，保持好奇心，会有意想不到的机会出现。",
    notes: ["开放", "探索", "新局面"],
  },
  {
    id: "2",
    name: "契机",
    subtitle: "悸动的信号",
    description: "细微的变化正在酝酿，留意小小的提示，它们会指向下一个选择。",
    notes: ["直觉", "等待", "微光"],
  },
  {
    id: "3",
    name: "相遇",
    subtitle: "柔和的连接",
    description: "你的故事会与他人交织，尝试放慢脚步，去听到真实的共鸣。",
    notes: ["陪伴", "共情", "温度"],
  },
  {
    id: "4",
    name: "转折",
    subtitle: "隐藏的答案",
    description: "眼前的平静下藏着转机，尝试跳出惯性思考，答案在意料之外。",
    notes: ["突破", "思变", "新解"],
  },
  {
    id: "5",
    name: "成长",
    subtitle: "沉稳的步伐",
    description: "保持耐心，你的投入会慢慢显现成果，过程本身就是礼物。",
    notes: ["稳进", "积累", "收获"],
  },
];

// 雪花组件 - 简化版本，使用 CSS 类
function Snowflake({ delay, duration, left }: { delay: number; duration: number; left: string }) {
  return (
    <View
      className="absolute text-white opacity-60 animate-snowfall"
      style={{
        left,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
        top: '-20px',
      }}
    >
      ❄
    </View>
  );
}

export default function DrawCard() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set());
  const [isInitializing, setIsInitializing] = useState(true);
  const [hasDrawn, setHasDrawn] = useState(false); // 是否已经抽取过
  const [showMask, setShowMask] = useState(false); // 是否显示蒙版
  const [pageVisible, setPageVisible] = useState(false); // 页面内容可见性
  const [buttonVisible, setButtonVisible] = useState(false); // 按钮可见性
  const scrollIntervalRef = useRef<any>(null);

  // 滑动切换卡片
  function handleSwiperChange(e: any) {
    if (!isInitializing && !hasDrawn) {
      // 添加震动效果
      Taro.vibrateShort({
        type: 'light',
      });
      setCurrentIndex(e.detail.current);
    }
  }

  // 翻转卡片
  function handleFlipCard(cardId: string) {
    // 如果已经抽取过，不允许再次翻转
    if (hasDrawn) {
      return;
    }

    // 显示蒙版
    setShowMask(true);
    
    // 延迟翻转，让蒙版先显示
    setTimeout(() => {
      setFlippedCards(new Set([cardId]));
      setHasDrawn(true);
      // 延迟隐藏蒙版，让翻转动画完成
      setTimeout(() => {
        setShowMask(false);
        // 延迟显示按钮
        setTimeout(() => {
          setButtonVisible(true);
        }, 300);
      }, 600);
    }, 200);
  }

  // 页面进入时的快速滚动效果
  useEffect(() => {
    // 页面内容淡入
    setTimeout(() => {
      setPageVisible(true);
    }, 100);

    let index = 0;
    let cycleCount = 0;
    const maxCycles = 2; // 滚动2轮
    const totalCards = fragranceCards.length;
    const scrollSpeed = 100; // 每100ms切换一次，减少更新频率提升性能

    scrollIntervalRef.current = setInterval(() => {
      index = (index + 1) % totalCards;
      setCurrentIndex(index);
      
      // 如果已经滚动完指定轮数，停止并随机选择一个位置
      if (index === 0) {
        cycleCount++;
        if (cycleCount >= maxCycles) {
          clearInterval(scrollIntervalRef.current!);
          // 随机选择一个位置
          const randomIndex = Math.floor(Math.random() * totalCards);
          // 使用setTimeout确保状态更新在下一个事件循环
          setTimeout(() => {
            setCurrentIndex(randomIndex);
            // 再延迟一点时间，让动画完成后再启用交互
            setTimeout(() => {
              setIsInitializing(false);
            }, 250);
          }, scrollSpeed);
        }
      }
    }, scrollSpeed);

    // 清理函数
    return () => {
      if (scrollIntervalRef.current) {
        clearInterval(scrollIntervalRef.current);
      }
    };
  }, []);

  return (
    <View 
      className="relative overflow-hidden"
      style={{
        height: '100vh',
      }}
    >
      {/* SVG背景图片 */}
      <Image
        src={'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/bg-gpt3.webp'}
        lazyLoad
        className="fixed top-0 left-0 w-full h-full object-cover"
      />

      {/* 雪花背景 - 减少数量以提高性能 */}
      <View className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 15 }).map((_, i) => (
          <Snowflake
            key={i}
            delay={Math.random() * 3}
            duration={5 + Math.random() * 5}
            left={`${Math.random() * 100}%`}
          />
        ))}
      </View>

      {/* 主内容区域 */}
      <View className="relative z-10 flex flex-col items-center justify-center h-full px-6 py-12 pt-20">
        {/* 标题区域 */}
        <View 
          className="text-center mb-6"
          style={{
            opacity: pageVisible ? 1 : 0,
            transform: pageVisible ? 'translateY(0)' : 'translateY(-30px)',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
          }}
        >
          <Text className="block text-5xl font-bold text-[#D4AF37] mb-2" style={{ fontFamily: 'Silver Garden, serif' }}>
            Christmas
          </Text>
          <Text 
            className="block text-xl mb-2" 
            style={{ 
              color: 'rgba(255, 255, 255, 0.9)',
              opacity: pageVisible ? 1 : 0,
              transform: pageVisible ? 'translateY(0)' : 'translateY(-20px)',
              transition: 'opacity 0.8s ease-out 0.3s, transform 0.8s ease-out 0.3s',
            }}
          >
            塔罗指引·香氛占卜
          </Text>
          <Text 
            className="block text-sm" 
            style={{ 
              color: 'rgba(255, 255, 255, 0.7)',
              opacity: pageVisible ? 1 : 0,
              transform: pageVisible ? 'translateY(0)' : 'translateY(-15px)',
              transition: 'opacity 0.8s ease-out 0.5s, transform 0.8s ease-out 0.5s',
            }}
          >
            {hasDrawn ? '命运已为你揭晓专属香氛' : '滑动选择，轻触卡片开启命运之门'}
          </Text>
        </View>

        {/* 卡片展示区域 */}
        <View 
          className="w-full flex-1 flex-col flex items-center justify-center relative" 
          style={{ 
            maxWidth: '500px', 
            perspective: '1000px',
            opacity: pageVisible ? 1 : 0,
            transform: pageVisible ? 'scale(1)' : 'scale(0.9)',
            transition: 'opacity 0.8s ease-out 0.7s, transform 0.8s ease-out 0.7s',
          }}
        >
          <Swiper
            className="w-full"
            style={{ height: '100%', maxHeight: '680px', pointerEvents: (isInitializing || hasDrawn) ? 'none' : 'auto' }}
            current={currentIndex}
            onChange={handleSwiperChange}
            displayMultipleItems={1}
            circular={!hasDrawn}
            previousMargin="48px"
            nextMargin="48px"
          >
            {fragranceCards.map((card, index) => {
              const isFlipped = flippedCards.has(card.id);
              const isCurrent = index === currentIndex;
              const scale = isCurrent ? 1 : 0.9;
              const blur = isCurrent ? '0px' : '4px';
              
              return (
                <SwiperItem key={card.id}>
                  <View className="w-full h-full flex items-center justify-center">
                    <View
                      className="relative w-full rounded-3xl overflow-hidden"
                      style={{
                        aspectRatio: '3/4',
                        maxWidth: '380px',
                        transform: `${isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'} scale(${scale})`,
                        transformStyle: 'preserve-3d',
                        transition: isInitializing 
                          ? 'transform 0.15s ease-out, filter 0.15s ease-out'
                          : 'transform 0.6s, filter 0.6s',
                        filter: `blur(${blur})`,
                        willChange: isInitializing ? 'transform, filter' : 'auto',
                      }}
                      onClick={() => {
                        if (!isInitializing && !hasDrawn && isCurrent && !isFlipped) {
                          handleFlipCard(card.id);
                        }
                      }}
                    >
                      {/* 卡片背面 */}
                      {!isFlipped && (() => {
                        const backConfig = cardBackConfigs[card.id] || cardBackConfigs["1"];
                        return (
                          <View 
                            className="absolute inset-0 rounded-3xl overflow-hidden"
                            style={{
                              transform: 'rotateY(0deg)',
                              backfaceVisibility: 'hidden',
                              background: `linear-gradient(to bottom right, ${backConfig.gradient[0]}, ${backConfig.gradient[1]}, ${backConfig.gradient[2]})`,
                            }}
                          >
                            {/* SVG背景图片 - 半透明叠加 */}
                            <Image
                              src={tarotCardBack}
                              mode="aspectFill"
                              className="absolute inset-0 w-full h-full opacity-30"
                              style={{
                                borderRadius: '24px',
                              }}
                            />
                            {/* 彩色遮罩层 */}
                            <View 
                              className="absolute inset-0"
                              style={{
                                background: `linear-gradient(to bottom right, ${backConfig.overlay}, rgba(0, 0, 0, 0.2))`,
                                borderRadius: '24px',
                              }}
                            />
                            {/* 装饰边框 */}
                            <View 
                              className="absolute top-4 left-4 right-4 bottom-4 border-solid border-2 rounded-2xl"
                              style={{
                                borderColor: 'rgba(212, 175, 55, 0.3)',
                              }}
                            />
                            {/* 文字内容 */}
                            <View className="absolute inset-0 flex items-center justify-center z-10">
                              <View className="text-center">
                                <Text className="block text-7xl mb-6">{backConfig.symbol}</Text>
                                <Text 
                                  className="block text-2xl font-bold mb-2" 
                                  style={{ 
                                    color: '#D4AF37',
                                    textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)',
                                    letterSpacing: '2px',
                                  }}
                                >
                                  {backConfig.keyword}
                                </Text>
                                <Text 
                                  className="block text-xs mt-4" 
                                  style={{ color: 'rgba(255, 255, 255, 0.6)' }}
                                >
                                  轻触开启命运
                                </Text>
                              </View>
                            </View>
                          </View>
                        );
                      })()}

                      {/* 卡片正面 */}
                      {isFlipped && (
                        <View 
                          className="absolute inset-0 border-solid border-4 rounded-3xl p-6 flex flex-col"
                          style={{
                            background: 'linear-gradient(to bottom right, white, #f8f9fa, white)',
                            borderColor: '#D4AF37',
                            boxShadow: '0 12px 40px rgba(212, 175, 55, 0.6), 0 4px 16px rgba(0, 0, 0, 0.2)',
                            transform: 'rotateY(180deg)',
                            backfaceVisibility: 'hidden',
                          }}
                        >
                          {/* 顶部装饰 */}
                          <View className="flex items-center justify-center mb-4">
                            <Text className="text-4xl">✨</Text>
                          </View>

                          {/* 卡片标题 */}
                          <Text className="text-2xl font-bold text-[#0F4C3A] text-center mb-1">
                            {card.name}
                          </Text>

                          {/* 副标题 */}
                          <Text className="text-lg text-[#D4AF37] text-center mb-3 font-medium">
                            {card.subtitle}
                          </Text>

                          {/* 分隔线 */}
                          <View className="w-16 h-0.5 bg-[#D4AF37] mx-auto my-3" />

                          {/* 描述 */}
                          <Text className="text-sm text-gray-600 text-center mb-4 flex-1">
                            {card.description}
                          </Text>

                          {/* 香调标签 */}
                          <View className="flex flex-wrap justify-center mb-4" style={{ gap: '8px' }}>
                            {card.notes.map((note, noteIndex) => (
                              <View
                                key={noteIndex}
                                className="px-3 py-1 rounded-full border-solid border"
                                style={{
                                  backgroundColor: 'rgba(212, 175, 55, 0.2)',
                                  borderColor: 'rgba(212, 175, 55, 0.4)',
                                }}
                              >
                                <Text className="text-xs text-[#0F4C3A] font-medium">{note}</Text>
                              </View>
                            ))}
                          </View>

                          {/* 底部装饰 */}
                          <View className="flex items-center justify-center">
                            <Text className="text-2xl">🎁</Text>
                          </View>
                        </View>
                      )}
                    </View>
                  </View>
                </SwiperItem>
              );
            })}
          </Swiper>

          {/* 指示器 */}
          <View className="flex justify-center items-center mt-4" style={{ gap: '8px' }}>
            {fragranceCards.map((_, index) => (
              <View
                key={index}
                className={`rounded-full transition-all duration-300 ${
                  currentIndex === index ? 'bg-[#D4AF37]' : 'bg-white opacity-30'
                }`}
                style={{
                  width: currentIndex === index ? '24px' : '8px',
                  height: '8px',
                }}
              />
            ))}
          </View>
        </View>

        {/* 立即体验按钮 - 用户挑选卡片后显示 */}
        {hasDrawn && (
          <View 
            className="w-full flex justify-center pb-8 pt-4" 
            style={{ 
              maxWidth: '500px',
              opacity: buttonVisible ? 1 : 0,
              transform: buttonVisible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.9)',
              transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
            }}
          >
            <Button
              variant="premium"
              size="lg"
              fullWidth
              onClick={() => {
                Taro.vibrateShort();
                Taro.navigateTo({
                  url: '/packageB/custom-name/index'
                });
              }}
              className="rounded-xl font-bold"
              style={{
                fontFamily: 'Silver Garden, serif',
                background: 'linear-gradient(135deg, rgba(255, 215, 0, 0.9) 0%, rgba(212, 175, 55, 0.85) 25%, rgba(184, 148, 31, 0.8) 50%, rgba(154, 122, 15, 0.75) 75%, rgba(122, 95, 10, 0.7) 100%)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                boxShadow: '0 8px 32px rgba(212, 175, 55, 0.5), 0 4px 16px rgba(212, 175, 55, 0.3), 0 0 40px rgba(212, 175, 55, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.25), inset 0 -1px 0 rgba(0, 0, 0, 0.15)',
                border: '1px solid rgba(212, 175, 55, 0.35)',
                color: '#D4AF37',
                letterSpacing: '1px',
                textShadow: '0 3px 10px rgba(212, 175, 55, 0.4), 0 1px 3px rgba(0, 0, 0, 0.3)',
                maxWidth: '380px',
              }}
            >
              探索香氛奥秘 ✨
            </Button>
          </View>
        )}

      </View>
    </View>
  );
}
