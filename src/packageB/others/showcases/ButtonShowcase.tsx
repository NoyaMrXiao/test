import { View, Text } from "@tarojs/components";
import { Button } from "@/components/ui/Button";
import { useState } from "react";

interface ButtonShowcaseProps {
  onBack: () => void;
}

export function ButtonShowcase({ onBack }: ButtonShowcaseProps) {
  const [loading, setLoading] = useState(false);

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
          <Text className="text-xl font-bold mb-5 text-gray-900">📦 不同样式</Text>
          <View className="space-y-3 flex flex-col gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="premium">Premium</Button>
            <Button variant="success">Success</Button>
            <Button variant="warning">Warning</Button>
            <Button variant="fragrance">Fragrance</Button>
            <Button variant="glass">Glass</Button>
          </View>
        </View>

        {/* 不同尺寸 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">📏 不同尺寸</Text>
          <View className="space-y-3 flex flex-col gap-3">
            <Button size="sm">Small Button</Button>
            <Button size="md">Medium Button</Button>
            <Button size="lg">Large Button</Button>
          </View>
        </View>

        {/* 加载状态 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">⏳ 加载状态</Text>
          <View className="space-y-3 flex flex-col gap-3">
            <Button loading={loading} onClick={() => {
              setLoading(true);
              setTimeout(() => setLoading(false), 2000);
            }}>
              {loading ? '加载中...' : '点击加载'}
            </Button>
            <Button variant="outline" loading>加载中...</Button>
          </View>
        </View>

        {/* 禁用状态 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">🚫 禁用状态</Text>
          <View className="space-y-3 flex flex-col gap-3">
            <Button disabled>Disabled Button</Button>
            <Button variant="outline" disabled>Disabled Outline</Button>
          </View>
        </View>

        {/* 全宽按钮 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">↔️ 全宽按钮</Text>
          <View className="space-y-3 flex flex-col gap-3">
            <Button fullWidth>Full Width Primary</Button>
            <Button variant="outline" fullWidth>Full Width Outline</Button>
          </View>
        </View>

        {/* 实际应用示例 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">🎯 实际应用示例</Text>
          <View className="space-y-3">
            <Button variant="premium" fullWidth>立即购买 ¥599</Button>
            <View className="flex gap-2">
              <Button variant="outline" className="flex-1">取消</Button>
              <Button variant="primary" className="flex-1">确认</Button>
            </View>
            <Button variant="fragrance" fullWidth>定制香水</Button>
          </View>
        </View>

        <View className="h-20" />
      </View>
    </View>
  );
}

