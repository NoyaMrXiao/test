import { View, Text } from '@tarojs/components'
import { Button } from './Button'

export function ButtonExample() {
  return (
    <View className="p-4 space-y-6 bg-bg-primary">
      <Text className="text-lg font-bold text-text-primary mb-4">按钮组件示例</Text>
      
      {/* 主要按钮 */}
      <View className="space-y-3">
        <Text className="text-sm font-medium text-text-secondary">主要按钮</Text>
        <View className="flex flex-wrap gap-3">
          <Button variant="primary" size="sm">小按钮</Button>
          <Button variant="primary" size="md">主要按钮</Button>
          <Button variant="primary" size="lg">大按钮</Button>
        </View>
      </View>

      {/* 次要按钮 */}
      <View className="space-y-3">
        <Text className="text-sm font-medium text-text-secondary">次要按钮</Text>
        <View className="flex flex-wrap gap-3">
          <Button variant="secondary" size="sm">次要</Button>
          <Button variant="secondary" size="md">次要按钮</Button>
          <Button variant="secondary" size="lg">次要大按钮</Button>
        </View>
      </View>

      {/* 轮廓按钮 */}
      <View className="space-y-3">
        <Text className="text-sm font-medium text-text-secondary">轮廓按钮</Text>
        <View className="flex flex-wrap gap-3">
          <Button variant="outline" size="sm">轮廓</Button>
          <Button variant="outline" size="md">轮廓按钮</Button>
          <Button variant="outline" size="lg">轮廓大按钮</Button>
        </View>
      </View>

      {/* 幽灵按钮 */}
      <View className="space-y-3">
        <Text className="text-sm font-medium text-text-secondary">幽灵按钮</Text>
        <View className="flex flex-wrap gap-3">
          <Button variant="ghost" size="sm">幽灵</Button>
          <Button variant="ghost" size="md">幽灵按钮</Button>
          <Button variant="ghost" size="lg">幽灵大按钮</Button>
        </View>
      </View>

      {/* 高级按钮 */}
      <View className="space-y-3">
        <Text className="text-sm font-medium text-text-secondary">高级按钮</Text>
        <View className="flex flex-wrap gap-3">
          <Button variant="premium" size="sm">高级</Button>
          <Button variant="premium" size="md">高级按钮</Button>
          <Button variant="premium" size="lg">高级大按钮</Button>
        </View>
      </View>

      {/* 成功按钮 */}
      <View className="space-y-3">
        <Text className="text-sm font-medium text-text-secondary">成功按钮</Text>
        <View className="flex flex-wrap gap-3">
          <Button variant="success" size="sm">成功</Button>
          <Button variant="success" size="md">成功按钮</Button>
          <Button variant="success" size="lg">成功大按钮</Button>
        </View>
      </View>

      {/* 警告按钮 */}
      <View className="space-y-3">
        <Text className="text-sm font-medium text-text-secondary">警告按钮</Text>
        <View className="flex flex-wrap gap-3">
          <Button variant="warning" size="sm">警告</Button>
          <Button variant="warning" size="md">警告按钮</Button>
          <Button variant="warning" size="lg">警告大按钮</Button>
        </View>
      </View>

      {/* 香水按钮 */}
      <View className="space-y-3">
        <Text className="text-sm font-medium text-text-secondary">香水按钮</Text>
        <View className="flex flex-wrap gap-3">
          <Button variant="fragrance" size="sm">香水</Button>
          <Button variant="fragrance" size="md">香水按钮</Button>
          <Button variant="fragrance" size="lg">香水大按钮</Button>
        </View>
      </View>

      {/* 玻璃按钮 */}
      <View className="space-y-3">
        <Text className="text-sm font-medium text-text-secondary">玻璃按钮</Text>
        <View className="flex flex-wrap gap-3">
          <Button variant="glass" size="sm">玻璃</Button>
          <Button variant="glass" size="md">玻璃按钮</Button>
          <Button variant="glass" size="lg">玻璃大按钮</Button>
        </View>
      </View>

      {/* 加载状态 */}
      <View className="space-y-3">
        <Text className="text-sm font-medium text-text-secondary">加载状态</Text>
        <View className="flex flex-wrap gap-3">
          <Button variant="primary" loading>加载中</Button>
          <Button variant="success" loading>处理中</Button>
          <Button variant="warning" loading>保存中</Button>
        </View>
      </View>

      {/* 禁用状态 */}
      <View className="space-y-3">
        <Text className="text-sm font-medium text-text-secondary">禁用状态</Text>
        <View className="flex flex-wrap gap-3">
          <Button variant="primary" disabled>禁用</Button>
          <Button variant="outline" disabled>禁用轮廓</Button>
          <Button variant="ghost" disabled>禁用幽灵</Button>
        </View>
      </View>

      {/* 全宽按钮 */}
      <View className="space-y-3">
        <Text className="text-sm font-medium text-text-secondary">全宽按钮</Text>
        <View className="space-y-3">
          <Button variant="primary" fullWidth>全宽主要按钮</Button>
          <Button variant="success" fullWidth>全宽成功按钮</Button>
          <Button variant="glass" fullWidth>全宽玻璃按钮</Button>
        </View>
      </View>
    </View>
  )
} 