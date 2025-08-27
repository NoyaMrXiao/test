# Slider 滑块组件

一个功能完整的滑块组件，支持触摸拖拽、自定义样式、标签显示等功能。

## 特性

- ✅ 触摸拖拽支持
- ✅ 精确的手指位置对齐
- ✅ 自定义颜色和样式
- ✅ 支持标签显示
- ✅ 可配置的最小值、最大值、步长
- ✅ 禁用状态支持
- ✅ 完成回调支持
- ✅ 响应式设计

## 基本用法

```tsx
import { Slider } from '@/components/ui'

function MyComponent() {
  const [value, setValue] = useState(50)
  
  return (
    <Slider
      value={value}
      onChange={setValue}
      leftLabel="最小值"
      rightLabel="最大值"
    />
  )
}
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `value` | `number` | - | 当前滑块值（必填） |
| `onChange` | `(value: number) => void` | - | 值变化时的回调（必填） |
| `onComplete` | `(value: number) => void` | - | 拖拽完成时的回调 |
| `min` | `number` | `0` | 最小值 |
| `max` | `number` | `100` | 最大值 |
| `step` | `number` | `1` | 步长 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `showLabels` | `boolean` | `true` | 是否显示标签 |
| `leftLabel` | `string` | `''` | 左侧标签文本 |
| `rightLabel` | `string` | `''` | 右侧标签文本 |
| `className` | `string` | `''` | 自定义CSS类名 |
| `colors` | `object` | - | 自定义颜色配置 |
| `showValue` | `boolean` | `false` | 是否显示当前值 |

## 颜色配置

可以通过 `colors` 属性自定义滑块的颜色：

```tsx
<Slider
  value={value}
  onChange={setValue}
  colors={{
    background: 'rgba(255, 0, 0, 0.3)',
    border: 'rgba(255, 0, 0, 0.8)'
  }}
/>
```

如果不提供 `colors`，组件会自动根据当前值计算渐变色。

## 高级用法

### 带步长的滑块

```tsx
<Slider
  value={value}
  onChange={setValue}
  min={0}
  max={100}
  step={5} // 每次拖拽增加5
  showValue={true} // 显示当前值
/>
```

### 禁用状态

```tsx
<Slider
  value={value}
  onChange={setValue}
  disabled={true}
/>
```

### 完成回调

```tsx
<Slider
  value={value}
  onChange={setValue}
  onComplete={(finalValue) => {
    console.log('用户拖拽完成，最终值:', finalValue)
    // 可以在这里做一些额外的处理
  }}
/>
```

## 样式定制

组件使用 Tailwind CSS 类名，可以通过 `className` 属性添加自定义样式：

```tsx
<Slider
  value={value}
  onChange={setValue}
  className="w-96 h-16" // 自定义宽度和高度
/>
```

## 触摸行为

- 触摸滑块轨道任意位置，滑块手柄会立即跳转到该位置
- 拖拽滑块手柄时，会实时更新值
- 支持触摸设备的拖拽操作
- 手指位置与滑块手柄中心精确对齐

## 注意事项

1. 组件内部使用像素定位确保触摸精度
2. 颜色计算基于当前值在最小值和最大值之间的比例
3. 触摸事件只在滑块轨道上响应，手柄本身不处理触摸
4. 组件会自动处理边界值，确保滑块不会超出轨道范围

## 示例

### 基础滑块
```tsx
<Slider value={50} onChange={setValue} />
```

### 带标签的滑块
```tsx
<Slider
  value={75}
  onChange={setValue}
  leftLabel="安静"
  rightLabel="热闹"
/>
```

### 自定义颜色滑块
```tsx
<Slider
  value={30}
  onChange={setValue}
  colors={{
    background: 'rgba(0, 255, 0, 0.3)',
    border: 'rgba(0, 255, 0, 0.8)'
  }}
  showValue={true}
/>
```
