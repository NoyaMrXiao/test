import { View, Text, Image, Canvas } from "@tarojs/components";
import { Button } from "@/components/ui/Button";
import Taro from "@tarojs/taro";
import { useState, useEffect } from "react";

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
  const [isVisible, setIsVisible] = useState(false);
  const [canvasWidth, setCanvasWidth] = useState(375);
  const mainTitle = "定制你的圣诞气味";

  // 页面加载动画
  useEffect(() => {
    // 延迟一点时间后开始动画
    setTimeout(() => {
      setIsVisible(true);
    }, 100);
    const info = Taro.getSystemInfoSync();
    setCanvasWidth(info.windowWidth || 375);
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    drawSimpleTitle();
  }, [isVisible, canvasWidth]);

<<<<<<< ours
  const drawSimpleTitle = () => {
    const query = Taro.createSelectorQuery();
    query
      .select('#mainTitleCanvas')
      .fields({ node: true, size: true })
      .exec((res) => {
        const canvas = res?.[0]?.node as any;
        const size = res?.[0];
        if (!canvas || !size) return;

        const dpr = Taro.getSystemInfoSync().pixelRatio || 1;
        const displayWidth = size.width || canvasWidth;
        const displayHeight = size.height || 120;

        canvas.width = displayWidth * dpr;
        canvas.height = displayHeight * dpr;

        const ctx = canvas.getContext('2d');
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, displayWidth, displayHeight);
        ctx.fillStyle = '#D4AF37';
        ctx.font = 'bold 72px FZXIANGSU12';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(mainTitle, displayWidth / 2, displayHeight / 2);
      });
=======
  const drawTitleCanvas = () => {
    const height = 160;
    const ctx = Taro.createCanvasContext("mainTitleCanvas");
    ctx.clearRect(0, 0, canvasWidth, height);

    const gradient = ctx.createLinearGradient(0, 0, canvasWidth, 0);
    gradient.addColorStop(0, "#F6E7C5");
    gradient.addColorStop(0.5, "#D4AF37");
    gradient.addColorStop(1, "#8FE6D3");

    ctx.save();
    ctx.translate(canvasWidth / 2, height * 0.6);
    const radius = Math.min(canvasWidth * 0.32, 210);
    const startAngle = -((mainTitle.length - 1) * 0.12);

    for (let i = 0; i < mainTitle.length; i++) {
      const char = mainTitle[i];
      const angle = startAngle + i * 0.24;
      const x = radius * Math.sin(angle);
      const y = -radius * Math.cos(angle);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.setFontSize(40);
      // @ts-ignore
      ctx.font = "bold 40px FZXIANGSU12";
      ctx.setFillStyle(gradient as any);
      ctx.setTextAlign("center");
      ctx.setTextBaseline("middle");
      ctx.fillText(char, 0, 0);
      ctx.restore();
    }
    ctx.restore();

    ctx.beginPath();
    ctx.setLineWidth(3);
    ctx.setStrokeStyle("rgba(212,175,55,0.65)");
    ctx.arc(canvasWidth / 2, height * 0.72, radius * 0.8, Math.PI * 0.9, Math.PI * 0.1, false);
    ctx.stroke();

    ctx.draw();
>>>>>>> theirs
  };

  // 跳转到抽卡页面
  function handleStart() {
    Taro.vibrateShort();
    Taro.navigateTo({
      url: '/pages/draw-card/index',
    });
  }

  return (
    <View
      className="relative overflow-hidden"
    >
      <Image
        src={'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/bg-gpt.webp'}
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
        <View 
          className="text-center mb-20 mt-40"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(-30px)',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
          }}
        >
          <Canvas
            id="mainTitleCanvas"
<<<<<<< ours
            canvasId="mainTitleCanvas"
            type="2d"
=======
>>>>>>> theirs
            style={{
              fontFamily: 'FZXIANGSU12, serif',
              fontSize: '48px',
              backgroundImage: 'linear-gradient(120deg, #F6E7C5, #D4AF37, #8FE6D3)',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              textShadow: '0 3px 10px rgba(212, 175, 55, 0.35), 0 1px 3px rgba(0, 0, 0, 0.25)',
              letterSpacing: '2px',
            }}
          >
            定制你的圣诞气味
          </Text>
          <Text
            className="block"
            style={{
              fontFamily: 'FZXIANGSU12, serif',
              color: '#D4AF37',
              fontSize: '20px',
              textShadow: '0 2px 6px rgba(212, 175, 55, 0.3), 0 1px 2px rgba(0, 0, 0, 0.2)',
              letterSpacing: '1px',
              transition: 'opacity 0.8s ease-out 0.3s, transform 0.8s ease-out 0.3s',
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(-20px)',
            }}
          >
            香氛塔罗·命运指引
          </Text>
        </View>

        {/* 立即开始按钮 */}
        <View 
          className="absolute bottom-32 left-0 right-0 flex justify-center mt-12"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.9)',
            transition: 'opacity 0.8s ease-out 0.6s, transform 0.8s ease-out 0.6s',
          }}
        >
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
            开启
          </Button>
        </View>

        {/* 底部注释 */}
        <View 
          className="absolute bottom-16 left-0 right-0 flex justify-center"
          style={{
            opacity: isVisible ? 0.9 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.8s ease-out 0.9s, transform 0.8s ease-out 0.9s',
          }}
        >
          <Text
            className="block text-center"
            style={{
              fontFamily: 'Silver Garden, serif',
              color: '#D4AF37',
              fontSize: '18px',
              textShadow: '0 2px 6px rgba(212, 175, 55, 0.3), 0 1px 2px rgba(0, 0, 0, 0.2)',
              letterSpacing: '0.5px',
            }}
          >
            让香气揭示你的专属运势
          </Text>
        </View>

      </View>
    </View>
  );
}
