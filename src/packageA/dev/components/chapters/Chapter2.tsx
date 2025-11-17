import { View, Text } from "@tarojs/components";
import { useState, useMemo, useEffect, useCallback } from "react";
import ChapterContain from "./ChapterContain";
import { Slider } from "@tarojs/components";

interface Chapter2Props {
  onComplete: (data: any) => void;
  data?: any;
  onAnswerRecord?: (
    questionId: string,
    question: string,
    answer: string,
    selectedOption: string
  ) => void;
}

const question = {
  id: 2,
  title: "你理想中的香气更偏向：",
  options: {
    left: "内敛柔和",
    right: "浓烈张扬",
  },
};

// 颜色配置
const COLORS = {
  left: { r: 37, g: 99, b: 235 }, // 深蓝色
  right: { r: 219, g: 39, b: 119 }, // 玫红色
};

// 背景位置配置类型
interface BackgroundPosition {
  top: string;
  background: string;
}

// 左侧位置配置（滑块值为0时）
const LEFT_POSITIONS: BackgroundPosition[] = [
  {
    top: "20px",
    background: "rgba(51, 183, 255, 0.8)",
  },
  {
    top: "287px",
    background: "rgba(62, 216, 255, 0.8)",
  },
  {
    top: "505px",
    background: "rgba(0, 51, 255, 0.8)",
  },
];

// 右侧位置配置（滑块值为100时）
const RIGHT_POSITIONS: BackgroundPosition[] = [
  {
    top: "20px",
    background: "rgba(255, 200, 141, 0.8)",
  },
  {
    top: "108px",
    background: "rgba(255, 144, 146, 0.8)",
  },
  {
    top: "153px",
    background: "rgba(160, 44, 255, 0.8)",
  },
];

