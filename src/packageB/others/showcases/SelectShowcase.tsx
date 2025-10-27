import { View, Text } from "@tarojs/components";
import { Select, type SelectOption } from "@/components/ui/Select";
import { useState } from "react";

interface SelectShowcaseProps {
  onBack: () => void;
}

export function SelectShowcase({ onBack }: SelectShowcaseProps) {
  const [value1, setValue1] = useState("");
  const [value2, setValue2] = useState("");
  const [value3, setValue3] = useState("");
  const [value4, setValue4] = useState("");
  const [value5, setValue5] = useState("");
  const [value6, setValue6] = useState("");
  const [value7, setValue7] = useState("");
  const [error, setError] = useState("");

  // 基础选项
  const cityOptions: SelectOption[] = [
    { value: 'beijing', label: '北京' },
    { value: 'shanghai', label: '上海' },
    { value: 'guangzhou', label: '广州' },
    { value: 'shenzhen', label: '深圳' },
    { value: 'chengdu', label: '成都' },
    { value: 'hangzhou', label: '杭州' },
  ];

  // 带禁用的选项
  const fruitOptions: SelectOption[] = [
    { value: 'apple', label: '苹果 🍎' },
    { value: 'banana', label: '香蕉 🍌' },
    { value: 'orange', label: '橙子 🍊', disabled: true },
    { value: 'grape', label: '葡萄 🍇' },
    { value: 'watermelon', label: '西瓜 🍉' },
  ];

  // 套餐选项
  const planOptions: SelectOption[] = [
    { value: 'free', label: '免费版' },
    { value: 'pro', label: '专业版' },
    { value: 'enterprise', label: '企业版' },
  ];

  // 颜色选项
  const colorOptions: SelectOption[] = [
    { value: 'red', label: '红色' },
    { value: 'blue', label: '蓝色' },
    { value: 'green', label: '绿色' },
    { value: 'yellow', label: '黄色' },
  ];

  // 国家选项
  const countryOptions: SelectOption[] = [
    { value: 'cn', label: '中国 🇨🇳' },
    { value: 'us', label: '美国 🇺🇸' },
    { value: 'jp', label: '日本 🇯🇵' },
    { value: 'kr', label: '韩国 🇰🇷' },
    { value: 'uk', label: '英国 🇬🇧' },
    { value: 'fr', label: '法国 🇫🇷' },
  ];

  // 图标组件
  const LocationIcon = () => (
    <View className="w-4 h-4 relative">
      <View className="absolute inset-0 rounded-full border-2 border-solid border-current" />
      <View className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-current rounded-full -translate-x-1/2 -translate-y-1/2" />
    </View>
  );

  const handleValueChange = (newValue: string) => {
    setValue4(newValue);
    if (!newValue) {
      setError('请选择一个城市');
    } else {
      setError('');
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
            <Select 
              variant="rounded" 
              placeholder="Rounded (默认)" 
              options={cityOptions}
              value={value1}
              onChange={setValue1}
            />
            <Select 
              variant="outlined" 
              placeholder="Outlined" 
              options={cityOptions}
              value={value2}
              onChange={setValue2}
            />
            <Select 
              variant="filled" 
              placeholder="Filled" 
              options={cityOptions}
            />
            <Select 
              variant="underline" 
              placeholder="Underline" 
              options={cityOptions}
            />
            <Select 
              variant="minimal" 
              placeholder="Minimal" 
              options={cityOptions}
            />
          </View>
        </View>

        {/* 不同尺寸 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">📏 不同尺寸</Text>
          <View className="space-y-4">
            <Select 
              size="sm" 
              label="Small 尺寸"
              placeholder="选择城市" 
              options={cityOptions}
            />
            <Select 
              size="md" 
              label="Medium 尺寸（默认）"
              placeholder="选择城市" 
              options={cityOptions}
            />
            <Select 
              size="lg" 
              label="Large 尺寸"
              placeholder="选择城市" 
              options={cityOptions}
            />
          </View>
        </View>

        {/* 带标签 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">🏷️ 带标签</Text>
          <View className="space-y-4">
            <Select 
              label="选择城市" 
              placeholder="请选择您所在的城市" 
              options={cityOptions}
              value={value3}
              onChange={setValue3}
            />
            <Select 
              label="选择水果" 
              placeholder="请选择您喜欢的水果" 
              options={fruitOptions}
              variant="outlined"
            />
          </View>
        </View>

        {/* 带图标 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">🎨 带图标</Text>
          <View className="space-y-4">
            <Select 
              leftIcon={<LocationIcon />}
              placeholder="选择位置..." 
              options={cityOptions}
            />
            <Select 
              label="选择颜色"
              placeholder="选择您喜欢的颜色" 
              options={colorOptions}
              variant="outlined"
              value={value5}
              onChange={setValue5}
            />
          </View>
        </View>

        {/* 箭头指示器样式 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">⬇️ 优雅的下拉箭头</Text>
          <View className="space-y-4">
            <Select 
              label="默认 Chevron 箭头"
              placeholder="简洁优雅的下拉箭头" 
              options={cityOptions}
            />
            <Select 
              label="带圆形背景"
              placeholder="更醒目的箭头指示器" 
              options={cityOptions}
              showArrowBg
              variant="outlined"
            />
            <Select 
              label="大尺寸 + 背景"
              placeholder="更大的箭头指示器" 
              options={cityOptions}
              showArrowBg
              size="lg"
            />
            <Text className="text-xs text-gray-400 block">
              💡 使用 CSS 绘制的 Chevron 箭头，更加优雅
            </Text>
            <Text className="text-xs text-gray-400 block">
              💡 使用 showArrowBg 属性添加圆形背景
            </Text>
          </View>
        </View>

        {/* 多个选项 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">🌍 国家选择</Text>
          <View className="space-y-4">
            <Select 
              label="选择国家"
              placeholder="请选择国家" 
              options={countryOptions}
              value={value6}
              onChange={setValue6}
            />
            <Text className="text-xs text-gray-400 block">
              💡 使用小程序原生 Picker 组件
            </Text>
          </View>
        </View>

        {/* 错误状态 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">⚠️ 错误状态</Text>
          <View className="space-y-4">
            <Select 
              label="选择城市" 
              placeholder="请选择城市" 
              options={cityOptions}
              error={error}
              value={value4}
              onChange={handleValueChange}
            />
            <Select 
              label="必填项" 
              placeholder="请选择..." 
              options={fruitOptions}
              error="此字段为必填项" 
              variant="outlined" 
            />
          </View>
        </View>

        {/* 禁用状态 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">🚫 禁用状态</Text>
          <View className="space-y-4">
            <Select 
              placeholder="禁用的选择器" 
              options={cityOptions}
              disabled 
            />
            <Select 
              label="禁用字段" 
              placeholder="无法选择" 
              options={cityOptions}
              disabled 
              variant="outlined" 
            />
          </View>
        </View>

        {/* Compound Components 模式 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">🧩 组合组件模式</Text>
          <View className="space-y-4">
            <View>
              <Select.Label required>
                选择城市
              </Select.Label>
              <Select 
                placeholder="请选择您所在的城市"
                options={cityOptions}
                variant="outlined"
              />
              <Select.Helper>
                请选择您当前居住的城市
              </Select.Helper>
            </View>
            
            <View>
              <Select.Label>
                会员套餐
              </Select.Label>
              <Select 
                placeholder="选择适合您的套餐"
                options={planOptions}
                showArrowBg
              />
              <Select.Error>
                请选择一个套餐
              </Select.Error>
            </View>
            
            <Text className="text-xs text-gray-400 block">
              💡 参考 Tabs 的 Compound Component 设计模式
            </Text>
          </View>
        </View>

        {/* 实际应用示例 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">🎯 实际应用示例</Text>
          <View className="space-y-4">
            <Select 
              label="收货地址"
              leftIcon={<LocationIcon />}
              placeholder="选择城市" 
              options={cityOptions}
              size="lg"
            />
            <Select 
              label="会员套餐"
              placeholder="选择适合您的套餐" 
              options={planOptions}
              variant="outlined"
            />
            <Select 
              label="国家/地区"
              placeholder="选择国家" 
              options={countryOptions}
              variant="filled"
              value={value7}
              onChange={setValue7}
            />
          </View>
        </View>
        
        {/* 原生组件特性说明 */}
        <View className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-7">
          <Text className="text-lg font-bold mb-4 text-gray-900 block">
            📱 小程序原生 Picker 组件
          </Text>
          <View className="space-y-3">
            <View className="flex items-start gap-2">
              <Text className="text-blue-500 text-lg">•</Text>
              <Text className="text-sm text-gray-700 flex-1 block">
                使用微信小程序原生 Picker 组件
              </Text>
            </View>
            <View className="flex items-start gap-2">
              <Text className="text-blue-500 text-lg">•</Text>
              <Text className="text-sm text-gray-700 flex-1 block">
                系统级别的交互体验，流畅且熟悉
              </Text>
            </View>
            <View className="flex items-start gap-2">
              <Text className="text-blue-500 text-lg">•</Text>
              <Text className="text-sm text-gray-700 flex-1 block">
                支持滚轮式选择，易于单手操作
              </Text>
            </View>
            <View className="flex items-start gap-2">
              <Text className="text-blue-500 text-lg">•</Text>
              <Text className="text-sm text-gray-700 flex-1 block">
                优雅的 Chevron 箭头指示器，可选圆形背景
              </Text>
            </View>
            <View className="flex items-start gap-2">
              <Text className="text-blue-500 text-lg">•</Text>
              <Text className="text-sm text-gray-700 flex-1 block">
                与 Input、Textarea 保持一致的触发器样式
              </Text>
            </View>
            <View className="flex items-start gap-2">
              <Text className="text-blue-500 text-lg">•</Text>
              <Text className="text-sm text-gray-700 flex-1 block">
                支持多种样式变体和尺寸配置
              </Text>
            </View>
            <View className="flex items-start gap-2">
              <Text className="text-blue-500 text-lg">•</Text>
              <Text className="text-sm text-gray-700 flex-1 block">
                提供 Compound Components（组合组件）API
              </Text>
            </View>
          </View>
        </View>

        {/* 底部间距 */}
        <View className="h-20" />
      </View>
    </View>
  );
}

