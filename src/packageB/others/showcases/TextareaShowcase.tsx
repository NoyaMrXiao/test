import { View, Text } from "@tarojs/components";
import { Textarea } from "@/components/ui/Textarea";
import { useState } from "react";

interface TextareaShowcaseProps {
  onBack: () => void;
}

export function TextareaShowcase({ onBack }: TextareaShowcaseProps) {
  const [value1, setValue1] = useState("");
  const [value2, setValue2] = useState("");
  const [errorValue, setErrorValue] = useState("");
  const [feedbackValue, setFeedbackValue] = useState("");
  const [autoHeightValue, setAutoHeightValue] = useState("");
  const [error, setError] = useState("");

  // 处理反馈输入
  const handleFeedbackInput = (e) => {
    const newValue = e.detail.value;
    setFeedbackValue(newValue);
    
    if (newValue.length > 0 && newValue.length < 10) {
      setError("至少输入 10 个字符");
    } else {
      setError("");
    }
  };

  return (
    <View className="min-h-screen bg-gray-50">
      {/* 返回按钮 */}
      <View className="px-6 pt-4 pb-2 bg-white">
        <View 
          className="inline-flex flex-row items-center gap-2 px-3 py-2 rounded-full bg-gray-50 active:bg-gray-100 transition-all"
          onClick={onBack}
        >
          <Text className="text-lg text-gray-700">‹</Text>
          <Text className="text-sm text-gray-700 font-medium">返回</Text>
        </View>
      </View>

      <View className="px-6 py-6 space-y-6">
        {/* 不同样式 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900 flex items-center gap-2">
            <Text className="text-2xl">📦</Text> 不同样式
          </Text>
          <View className="space-y-4">
            <Textarea 
              variant="outlined" 
              placeholder="Outlined (默认)" 
              value={value1} 
              onInput={(e) => setValue1(e.detail.value)} 
            />
            <Textarea 
              variant="rounded" 
              placeholder="Rounded" 
            />
            <Textarea 
              variant="filled" 
              placeholder="Filled" 
            />
            <Textarea 
              variant="underline" 
              placeholder="Underline" 
            />
            <Textarea 
              variant="minimal" 
              placeholder="Minimal" 
            />
          </View>
        </View>

        {/* 不同尺寸 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">📏 不同尺寸</Text>
          <View className="space-y-4">
            <Textarea 
              size="sm" 
              label="Small（高度 100px）"
              placeholder="Small 尺寸 - 更小的文本和高度" 
            />
            <Textarea 
              size="md" 
              label="Medium（高度 140px，默认）"
              placeholder="Medium 尺寸 - 标准的文本和高度" 
            />
            <Textarea 
              size="lg" 
              label="Large（高度 180px）"
              placeholder="Large 尺寸 - 更大的文本和高度" 
            />
          </View>
        </View>

        {/* 带标签 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">🏷️ 带标签</Text>
          <View className="space-y-4">
            <Textarea 
              label="个人简介" 
              placeholder="请输入您的个人简介..." 
            />
            <Textarea 
              label="备注信息" 
              placeholder="输入备注内容..." 
              variant="filled"
            />
          </View>
        </View>

        {/* 字符计数 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">🔢 字符计数</Text>
          <View className="space-y-4">
            <Textarea
              label="留言（不限制长度）"
              placeholder="输入您的留言..."
              showCount
              value={value2}
              onInput={(e) => setValue2(e.detail.value)}
            />
            <Textarea
              label="短信息（最多100字）"
              placeholder="最多输入100个字符..."
              showCount
              maxlength={100}
            />
            <Textarea
              label="评论（最多200字）"
              placeholder="发表您的评论..."
              showCount
              maxlength={200}
              variant="rounded"
            />
          </View>
        </View>

        {/* 自适应高度 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">📐 自适应高度</Text>
          <View className="space-y-4">
            <Textarea
              label="自动调整高度"
              placeholder="输入内容会自动调整高度..."
              autoHeight
              value={autoHeightValue}
              onInput={(e) => setAutoHeightValue(e.detail.value)}
            />
            <Text className="text-xs text-gray-400 block">
              💡 随着输入内容增加，文本域高度会自动增长
            </Text>
          </View>
        </View>

        {/* 固定高度 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">📏 固定高度</Text>
          <View className="space-y-4">
            <Textarea
              label="固定 120px"
              placeholder="这是一个固定高度的文本域..."
              minHeight={120}
            />
            <Textarea
              label="固定 180px"
              placeholder="更大的文本域..."
              minHeight={180}
              variant="filled"
            />
          </View>
        </View>

        {/* 错误状态 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">⚠️ 错误状态</Text>
          <View className="space-y-4">
            <Textarea 
              label="反馈内容" 
              placeholder="请输入您的反馈..." 
              error="内容不能少于 10 个字符" 
              value={errorValue} 
              onInput={(e) => setErrorValue(e.detail.value)} 
            />
            <Textarea 
              label="详细描述" 
              placeholder="请详细描述问题..." 
              error="此字段为必填项" 
              variant="outlined" 
              showCount
              maxlength={300}
            />
          </View>
        </View>

        {/* 禁用状态 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">🚫 禁用状态</Text>
          <View className="space-y-4">
            <Textarea 
              placeholder="禁用的文本域" 
              disabled 
              value="这是不可编辑的内容"
            />
            <Textarea 
              label="已锁定字段" 
              placeholder="无法编辑" 
              disabled 
              variant="outlined" 
            />
          </View>
        </View>

        {/* 实际应用示例 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">🎯 实际应用示例</Text>
          <View className="space-y-4">
            <Textarea
              label="用户反馈"
              placeholder="请输入您的宝贵意见和建议..."
              error={error}
              showCount
              maxlength={500}
              minHeight={150}
              value={feedbackValue}
              onInput={handleFeedbackInput}
            />
            <Textarea
              label="商品评价"
              placeholder="分享您的使用体验..."
              showCount
              maxlength={300}
              variant="filled"
              size="lg"
            />
            <Textarea
              label="问题描述"
              placeholder="详细描述您遇到的问题，以便我们更好地帮助您..."
              autoHeight
              variant="rounded"
            />
          </View>
        </View>

        {/* 组合示例 - 完整表单 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">💼 完整表单示例</Text>
          <View className="space-y-4">
            <View className="space-y-3">
              <Textarea
                label="标题"
                placeholder="请输入标题..."
                variant="outlined"
                size="sm"
                maxlength={50}
                showCount
              />
              <Textarea
                label="正文内容"
                placeholder="请输入正文内容..."
                variant="outlined"
                minHeight={200}
                maxlength={1000}
                showCount
              />
              <Textarea
                label="补充说明（选填）"
                placeholder="如有需要，可以添加补充说明..."
                variant="filled"
                size="sm"
              />
            </View>
          </View>
        </View>

        {/* 底部间距 */}
        <View className="h-20" />
      </View>
    </View>
  );
}

