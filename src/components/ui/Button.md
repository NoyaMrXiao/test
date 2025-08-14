# Button 按钮组件

基于新设计系统的按钮组件，支持多种变体和状态。

## 设计系统

- **主色调**: 青色 (#77DEE0)
- **强调色**: 粉色 (#F971B5)
- **中性色**: 黑色系 (#000000, #333333, #666666, #999999)
- **背景色**: 白色 (#FFFFFF) 和透明背景

## 使用方法

```tsx
import { Button } from '@/components/ui'

// 基础用法
<Button variant="primary">主要按钮</Button>

// 不同尺寸
<Button variant="primary" size="sm">小按钮</Button>
<Button variant="primary" size="md">中等按钮</Button>
<Button variant="primary" size="lg">大按钮</Button>

// 加载状态
<Button variant="primary" loading>加载中</Button>

// 禁用状态
<Button variant="primary" disabled>禁用按钮</Button>

// 全宽按钮
<Button variant="primary" fullWidth>全宽按钮</Button>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| variant | `'primary' \| 'secondary' \| 'outline' \| 'ghost' \| 'premium' \| 'success' \| 'warning' \| 'fragrance' \| 'glass'` | `'primary'` | 按钮变体 |
| size | `'sm' \| 'md' \| 'lg'` | `'md'` | 按钮尺寸 |
| loading | `boolean` | `false` | 是否显示加载状态 |
| disabled | `boolean` | `false` | 是否禁用 |
| fullWidth | `boolean` | `false` | 是否全宽 |
| icon | `ReactNode` | - | 图标 |
| children | `ReactNode` | - | 按钮内容 |

## 变体说明

### primary
主要按钮，使用青色渐变背景，适用于主要操作。

### secondary
次要按钮，使用中性色渐变，适用于次要操作。

### outline
轮廓按钮，透明背景带边框，适用于需要强调但不想过于突出的操作。

### ghost
幽灵按钮，完全透明，只有文字，适用于最轻量的操作。

### premium
高级按钮，使用主色调到强调色的渐变，带有特殊效果，适用于重要操作。

### success
成功按钮，使用青色渐变，适用于成功状态的操作。

### warning
警告按钮，使用粉色渐变，适用于警告或需要注意的操作。

### fragrance
香水按钮，使用粉色到青色的渐变，专门为香水相关功能设计。

### glass
玻璃按钮，使用毛玻璃效果，适用于需要透明感的场景。

## 样式特点

- 圆角设计：使用 `rounded-xl` 提供现代感
- 渐变背景：大部分变体使用渐变背景增加视觉层次
- 悬浮效果：hover 时有轻微上移和阴影变化
- 点击反馈：active 时有缩放效果
- 加载动画：使用旋转动画表示加载状态
- 特殊效果：premium 和 fragrance 变体有额外的光效和动画

## 设计原则

1. **一致性**: 所有按钮遵循相同的设计语言
2. **可访问性**: 支持键盘导航和屏幕阅读器
3. **响应性**: 在不同设备上都有良好的表现
4. **性能**: 使用 CSS 动画而非 JavaScript 动画 