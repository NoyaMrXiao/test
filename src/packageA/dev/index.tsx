import { View } from "@tarojs/components";
import { useState, useEffect, useRef } from "react";
import {
  ScanLoading,
  TestChapters,
  ResultLoading,
  CustomName,
} from "./components";
import Taro from "@tarojs/taro";
import { trackEvent } from "@/business/actions/api";
import { keepQuestionnaireAlive, startQuestionnaire } from "@/business/actions/api_ll";
import { ExperienceChoice } from "./components";
import { getCache } from "@/business/actions/qrcode";
import { useScanQrcode } from "@/hooks";

export type StepType =
  | "scan-loading"
  | "test-entry"
  | "test-chapters"
  | "result-loading"
  | "custom-name"
  | "result-display";

// 答题结果类型定义
export interface AnswerResult {
  questionId: string;
  question: string;
  answer: string;
  selectedOption: string;
  timestamp: number;
}

// 体验类型
export type ExperienceType = "onsite" | "online";

// 测试数据接口
export interface TestResult {
  answers: AnswerResult[];
  startTime: number;
  endTime?: number;
  totalQuestions: number;
  completedQuestions: number;
  userName?: string;
  experienceType?: ExperienceType;
}

export interface IFormula {
  name: string;
  nameEn: string;
  type: string;
  lastingTime: string;
  description: string;
  image: string;
  topNotes: string;
  topNotesDescription: string;
  middleNotes: string;
  middleNotesDescription: string;
  baseNotes: string;
  baseNotesDescription: string;
}

export interface IResultData {
  id: string;
  warmth: number;
  mystery: number;
  vitality: number;
  healing: number;
  personality: string;
  personalityDescription: string;
  formula: IFormula;
  remainingUses?: number;
  usageCount?: number;
}

const EXPERIENCE_TYPE_CACHE_KEY = "experience_type";
const EXPERIENCE_TYPE_EXPIRE_TIME = 15 * 60 * 1000; // 15分钟（毫秒）