export default function Chapter2({
  onComplete,
  data,
  onAnswerRecord,
}: Chapter2Props) {
  const [sliderValue, setSliderValue] = useState<number>(
    data !== undefined ? data : 50
  );
  const [swipeStartY, setSwipeStartY] = useState<number | null>(null);
  const [hasCompleted, setHasCompleted] = useState(false);
  const [backgroundRelativePosition, setBackgroundRelativePosition] =
    useState<BackgroundPosition[]>(LEFT_POSITIONS);

  // 使用 useMemo 缓存颜色计算结果
  const colors = useMemo(() => {
    const ratio = sliderValue / 100;
    const r = Math.round(
      COLORS.left.r + (COLORS.right.r - COLORS.left.r) * ratio
    );
    const g = Math.round(
      COLORS.left.g + (COLORS.right.g - COLORS.left.g) * ratio
    );
    const b = Math.round(
      COLORS.left.b + (COLORS.right.b - COLORS.left.b) * ratio
    );

    return {
      background: `rgba(${r}, ${g}, ${b}, 0.3)`,
      border: `rgba(${r}, ${g}, ${b}, 0.8)`,
      activeColor: `rgb(${r}, ${g}, ${b})`,
    };
  }, [sliderValue]);

  // Slider拖动中实时更新（这个会在拖动过程中持续触发）
  const handleSliderChanging = (e: any) => {
    setSliderValue(e.detail.value);
  };

  // Slider拖动完成
  const handleSliderChange = (e: any) => {
    setSliderValue(e.detail.value);
  };

  // 简化的滑动处理
  const handleSwipe = (e: any) => {
    const touch = e.touches?.[0] || e.detail;
    if (!touch) return;

    const currentY = touch.clientY || touch.y;

    if (swipeStartY === null) {
      setSwipeStartY(currentY);
      return;
    }

    const deltaY = currentY - swipeStartY;
    if (deltaY < -50) {
      handleNextQuestion();
    }
  };

  const handleSwipeEnd = () => {
    setSwipeStartY(null);
  };

  const handleNextQuestion = () => {
    // 防止重复调用
    if (hasCompleted) return;

    setHasCompleted(true);

    if (onAnswerRecord) {
      const answer =
        sliderValue <= 50 ? question.options.left : question.options.right;
      onAnswerRecord(
        `chapter2_${question.id}`,
        question.title,
        answer,
        `滑块值: ${sliderValue}%`
      );
    }
    onComplete({ [question.id]: sliderValue });
  };

  // 点击左侧文字，滑块跳转到0
  const handleLeftClick = () => {
    setSliderValue(0);
  };

  // 点击右侧文字，滑块跳转到100
  const handleRightClick = () => {
    setSliderValue(100);
  };

  // 解析 rgba 颜色字符串
  function parseRgba(rgbaString: string): {
    r: number;
    g: number;
    b: number;
    a: number;
  } {
    const match = rgbaString.match(
      /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/
    );
    if (!match) {
      return { r: 0, g: 0, b: 0, a: 0.8 };
    }
    return {
      r: parseInt(match[1], 10),
      g: parseInt(match[2], 10),
      b: parseInt(match[3], 10),
      a: match[4] ? parseFloat(match[4]) : 0.8,
    };
  }

  // 解析位置字符串（px）
  function parsePosition(position: string | undefined): number {
    if (!position) return 0;
    const match = position.match(/(\d+(?:\.\d+)?)px/);
    return match ? parseFloat(match[1]) : 0;
  }

  // 格式化位置字符串
  function formatPosition(value: number): string {
    return `${Math.round(value)}px`;
  }

  // 格式化 rgba 颜色字符串
  function formatRgba(r: number, g: number, b: number, a: number): string {
    return `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(
      b
    )}, ${a.toFixed(2)})`;
  }

  // 动态更新背景位置和颜色
  const updateBackgroundPositions = useCallback(
    (value: number) => {
      const ratio = value / 100; // 0-1 之间的比例

      // 更新左侧位置状态
      const updatedLeftPositions: BackgroundPosition[] = LEFT_POSITIONS.map(
        (leftPos, index) => {
          const rightPos = RIGHT_POSITIONS[index];
          const leftColor = parseRgba(leftPos.background);
          const rightColor = parseRgba(rightPos.background);

          // 插值计算颜色
          const interpolatedColor = {
            r: leftColor.r + (rightColor.r - leftColor.r) * ratio,
            g: leftColor.g + (rightColor.g - leftColor.g) * ratio,
            b: leftColor.b + (rightColor.b - leftColor.b) * ratio,
            a: leftColor.a + (rightColor.a - leftColor.a) * ratio,
          };

          // 插值计算位置
        const result: BackgroundPosition = {
          top: leftPos.top,
          background: formatRgba(
            interpolatedColor.r,
            interpolatedColor.g,
            interpolatedColor.b,
            interpolatedColor.a
          ),
        };

        const leftTop = parsePosition(leftPos.top);
        const rightTop = parsePosition(rightPos.top);
        const interpolatedTop = leftTop + (rightTop - leftTop) * ratio;
        result.top = formatPosition(interpolatedTop);

          return result;
        }
      );

      setBackgroundRelativePosition(updatedLeftPositions);
    },
    [setBackgroundRelativePosition]
  );

  // 当滑块值变化时，更新背景位置和颜色
  useEffect(() => {
    updateBackgroundPositions(sliderValue);
  }, [sliderValue, updateBackgroundPositions]);


  return (
    <ChapterContain
      className="relative overflow-hidden"
      onTouchStart={handleSwipe}
      onTouchMove={handleSwipe}
      onTouchEnd={handleSwipeEnd}
    >

      {/* 背景圆形 */}
      <View
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 0 }}
      >
        <View
          className=" left-1/2 -translate-x-1/2 rounded-full blur-3xl"
          style={{
            position: "absolute",
            top: backgroundRelativePosition[0].top,
            height: "682px",
            width: "682px",
            background: backgroundRelativePosition[0].background,
            filter: "blur(56px)",
          }}
        />
        <View
          className=" left-1/2 -translate-x-1/2 rounded-full blur-2xl"
          style={{
            position: "absolute",
            height: "414px",
            width: "414px",
            top: backgroundRelativePosition[1].top,
            background: backgroundRelativePosition[1].background,
            filter: "blur(56px)",
          }}
        />
        <View
          className=" left-1/2 -translate-x-1/2 rounded-full blur-xl"
          style={{
            position: "absolute",
            height: "150px",
            width: "150px",
            top: backgroundRelativePosition[2].top,
            background: backgroundRelativePosition[2].background,
            filter: "blur(56px)",
          }}
        />
      </View>

      {/* 标题 */}
      <View
        className="space-y-4 flex flex-col items-start relative"
        style={{ zIndex: 1 }}
      >
        <Text className="text-center text-sm font-medium text-black">2/4</Text>
        <Text className="text-left text-5xl font-bold text-black leading-tight">
          {question.title}
        </Text>
      </View>

      {/* 滑块组件 */}
      <View
        className="flex-1 flex flex-col justify-center items-center px-8 relative"
        style={{ zIndex: 1 }}
      >
        <View className="w-full flex justify-center items-center">
          {/* 使用Taro Slider组件 
					    - blockSize: 滑柄大小（滑块按钮的尺寸，单位rpx）
					    - 注意：微信小程序Slider组件的滑轨厚度是固定的(2px)，无法通过属性或样式修改
					    - 如需自定义滑轨厚度，需要自己实现一个自定义Slider组件
					*/}
          <Slider
            value={sliderValue}
            min={0}
            max={100}
            step={1}
            showValue={false}
            activeColor={colors.activeColor}
            backgroundColor="transparent"
            blockSize={28}
            onChanging={handleSliderChanging}
            onChange={handleSliderChange}
            className="w-full h-2"
          />
        </View>

        {/* 标签 */}
        <View className="flex justify-between w-full max-w-xs mt-8">
          <Text
            className="text-lg text-black font-medium cursor-pointer active:opacity-70"
            onClick={handleLeftClick}
          >
            {question.options.left}
          </Text>
          <Text
            className="text-lg text-black font-medium cursor-pointer active:opacity-70"
            onClick={handleRightClick}
          >
            {question.options.right}
          </Text>
        </View>
      </View>

      {/* 导航提示 */}
      <View
        className="flex flex-col items-center pb-8 relative"
        style={{ zIndex: 1 }}
      >
        <Text className="text-base text-black">向上滑动继续</Text>
        <View className="flex flex-col items-center space-y-1 animate-bounce">
          <Text className="text-2xl text-black">↑</Text>
        </View>
      </View>
    </ChapterContain>
  );
}
