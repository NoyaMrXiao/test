import { View, Text } from "@tarojs/components";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

interface CardShowcaseProps {
  onBack: () => void;
}

export function CardShowcase({ onBack }: CardShowcaseProps) {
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
        <View className="space-y-5">
          <Text className="text-xl font-bold text-gray-900 px-2">📦 不同样式</Text>
          <Card variant="default">
            <Text className="text-sm font-medium mb-2">Default Card</Text>
            <Text className="text-xs text-gray-600">这是一个默认样式的卡片组件</Text>
          </Card>
          <Card variant="glass">
            <Text className="text-sm font-medium mb-2">Glass Card</Text>
            <Text className="text-xs text-gray-600">毛玻璃效果的卡片，带有模糊背景</Text>
          </Card>
          <Card variant="premium">
            <Text className="text-sm font-medium mb-2">Premium Card</Text>
            <Text className="text-xs text-gray-600">高级渐变效果的卡片</Text>
          </Card>
          <Card variant="neon">
            <Text className="text-sm font-medium mb-2">Neon Card</Text>
            <Text className="text-xs text-gray-600">霓虹边框效果的卡片</Text>
          </Card>
        </View>

        {/* 不同内边距 */}
        <View className="space-y-5">
          <Text className="text-xl font-bold text-gray-900 px-2">📏 不同内边距</Text>
          <Card padding="sm"><Text className="text-sm">Small Padding</Text></Card>
          <Card padding="md"><Text className="text-sm">Medium Padding</Text></Card>
          <Card padding="lg"><Text className="text-sm">Large Padding</Text></Card>
        </View>

        {/* 实际应用示例 */}
        <View className="space-y-5">
          <Text className="text-xl font-bold text-gray-900 px-2">🎯 实际应用示例</Text>
          <Card variant="glass" padding="lg">
            <Text className="text-base font-bold mb-3">商品信息</Text>
            <View className="space-y-2">
              <View className="flex justify-between">
                <Text className="text-sm text-gray-600">商品名称</Text>
                <Text className="text-sm font-medium">「反转巴黎」</Text>
              </View>
              <View className="flex justify-between">
                <Text className="text-sm text-gray-600">价格</Text>
                <Text className="text-sm font-medium text-red-600">¥598</Text>
              </View>
              <View className="flex justify-between">
                <Text className="text-sm text-gray-600">库存</Text>
                <Text className="text-sm font-medium">充足</Text>
              </View>
            </View>
          </Card>

          <Card variant="premium" padding="lg">
            <Text className="text-base font-bold mb-2 text-white">会员特权</Text>
            <Text className="text-sm text-white/90">享受专属折扣和优先配送服务</Text>
            <View className="mt-4">
              <Button variant="glass" size="sm" fullWidth>立即开通</Button>
            </View>
          </Card>

          <Card variant="default" padding="md">
            <View className="flex items-center gap-3">
              <View className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Text className="text-2xl">🎁</Text>
              </View>
              <View className="flex-1">
                <Text className="text-sm font-medium mb-1">新人专享礼包</Text>
                <Text className="text-xs text-gray-500">注册即送50元优惠券</Text>
              </View>
            </View>
          </Card>
        </View>

        <View className="h-20" />
      </View>
    </View>
  );
}

