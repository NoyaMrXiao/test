import { View } from "@tarojs/components";
import { useEffect, useState } from "react";
import Taro from "@tarojs/taro";
import { addQuestionnaireResult } from "@/business/actions/api_ll";
import { Video } from "@tarojs/components";

interface ResultLoadingProps {
  testData: any;
  userName?: string;
  videoPath?: string | null;
}

export default function ResultLoading({
  testData,
  userName,
  videoPath,
}: ResultLoadingProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);

  // 发送测试数据到API
  const sendTestDataToAPI = async () => {
    if (isLoading) return;

    setIsLoading(true);
    setError(null);

    try {
      // 检查testData是否存在
      if (!testData) {
        console.warn("⚠️  testData为null或undefined，无法发送API请求");
        setError("测试数据缺失，无法生成个性化结果");
        return;
      }

      // 构建测试数据
      const testDataToSend = {
        answers: testData.answers || [],
        startTime: testData.startTime || Date.now(),
        endTime: Date.now(),
        totalQuestions: testData.totalQuestions || 0,
        completedQuestions: testData.completedQuestions || 0,
        userName: userName || "",
      };

      console.log("📤 ResultLoading组件开始发送测试数据到API:", testDataToSend);
      console.log("🔍 原始testData:", testData);

      // 调用API获取结果
      const result = await addQuestionnaireResult(testDataToSend);

      console.log("📥 ResultLoading组件收到API结果:", result);

      setTimeout(() => {
        // 触发隐去动画
        setIsFadingOut(true);
        // 等待动画完成后跳转
        setTimeout(() => {
          Taro.redirectTo({
            url: "/packageB/product/index?id=" + result?.id.toString(),
          });
        }, 600); // 动画时长
      }, 6000);
    } catch (err) {
      console.error("❌ ResultLoading组件API请求失败:", err);
      console.error("🚨 错误详情:", {
        error: err,
        testData: testData,
        userName: userName,
      });
      setError("获取结果失败，请稍后重试");
    } finally {
      setIsLoading(false);
    }
  };
  // 组件挂载时触发显示动画
  useEffect(() => {
    setIsVisible(true);
    sendTestDataToAPI();
  }, []);

  return (
    <View className="flex min-h-screen items-center justify-center bg-white px-6 py-12">
      {/* 背景视频 */}
      <View
        className={`inset-0 -translate-y-20 z-50 h-screen flex flex-col items-center justify-center transition-opacity duration-600 ${
          isVisible && !isFadingOut
            ? "animate-fade-in"
            : isFadingOut
            ? "animate-fade-out"
            : "opacity-0"
        }`}
      >
        {/* 标题区域 */}
        <View
          className={`text-4xl font-bold text-center max-w-60 mb-8 transition-all duration-600 ${
            isVisible && !isFadingOut
              ? "animate-fade-in-up"
              : isFadingOut
              ? "animate-fade-out-down"
              : "opacity-0 translate-y-4"
          }`}
          style={{ animationDelay: "0.1s" }}
        >
          {userName || ''}
        </View>
        <View
          className={`text-xl transition-all duration-600 ${
            isVisible && !isFadingOut
              ? "animate-fade-in-up"
              : isFadingOut
              ? "animate-fade-out-down"
              : "opacity-0 translate-y-4"
          }`}
          style={{ animationDelay: "0.2s" }}
        >
          你的测试结果是
        </View>
        <View
          className={`text-xl transition-all duration-600 ${
            isVisible && !isFadingOut
              ? "animate-fade-in-up"
              : isFadingOut
              ? "animate-fade-out-down"
              : "opacity-0 translate-y-4"
          }`}
          style={{ animationDelay: "0.3s" }}
        >
          ......
        </View>
      </View>
      <View className="absolute top-0 left-0 w-screen h-screen z-10 overflow-hidden">
        <Video
          src={
            videoPath ||
            "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/loading.mp4"
          }
          autoplay={true}
          loop={true}
          controls={false}
          show-center-play-btn={false}
          show-play-btn={false}
          enable-progress-gesture={false}
          className="w-screen h-screen z-10"
          objectFit="cover"
        />
      </View>
    </View>
  );
}
