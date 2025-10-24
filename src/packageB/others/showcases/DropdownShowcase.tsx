import { View, Text } from "@tarojs/components";
import { Dropdown, DropdownOption } from "@/components/ui/Dropdown";
import { useState } from "react";

interface DropdownShowcaseProps {
  onBack: () => void;
}

export function DropdownShowcase({ onBack }: DropdownShowcaseProps) {
  const [selectedBasic, setSelectedBasic] = useState<string>();
  const [selectedVariant1, setSelectedVariant1] = useState<string>();
  const [selectedVariant2, setSelectedVariant2] = useState<string>();
  const [selectedVariant3, setSelectedVariant3] = useState<string>();
  const [selectedSize1, setSelectedSize1] = useState<string>();
  const [selectedSize2, setSelectedSize2] = useState<string>();
  const [selectedSize3, setSelectedSize3] = useState<string>();
  const [selectedPrice, setSelectedPrice] = useState<string>();
  const [selectedRecommended, setSelectedRecommended] = useState<string>();

  // 基础选项
  const basicOptions: DropdownOption[] = [
    { id: '1', label: '选项一', value: 'option1' },
    { id: '2', label: '选项二', value: 'option2' },
    { id: '3', label: '选项三', value: 'option3' },
    { id: '4', label: '选项四', value: 'option4' },
  ];

  // 带价格的选项
  const priceOptions: DropdownOption[] = [
    { id: '1', label: '30ml', value: '30ml', price: 199 },
    { id: '2', label: '50ml', value: '50ml', price: 299, recommended: true },
    { id: '3', label: '100ml', value: '100ml', price: 499 },
  ];

  // 带推荐和禁用的选项
  const recommendedOptions: DropdownOption[] = [
    { id: '1', label: '基础版', value: 'basic', price: 99 },
    { id: '2', label: '专业版', value: 'pro', price: 299, recommended: true },
    { id: '3', label: '企业版', value: 'enterprise', price: 999 },
    { id: '4', label: '已售罄', value: 'sold-out', price: 199, disabled: true },
  ];

  // 香水类型选项
  const perfumeOptions: DropdownOption[] = [
    { id: '1', label: '淡香水 EDT', value: 'edt', price: 398 },
    { id: '2', label: '香精 EDP', value: 'edp', price: 598, recommended: true },
    { id: '3', label: '浓香精 Parfum', value: 'parfum', price: 898 },
  ];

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
        {/* 基础用法 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">📦 基础用法</Text>
          <View className="space-y-4">
            <Dropdown
              options={basicOptions}
              selectedId={selectedBasic}
              onSelect={(option) => setSelectedBasic(option.id)}
              placeholder="请选择选项"
            />
            {selectedBasic && (
              <Text className="text-sm text-gray-500 block">
                已选择: {basicOptions.find(o => o.id === selectedBasic)?.label}
              </Text>
            )}
          </View>
        </View>

        {/* 不同变体 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">🎨 不同变体</Text>
          <View className="space-y-4">
            <Dropdown
              variant="default"
              options={basicOptions}
              selectedId={selectedVariant1}
              onSelect={(option) => setSelectedVariant1(option.id)}
              title="Default 默认样式"
            />
            <Dropdown
              variant="outline"
              options={basicOptions}
              selectedId={selectedVariant2}
              onSelect={(option) => setSelectedVariant2(option.id)}
              title="Outline 描边样式"
            />
            <Dropdown
              variant="ghost"
              options={basicOptions}
              selectedId={selectedVariant3}
              onSelect={(option) => setSelectedVariant3(option.id)}
              title="Ghost 幽灵样式"
            />
          </View>
        </View>

        {/* 不同尺寸 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">📏 不同尺寸</Text>
          <View className="space-y-4">
            <Dropdown
              size="sm"
              options={basicOptions}
              selectedId={selectedSize1}
              onSelect={(option) => setSelectedSize1(option.id)}
              title="Small 小尺寸"
            />
            <Dropdown
              size="md"
              options={basicOptions}
              selectedId={selectedSize2}
              onSelect={(option) => setSelectedSize2(option.id)}
              title="Medium 中尺寸"
            />
            <Dropdown
              size="lg"
              options={basicOptions}
              selectedId={selectedSize3}
              onSelect={(option) => setSelectedSize3(option.id)}
              title="Large 大尺寸"
            />
          </View>
        </View>

        {/* 带价格显示 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">💰 带价格显示</Text>
          <View className="space-y-4">
            <Dropdown
              options={priceOptions}
              selectedId={selectedPrice}
              onSelect={(option) => setSelectedPrice(option.id)}
              title="选择容量"
              subtitle="推荐选项性价比更高"
              showPrice
            />
          </View>
        </View>

        {/* 推荐标签和禁用状态 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">⭐ 推荐标签 & 禁用状态</Text>
          <View className="space-y-4">
            <Dropdown
              options={recommendedOptions}
              selectedId={selectedRecommended}
              onSelect={(option) => setSelectedRecommended(option.id)}
              title="选择版本"
              subtitle="专业版最受欢迎"
              showPrice
            />
          </View>
        </View>

        {/* 实际应用示例 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">🎯 实际应用示例</Text>
          <View className="space-y-6">
            {/* 香水选择 */}
            <View className="bg-gradient-to-r from-purple-50 to-pink-50 p-5 rounded-2xl">
              <Text className="text-lg font-bold mb-4 text-gray-900 block">定制您的香水</Text>
              <View className="space-y-4">
                <Dropdown
                  options={perfumeOptions}
                  selectedId={selectedPrice}
                  onSelect={(option) => setSelectedPrice(option.id)}
                  title="香水浓度"
                  subtitle="EDP 香精更持久"
                  showPrice
                  variant="outline"
                />
                <Dropdown
                  options={priceOptions}
                  selectedId={selectedRecommended}
                  onSelect={(option) => setSelectedRecommended(option.id)}
                  title="容量规格"
                  showPrice
                  variant="outline"
                />
              </View>
            </View>

            {/* 禁用状态 */}
            <Dropdown
              options={basicOptions}
              selectedId={selectedBasic}
              onSelect={(option) => setSelectedBasic(option.id)}
              title="禁用状态"
              subtitle="此下拉框已被禁用"
              disabled
            />
          </View>
        </View>

        {/* 功能说明 */}
        <View className="bg-blue-50 rounded-3xl p-7">
          <Text className="text-base font-bold mb-3 text-blue-900 block">💡 组件特性</Text>
          <View className="space-y-2">
            <Text className="text-sm text-blue-800 block">✓ 支持多种变体样式（default, outline, ghost）</Text>
            <Text className="text-sm text-blue-800 block">✓ 支持多种尺寸（sm, md, lg）</Text>
            <Text className="text-sm text-blue-800 block">✓ 支持价格显示和自定义格式化</Text>
            <Text className="text-sm text-blue-800 block">✓ 支持推荐标签和禁用状态</Text>
            <Text className="text-sm text-blue-800 block">✓ 优雅的动画过渡效果</Text>
            <Text className="text-sm text-blue-800 block">✓ 使用 shadcn 风格 + cn 函数</Text>
          </View>
        </View>

        <View className="h-20" />
      </View>
    </View>
  );
}