export default function Dev() {
  // 状态管理
  const [currentStep, setCurrentStep] = useState<StepType>("scan-loading");
  const [testData, setTestData] = useState<any>(null);
  const [customName, setCustomName] = useState<string>("");
  const [experienceType, setExperienceType] = useState<ExperienceType | null>(
    null
  );
  const [stepStartTime, setStepStartTime] = useState<number>(Date.now());
  const [cachedVideoPath, setCachedVideoPath] = useState<string | null>(null);
  const keepAliveSentRef = useRef(false);
  const { qrcodeId, scanQrcode, loadQrcodeFromCache } = useScanQrcode();

  // 从缓存中加载体验类型
  useEffect(() => {
    const cachedType = getCache<ExperienceType>(EXPERIENCE_TYPE_CACHE_KEY);
    if (cachedType) {
      setExperienceType(cachedType);
      console.log("📦 从缓存加载体验类型:", cachedType);
    }
  }, []);

  // 答题结果记录
  const [testResult, setTestResult] = useState<TestResult>({
    answers: [],
    startTime: Date.now(),
    totalQuestions: 0,
    completedQuestions: 0,
  });

  // 预加载视频文件
  useEffect(() => {
    const videoUrl =
      "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/loading.mp4";
    const cacheKey = "loading_video_path";

    // 先检查本地缓存
    const cachedPath = Taro.getStorageSync(cacheKey);
    if (cachedPath) {
      console.log("使用缓存的视频路径:", cachedPath);
      setCachedVideoPath(cachedPath);
      return;
    }

    // 开始下载视频
    console.log("开始预加载视频:", videoUrl);
    Taro.downloadFile({
      url: videoUrl,
      success: (res) => {
        if (res.statusCode === 200) {
          console.log("视频下载成功:", res.tempFilePath);
          // 保存到本地存储
          Taro.setStorageSync(cacheKey, res.tempFilePath);
          setCachedVideoPath(res.tempFilePath);
        } else {
          console.warn("视频下载失败，状态码:", res.statusCode);
          // 下载失败时使用原始URL
          setCachedVideoPath(videoUrl);
        }
      },
      fail: (err) => {
        console.error("视频下载失败:", err);
        // 下载失败时使用原始URL
        setCachedVideoPath(videoUrl);
      },
    });
  }, []);

  const handleExperienceChoice = (type: "onsite" | "online") => {
    if (type === "onsite") {
      trackEvent('点击线下')
      startQuestionnaire().then((res) => {
        if (res) {
          handleStepChange("test-chapters", type);
        } else {
          scanQrcode(
            {
              pagePath: "/packageA/dev/components/ExperienceChoice",
              elementId: "experience_choice_scan_qrcode",
              eventProperties: {
                type: "onsite",
              },
            },
            {
              urlParamName: "id",
              autoSaveToCache: true,
              cacheKey: "qrCodeId",
            },
            () => {
              startQuestionnaire().then((res) => {
                handleStepChange("test-chapters", type);
              });
            }
          );
        }
      });
    } else {
      trackEvent('点击在线')
      handleStepChange("test-chapters", type);
    }
  };

  // 记录单个答案
  const recordAnswer = (
    questionId: string,
    question: string,
    answer: string,
    selectedOption: string
  ) => {
    const newAnswer: AnswerResult = {
      questionId,
      question,
      answer,
      selectedOption,
      timestamp: Date.now(),
    };

    setTestResult((prev) => ({
      ...prev,
      answers: [...prev.answers, newAnswer],
      completedQuestions: prev.completedQuestions + 1,
    }));

    console.log("记录答案:", newAnswer);
  };

  // 开始测试
  const startTest = (totalQuestions: number) => {
    const startTime = Date.now();
    setTestResult((prev) => ({
      ...prev,
      startTime,
      totalQuestions,
      completedQuestions: 0,
      answers: [],
      experienceType: experienceType || undefined,
    }));
    // 记录开始测试日志
    trackEvent("点击开始测试", {
      pagePath: "/pages/dev/index",
      eventProperties: {
        total_questions: totalQuestions,
        test_start_time: new Date(startTime).toISOString(),
        entry_method: "direct",
        experience_type: experienceType || "unknown",
      },
    });

    console.log("开始测试，总题数:", totalQuestions);
  };

  // 完成测试
  const completeTest = () => {
    const endTime = Date.now();
    const totalDuration = endTime - testResult.startTime;

    setTestResult((prev) => ({
      ...prev,
      endTime,
    }));

    // 记录完成测试日志
    trackEvent("完成测试", {
      pagePath: "/pages/dev/index",
      eventProperties: {
        total_duration_ms: totalDuration,
        total_duration_seconds: Math.round(totalDuration / 1000),
        total_questions: testResult.totalQuestions,
        completed_questions: testResult.completedQuestions,
        completion_rate:
          (
            (testResult.completedQuestions / testResult.totalQuestions) *
            100
          ).toFixed(1) + "%",
        test_start_time: new Date(testResult.startTime).toISOString(),
        test_end_time: new Date(endTime).toISOString(),
        average_time_per_question: Math.round(
          totalDuration / testResult.completedQuestions
        ),
        experience_type: experienceType || "unknown",
      },
    });

    console.log("测试完成，总用时:", totalDuration, "ms");
  };

  // 记录用户姓名
  const recordUserName = (name: string) => {
    setTestResult((prev) => ({
      ...prev,
      userName: name,
    }));

    // 记录用户姓名日志
    trackEvent("记录用户姓名", {
      pagePath: "/pages/dev/index",
      eventProperties: {
        user_name: name,
        name_length: name.length,
        record_time: new Date().toISOString(),
        test_progress:
          testResult.completedQuestions > 0 ? "completed" : "not_started",
      },
    });

    console.log("记录用户姓名:", name);
  };

  const handleStepChange = (step: StepType, data?: any) => {
    // 记录步骤切换日志
    const previousStep = currentStep;
    const stepDuration = Date.now() - stepStartTime;

    // 处理体验类型选择
    if (data && (data === "onsite" || data === "online")) {
      setExperienceType(data);
      // 保存到 localStorage（使用自定义过期时间）
      try {
        const record = {
          value: data,
          expire: Date.now() + EXPERIENCE_TYPE_EXPIRE_TIME,
        };
        Taro.setStorageSync(EXPERIENCE_TYPE_CACHE_KEY, record);
        console.log("💾 保存体验类型到缓存:", data);
      } catch (error) {
        console.error("保存体验类型到缓存失败:", error);
      }
      // 记录体验类型选择日志
      trackEvent("选择体验类型", {
        pagePath: "/pages/dev/index",
        eventProperties: {
          experience_type: data,
          experience_type_name: data === "onsite" ? "现场体验" : "线上体验",
          selection_time: new Date().toISOString(),
        },
      });
      console.log("✅ 记录体验类型:", data);
    }

    if (previousStep !== "scan-loading") {
      // 根据步骤类型生成具体的事件名称
      let eventName = "测试步骤切换";
      if (step === "test-entry") {
        eventName = "进入测试入口";
      } else if (step === "test-chapters") {
        // 获取当前题目信息
        let questionInfo = "";
        // 从testData中获取当前章节信息，或者从testResult中推断
        const currentChapter =
          testData?.currentChapter || testResult.completedQuestions + 1 || 1;

        const chapterNames = ["第一题", "第二题", "第三题", "第四题", "第五题"];
        const chapterIndex = Math.min(
          currentChapter - 1,
          chapterNames.length - 1
        );
        if (chapterIndex >= 0) {
          questionInfo = `-${chapterNames[chapterIndex]}`;
        }
        eventName = `开始答题测试${questionInfo}`;
      } else if (step === "custom-name") {
        eventName = "填写用户姓名";
      } else if (step === "result-loading") {
        eventName = "生成测试结果";
      } else if (step === "result-display") {
        eventName = "显示测试结果";
      }

      trackEvent(eventName, {
        pagePath: "/pages/dev/index",
        eventProperties: {
          // 环境信息
          environment: process.env.NODE_ENV || "unknown",
          platform: process.env.TARO_ENV || "unknown",

          // 步骤信息
          from_step: previousStep,
          to_step: step,
          step_duration_ms: stepDuration,
          step_start_time: new Date(stepStartTime).toISOString(),
          step_end_time: new Date().toISOString(),

          // 题目信息
          total_questions: testResult.totalQuestions,
          completed_questions: testResult.completedQuestions,
          test_progress:
            testResult.totalQuestions > 0
              ? `${testResult.completedQuestions}/${testResult.totalQuestions}`
              : "0/0",
          current_chapter:
            testData?.currentChapter ||
            testResult.completedQuestions + 1 ||
            "unknown",

          // 用户信息
          user_name: testResult.userName || "anonymous",
          entry_method: "direct",
          experience_type: experienceType || "unknown",
        },
      });
    }

    // 重置步骤开始时间
    setStepStartTime(Date.now());
    setCurrentStep(step);

    if (data) {
      if (step === "test-chapters") {
        // 只有当 data 是对象时才设置 testData（体验类型是字符串，不应该设置 testData）
        if (typeof data === "object" && data !== null) {
          setTestData(data);
          console.log("📊 设置测试数据:", data);
          // 如果data包含题目信息，初始化测试
          if (data.totalQuestions) {
            startTest(data.totalQuestions);
          }
        } else {
          // 如果是体验类型字符串，只初始化空的 testData 对象
          setTestData({});
          console.log("📊 初始化测试数据，体验类型:", data);
        }
      } else if (step === "custom-name") {
        setCustomName(data);
        // 记录用户姓名
        recordUserName(data);
        console.log("👤 设置用户姓名:", data);
      } else if (step === "result-loading") {
        // 处理从custom-name传递过来的姓名数据
        setCustomName(data);
        recordUserName(data);
        console.log("🔄 跳转到结果加载页面，用户姓名:", data);
        console.log("🔍 当前testData状态:", testData);
      } else if (step === "result-display") {
        // 处理API返回的结果数据
        if (data && typeof data === "object") {
          // 确保数据格式正确
          completeTest();

          // 跳转到配方详情页面
          console.log("🎯 准备跳转到配方详情页面", data);
        } else {
          console.warn("API返回的数据格式不正确:", data);
          // 测试完成，记录结束时间
          completeTest();
        }
      }
    }
  };

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;

    const triggerKeepAlive = async () => {
      if (!testResult.startTime) {
        return;
      }
      const elapsed = Date.now() - testResult.startTime;
      if (elapsed >= 150000 && !keepAliveSentRef.current) {
        keepAliveSentRef.current = true;
        try {
          await keepQuestionnaireAlive(false);
        } catch (error: any) {
          const statusCode =
            error?.statusCode || error?.data?.code || error?.code;
          const message: string = error?.message || "";
          if (statusCode === 500 || message.includes("500")) {
            Taro.showToast({ title: "系统繁忙，请重新开始", icon: "none" });
            setTimeout(() => {
              Taro.redirectTo({ url: "/pages/index/index" });
            }, 500);
          }
        }
      }
    };

    if (currentStep === "test-chapters") {
      keepAliveSentRef.current = false;
      timer = setInterval(() => {
        void triggerKeepAlive();
      }, 10000);
    } else {
      if (!keepAliveSentRef.current) {
        void triggerKeepAlive();
      }
    }

    return () => {
      if (timer) {
        clearInterval(timer);
      }
    };
  }, [currentStep, testResult.startTime]);

  const renderCurrentStep = () => {
    switch (currentStep) {
      case "scan-loading":
        return <ExperienceChoice onSelect={handleExperienceChoice} />;
      case "test-chapters":
        return (
          <TestChapters
            experienceType={experienceType}
            testData={testData}
            onComplete={(data) => handleStepChange("custom-name", data)}
            onAnswerRecord={recordAnswer}
          />
        );
      case "result-loading":
        // 构建完整的测试数据，确保包含 answers
        const finalTestData = testData?.answers 
          ? testData 
          : {
              answers: testResult.answers || [],
              startTime: testResult.startTime || testData?.startTime || Date.now(),
              endTime: testResult.endTime || Date.now(),
              totalQuestions: testResult.totalQuestions || testData?.totalQuestions || 0,
              completedQuestions: testResult.completedQuestions || testData?.completedQuestions || 0,
              userName: customName || testResult.userName || testData?.userName || "",
            };
        return (
          <ResultLoading
            testData={finalTestData}
            userName={customName}
            videoPath={cachedVideoPath}
          />
        );
      case "custom-name":
        return (
          <CustomName
            testData={testData}
            onComplete={(data) => {
              // 处理返回的数据结构
              const { name, testData: returnedTestData } = data;
              console.log(
                "📝 CustomName完成，姓名:",
                name,
                "测试数据:",
                returnedTestData
              );

              // 始终从testResult构建完整的测试数据，确保包含answers
              const constructedTestData = {
                answers: testResult.answers || [],
                startTime: testResult.startTime || Date.now(),
                endTime: Date.now(),
                totalQuestions: testResult.totalQuestions || 0,
                completedQuestions: testResult.completedQuestions || 0,
                userName: name,
              };
              console.log(
                "🔧 从testResult构建完整测试数据:",
                constructedTestData
              );
              console.log("📊 testResult状态:", testResult);
              setTestData(constructedTestData);

              // 跳转到结果加载页面，传递姓名数据
              handleStepChange("result-loading", name);
            }}
          />
        );
      default:
        return (
          <ScanLoading onComplete={() => handleStepChange("test-entry")} />
        );
    }
  };

  return (
    <View className="dev-page min-h-screen relative bg-white">
      {/* 主要内容区域 */}
      {renderCurrentStep()}
    </View>
  );
}
