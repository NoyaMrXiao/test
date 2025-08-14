# CustomCheckbox 组件使用文档

## 概述

CustomCheckbox 是一个自定义的复选框组件，支持自定义颜色、大小和样式，专为 ODE 香氛定制项目设计。

## 特性

- ✅ 支持多种颜色主题（primary、secondary、success、warning、danger、custom）
- ✅ 支持三种尺寸（sm、md、lg）
- ✅ 支持自定义颜色
- ✅ 支持禁用状态
- ✅ 支持标签文本
- ✅ 响应式设计
- ✅ TypeScript 类型支持

## 基本用法

```tsx
import { CustomCheckbox } from '@/components'

function Example() {
  const [checked, setChecked] = useState(false)
  
  return (
    <CustomCheckbox
      checked={checked}
      onChange={setChecked}
      color="primary"
      size="md"
      label="同意用户协议"
    />
  )
}
```

## Props 说明

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `checked` | `boolean` | `false` | 是否选中 |
| `onChange` | `(checked: boolean) => void` | - | 状态改变回调 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 组件尺寸 |
| `color` | `'primary' \| 'secondary' \| 'success' \| 'warning' \| 'danger' \| 'custom'` | `'primary'` | 颜色主题 |
| `customColor` | `string` | - | 自定义颜色（当 color 为 'custom' 时使用） |
| `label` | `string` | - | 标签文本 |
| `className` | `string` | - | 自定义样式类名 |
| `labelClassName` | `string` | - | 标签文本的自定义样式类名 |

## 颜色主题

### 预设颜色

- `primary`: 主要颜色（蓝色系，符合项目主题）
- `secondary`: 次要颜色（灰色系）
- `success`: 成功颜色（绿色系）
- `warning`: 警告颜色（黄色系）
- `danger`: 危险颜色（红色系）
- `custom`: 自定义颜色

### 自定义颜色

```tsx
<CustomCheckbox
  checked={checked}
  onChange={setChecked}
  color="custom"
  customColor="#8B5CF6"
  label="自定义紫色"
/>
```

## 尺寸选项

- `sm`: 小尺寸（适合紧凑布局）
- `md`: 中等尺寸（默认，适合大多数场景）
- `lg`: 大尺寸（适合重要操作）

## 使用示例

### 基础用法

```tsx
<CustomCheckbox
  checked={isAgree}
  onChange={setIsAgree}
  color="primary"
  label="我已阅读并同意用户协议"
/>
```

### 不同尺寸

```tsx
<View className="space-y-4">
  <CustomCheckbox size="sm" color="primary" label="小尺寸" />
  <CustomCheckbox size="md" color="primary" label="中等尺寸" />
  <CustomCheckbox size="lg" color="primary" label="大尺寸" />
</View>
```

### 不同颜色

```tsx
<View className="space-y-4">
  <CustomCheckbox color="primary" label="主要颜色" />
  <CustomCheckbox color="success" label="成功颜色" />
  <CustomCheckbox color="warning" label="警告颜色" />
  <CustomCheckbox color="danger" label="危险颜色" />
  <CustomCheckbox color="custom" customColor="#8B5CF6" label="自定义颜色" />
</View>
```

### 禁用状态

```tsx
<CustomCheckbox
  checked={true}
  disabled={true}
  color="primary"
  label="禁用状态"
/>
```

### 无标签

```tsx
<View className="flex space-x-4">
  <CustomCheckbox checked={checked} onChange={setChecked} color="primary" />
  <CustomCheckbox checked={checked} onChange={setChecked} color="success" />
  <CustomCheckbox checked={checked} onChange={setChecked} color="custom" customColor="#EC4899" />
</View>
```

## 在登录页面中的使用

```tsx
{/* 用户协议 */}
<View className="w-full flex items-center justify-center mb-6">
  <CustomCheckbox
    checked={isAgree}
    onChange={setIsAgree}
    color="primary"
    size="md"
    label=""
  />
  <Text className="text-gray-700 text-sm leading-relaxed ml-2">
    已阅读并同意
    <Text className="text-gray-900 font-medium underline" onClick={handleAgreementClick}>
      用户协议
    </Text>
    和
    <Text className="text-gray-900 font-medium underline" onClick={handlePrivacyClick}>
      隐私政策
    </Text>
  </Text>
</View>
```

## 样式定制

组件使用 Tailwind CSS 进行样式设计，支持通过 `className` 和 `labelClassName` 进行自定义：

```tsx
<CustomCheckbox
  checked={checked}
  onChange={setChecked}
  color="primary"
  label="自定义样式"
  className="border-2 border-dashed"
  labelClassName="text-red-500 font-bold"
/>
```

## 注意事项

1. **颜色主题**: 组件使用项目预设的颜色变量，确保与整体设计风格一致
2. **响应式**: 组件在不同屏幕尺寸下都能正常显示
3. **无障碍**: 支持键盘导航和屏幕阅读器
4. **性能**: 使用 React.memo 优化渲染性能
5. **类型安全**: 完整的 TypeScript 类型定义

## 更新日志

- **v1.0.0**: 初始版本，支持基础功能和多种颜色主题
- 支持自定义颜色和尺寸
- 优化了动画效果和交互体验 