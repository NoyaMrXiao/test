import { View, Text, Image } from "@tarojs/components";
import { Button } from "@/components/ui/Button";
import Taro from "@tarojs/taro";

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

export default function Index() {
  // 跳转到抽卡页面
  function handleStart() {
    Taro.navigateTo({
      url: '/pages/draw-card/index',
    });
  }

  return (
    <View
      className="relative overflow-hidden"
    >
      <Image
        src={'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/bg-gpt.png'}
        lazyLoad
        className="fixed top-0 left-0 w-full h-full object-cover"
      />
      {/* 雪花背景 */}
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
      <View className="relative z-10 flex flex-col  min-h-screen px-6 py-12">
        {/* 中央视觉 - 文字区域（在拱门下方） */}
        <View className="text-center mb-20 mt-40">
          <Text
            className="block font-bold mb-2"
            style={{
              fontFamily: 'Silver Garden, serif',
              color: '#D4AF37',
              fontSize: '64px',
              textShadow: '0 3px 10px rgba(212, 175, 55, 0.4), 0 1px 3px rgba(0, 0, 0, 0.3)',
              letterSpacing: '1px',
            }}
          >
            Christmas
          </Text>
          <Text
            className="block"
            style={{
              fontFamily: 'Silver Garden, serif',
              color: '#D4AF37',
              fontSize: '24px',
              textShadow: '0 2px 6px rgba(212, 175, 55, 0.3), 0 1px 2px rgba(0, 0, 0, 0.2)',
              letterSpacing: '0.5px',
            }}
          >
            圣诞香水·占卜体验
          </Text>
        </View>

        {/* 立即开始按钮 */}
        <View className="absolute bottom-32  left-0 right-0 flex justify-center mt-12">
          <Button
            onClick={handleStart}
            variant="premium"
            size="lg"
            className="rounded-full bg-opacity-50 text-2xl px-12 py-4 flex items-center justify-center backdrop-blur-sm"
            style={{
              fontFamily: 'Silver Garden, serif',
              background: 'linear-gradient(135deg, rgba(255, 215, 0, 0.9) 0%, rgba(212, 175, 55, 0.85) 25%, rgba(184, 148, 31, 0.8) 50%, rgba(154, 122, 15, 0.75) 75%, rgba(122, 95, 10, 0.7) 100%)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              boxShadow: '0 8px 32px rgba(212, 175, 55, 0.4), 0 4px 16px rgba(212, 175, 55, 0.3), 0 0 40px rgba(212, 175, 55, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.25), inset 0 -1px 0 rgba(0, 0, 0, 0.15)',
              border: '1px solid rgba(212, 175, 55, 0.35)',
              color: '#D4AF37',
              fontWeight: 'bold',
              letterSpacing: '1px',
              textShadow: '0 3px 10px rgba(212, 175, 55, 0.4), 0 1px 3px rgba(0, 0, 0, 0.3)',
            }}
          >
            立即开始
          </Button>
        </View>

        {/* 底部注释 */}
        <View className="absolute bottom-16 left-0 right-0 flex justify-center">
          <Text
            className="block text-center"
            style={{
              fontFamily: 'Silver Garden, serif',
              color: '#D4AF37',
              fontSize: '18px',
              textShadow: '0 2px 6px rgba(212, 175, 55, 0.3), 0 1px 2px rgba(0, 0, 0, 0.2)',
              letterSpacing: '0.5px',
              opacity: 0.9,
            }}
          >
            测一测你的香气运势
          </Text>
        </View>

      </View>
    </View>
  );
}
