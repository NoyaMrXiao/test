import { View, Text } from "@tarojs/components";
import { Input } from "@/components/ui/Input";
import { useState } from "react";

interface InputShowcaseProps {
  onBack: () => void;
}

export function InputShowcase({ onBack }: InputShowcaseProps) {
  const [value1, setValue1] = useState("");
  const [value2, setValue2] = useState("");
  const [errorValue, setErrorValue] = useState("");

  // 图标组件
  const SearchIcon = () => (
    <View className="w-4 h-4 rounded-full border-2 border-solid border-current relative">
      <View className="absolute -right-1 -bottom-1 w-2 h-0.5 bg-current rotate-45" />
    </View>
  );

  const EmailIcon = () => (
    <View className="w-5 h-4 border-2 border-solid border-current rounded-sm relative">
      <View className="absolute top-0 left-0 right-0 h-0 border-solid border-current" 
        style={{ borderTopWidth: '2px', borderLeftWidth: '6px', borderRightWidth: '6px', borderStyle: 'solid', borderBottomColor: 'transparent' }} />
    </View>
  );

  const ClearIcon = () => (
    <View className="w-4 h-4 rounded-full bg-gray-400 flex items-center justify-center relative">
      <Text className="text-white text-xs font-bold">×</Text>
    </View>
  );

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
            <Input variant="rounded" placeholder="Rounded (默认)" value={value1} onInput={(e) => setValue1(e.detail.value)} />
            <Input variant="outlined" placeholder="Outlined" />
            <Input variant="filled" placeholder="Filled" />
            <Input variant="underline" placeholder="Underline" />
            <Input variant="minimal" placeholder="Minimal" />
          </View>
        </View>

        {/* 不同尺寸 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">📏 不同尺寸</Text>
          <View className="space-y-4">
            <Input size="sm" placeholder="Small" />
            <Input size="md" placeholder="Medium (默认)" />
            <Input size="lg" placeholder="Large" />
          </View>
        </View>

        {/* 带标签 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">🏷️ 带标签</Text>
          <View className="space-y-4">
            <Input label="用户名" placeholder="请输入用户名" />
            <Input label="邮箱地址" placeholder="example@email.com" />
          </View>
        </View>

        {/* 带图标 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">🎨 带图标</Text>
          <View className="space-y-4">
            <Input leftIcon={<SearchIcon />} placeholder="搜索..." />
            <Input leftIcon={<EmailIcon />} placeholder="输入邮箱" variant="outlined" />
            <Input placeholder="可清除的输入框" rightIcon={value2 ? <ClearIcon /> : null} value={value2} onInput={(e) => setValue2(e.detail.value)} />
            <Input leftIcon={<SearchIcon />} rightIcon={<ClearIcon />} placeholder="左右都有图标" />
          </View>
        </View>

        {/* 错误状态 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">⚠️ 错误状态</Text>
          <View className="space-y-4">
            <Input label="邮箱" placeholder="输入邮箱" error="邮箱格式不正确" value={errorValue} onInput={(e) => setErrorValue(e.detail.value)} />
            <Input label="密码" placeholder="输入密码" error="密码至少需要8个字符" variant="outlined" />
            <Input leftIcon={<EmailIcon />} placeholder="带图标的错误状态" error="此字段为必填项" />
          </View>
        </View>

        {/* 禁用状态 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">🚫 禁用状态</Text>
          <View className="space-y-4">
            <Input placeholder="禁用的输入框" disabled />
            <Input label="禁用字段" placeholder="无法编辑" disabled variant="outlined" />
          </View>
        </View>

        {/* 实际应用示例 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">🎯 实际应用示例</Text>
          <View className="space-y-4">
            <Input label="搜索商品" leftIcon={<SearchIcon />} placeholder="输入关键词搜索..." size="lg" />
            <Input label="联系邮箱" leftIcon={<EmailIcon />} placeholder="your@email.com" variant="outlined" />
            <Input label="备注信息" placeholder="选填，最多100字" variant="filled" size="sm" />
          </View>
        </View>

        <View className="h-20" />
      </View>
    </View>
  );
}

