# CustomTitleBar 组件

一个通用的自定义标题栏组件，支持图标、返回按钮、自定义样式等功能。

## 基本用法

```tsx
import { CustomTitleBar } from '@/components/layout'

// 基本标题栏
<CustomTitleBar title="页面标题" />

// 带图标的标题栏
<CustomTitleBar 
  title="定制你的个性化香水"
  icon="/assets/progress.png"
  iconSize="lg"
  titleStyle="large"
/>

// 带返回按钮的标题栏
<CustomTitleBar 
  title="订单详情"
  showBack={true}
  onBack={() => navigateBack()}
/>

// 带右侧内容的标题栏
<CustomTitleBar 
  title="聊天"
  rightContent={<Button>设置</Button>}
/>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| title | string | - | 标题文本 |
| icon | string | - | 左侧图标路径 |
| iconSize | 'sm' \| 'md' \| 'lg' | 'md' | 图标尺寸 |
| titleStyle | 'default' \| 'large' \| 'bold' | 'default' | 标题样式 |
| backgroundColor | string | 'bg-white' | 背景色 |
| textColor | string | 'text-gray-900' | 文字颜色 |
| showBack | boolean | false | 是否显示返回按钮 |
| onBack | () => void | - | 返回按钮点击事件 |
| rightContent | React.ReactNode | - | 右侧内容 |
| className | string | '' | 自定义样式类名 |

## 样式选项

### 图标尺寸
- `sm`: 24x24px (w-6 h-6)
- `md`: 32x32px (w-8 h-8) 
- `lg`: 40x40px (w-10 h-10)

### 标题样式
- `default`: 基础样式 (text-base font-medium)
- `large`: 大标题 (text-xl)
- `bold`: 粗体标题 (text-lg font-bold)

## 特性

- 自动适配状态栏高度
- 支持自定义背景色和文字颜色
- 响应式设计
- 类型安全
- 可扩展的右侧内容区域 