# Checkbox 组件

基于 **Composable 设计模式** 的通用复选框组件，参考 shadcn/ui 设计规范，专为移动端优化。

## ✨ 特性

- 🧩 **Composable 设计模式** - 灵活的组件组合方式
- 🎨 **高度可定制** - 多种尺寸、颜色和形状变体
- 🔄 **受控/非受控模式** - 支持两种状态管理方式
- ♿ **无障碍友好** - 遵循 ARIA 最佳实践
- 📱 **移动端优化** - 触摸友好的交互体验
- 💎 **现代设计** - 参考 shadcn/ui 设计规范

## 📦 安装

组件已内置在项目中，无需额外安装。

```tsx
import { Checkbox } from '@/components/ui/Checkbox'
```

## 🚀 基础用法

### 非受控模式（推荐）

```tsx
<Checkbox defaultChecked>
  <Checkbox.Indicator />
  <Checkbox.Label>接受用户协议</Checkbox.Label>
</Checkbox>
```

### 受控模式

```tsx
const [checked, setChecked] = useState(false)

<Checkbox checked={checked} onCheckedChange={setChecked}>
  <Checkbox.Indicator />
  <Checkbox.Label>记住我</Checkbox.Label>
</Checkbox>
```

## 🎯 组件 API

### Checkbox (Root)

根组件，提供状态管理和上下文。

| 属性 | 类型 | 默认值 | 说明 |
|-----|------|--------|------|
| checked | `boolean` | - | 受控状态 |
| defaultChecked | `boolean` | `false` | 默认选中状态（非受控） |
| disabled | `boolean` | `false` | 禁用状态 |
| onCheckedChange | `(checked: boolean) => void` | - | 状态变化回调 |
| className | `string` | - | 自定义样式类 |

### Checkbox.Indicator

复选框指示器，显示选中/未选中状态。

| 属性 | 类型 | 默认值 | 说明 |
|-----|------|--------|------|
| variant | `'default' \| 'rounded' \| 'circle'` | `'default'` | 形状变体 |
| size | `'sm' \| 'md' \| 'lg'` | `'md'` | 尺寸 |
| color | `'primary' \| 'success' \| 'warning' \| 'premium'` | `'primary'` | 颜色主题 |
| className | `string` | - | 自定义样式类 |

### Checkbox.Label

复选框文本标签。

| 属性 | 类型 | 默认值 | 说明 |
|-----|------|--------|------|
| size | `'sm' \| 'md' \| 'lg'` | `'md'` | 文字尺寸 |
| className | `string` | - | 自定义样式类 |

### Checkbox.Description

辅助描述文本。

| 属性 | 类型 | 默认值 | 说明 |
|-----|------|--------|------|
| className | `string` | - | 自定义样式类 |

## 📚 使用示例

### 不同尺寸

```tsx
{/* 小尺寸 */}
<Checkbox>
  <Checkbox.Indicator size="sm" />
  <Checkbox.Label size="sm">小尺寸</Checkbox.Label>
</Checkbox>

{/* 中尺寸（默认） */}
<Checkbox>
  <Checkbox.Indicator size="md" />
  <Checkbox.Label size="md">中尺寸</Checkbox.Label>
</Checkbox>

{/* 大尺寸 */}
<Checkbox>
  <Checkbox.Indicator size="lg" />
  <Checkbox.Label size="lg">大尺寸</Checkbox.Label>
</Checkbox>
```

### 不同颜色主题

```tsx
{/* 主色调 */}
<Checkbox>
  <Checkbox.Indicator color="primary" />
  <Checkbox.Label>主色调</Checkbox.Label>
</Checkbox>

{/* 成功色 */}
<Checkbox>
  <Checkbox.Indicator color="success" />
  <Checkbox.Label>成功色</Checkbox.Label>
</Checkbox>

{/* 警告色 */}
<Checkbox>
  <Checkbox.Indicator color="warning" />
  <Checkbox.Label>警告色</Checkbox.Label>
</Checkbox>

{/* 高级渐变 */}
<Checkbox>
  <Checkbox.Indicator color="premium" />
  <Checkbox.Label>高级渐变</Checkbox.Label>
</Checkbox>
```

### 不同形状

```tsx
{/* 默认圆角 */}
<Checkbox>
  <Checkbox.Indicator variant="default" />
  <Checkbox.Label>默认圆角</Checkbox.Label>
</Checkbox>

{/* 中等圆角 */}
<Checkbox>
  <Checkbox.Indicator variant="rounded" />
  <Checkbox.Label>中等圆角</Checkbox.Label>
</Checkbox>

{/* 圆形 */}
<Checkbox>
  <Checkbox.Indicator variant="circle" />
  <Checkbox.Label>圆形</Checkbox.Label>
</Checkbox>
```

### 带描述文本

```tsx
<Checkbox>
  <Checkbox.Indicator color="primary" />
  <View className="flex-1">
    <Checkbox.Label>接收邮件通知</Checkbox.Label>
    <Checkbox.Description>
      我们将向您发送产品更新和营销信息
    </Checkbox.Description>
  </View>
</Checkbox>
```

### 禁用状态

```tsx
{/* 禁用未选中 */}
<Checkbox disabled>
  <Checkbox.Indicator />
  <Checkbox.Label>禁用状态</Checkbox.Label>
</Checkbox>

{/* 禁用已选中 */}
<Checkbox defaultChecked disabled>
  <Checkbox.Indicator />
  <Checkbox.Label>禁用且选中</Checkbox.Label>
</Checkbox>
```

### 多选功能列表

```tsx
const [features, setFeatures] = useState(['feature1', 'feature2'])

const handleChange = (featureId: string, checked: boolean) => {
  setFeatures(
    checked
      ? [...features, featureId]
      : features.filter(f => f !== featureId)
  )
}

<View>
  <Checkbox
    checked={features.includes('feature1')}
    onCheckedChange={(checked) => handleChange('feature1', checked)}
  >
    <Checkbox.Indicator />
    <Checkbox.Label>功能一</Checkbox.Label>
  </Checkbox>
  
  <Checkbox
    checked={features.includes('feature2')}
    onCheckedChange={(checked) => handleChange('feature2', checked)}
  >
    <Checkbox.Indicator />
    <Checkbox.Label>功能二</Checkbox.Label>
  </Checkbox>
</View>
```

### 协议同意场景

```tsx
const [agreement, setAgreement] = useState(false)

<View>
  <Checkbox checked={agreement} onCheckedChange={setAgreement}>
    <Checkbox.Indicator color="premium" variant="rounded" />
    <View className="flex-1">
      <Checkbox.Label>
        我已阅读并同意《用户协议》和《隐私政策》
      </Checkbox.Label>
    </View>
  </Checkbox>
  
  <Button disabled={!agreement} variant="primary" fullWidth>
    继续注册
  </Button>
</View>
```

## 🎨 Composable 设计模式

Composable 设计模式是一种现代化的组件设计理念，核心思想是将组件拆分为更小的、可组合的子组件。

### 优势

1. **灵活性** - 可以自由组合子组件，创建各种布局
2. **可定制性** - 每个子组件都可以独立定制样式和行为
3. **可维护性** - 组件职责清晰，易于理解和维护
4. **可扩展性** - 容易添加新的子组件而不影响现有功能

### 为什么使用 Composable 模式？

传统的 Checkbox 组件通常将所有功能打包在一起：

```tsx
// ❌ 传统方式 - 不够灵活
<Checkbox label="同意协议" description="请阅读条款" />
```

Composable 模式让您可以自由组合：

```tsx
// ✅ Composable 方式 - 灵活可控
<Checkbox>
  <Checkbox.Indicator />
  <View className="flex-1">
    <Checkbox.Label>同意协议</Checkbox.Label>
    <Checkbox.Description>请阅读条款</Checkbox.Description>
  </View>
</Checkbox>
```

这种方式让您可以：
- 自由调整子组件顺序
- 添加自定义元素（如图标、徽章等）
- 精确控制每个部分的样式
- 轻松创建复杂布局

## 🔧 高级用法

### 自定义样式

```tsx
<Checkbox>
  <Checkbox.Indicator 
    className="shadow-lg"
    color="premium" 
    variant="circle"
    size="lg"
  />
  <Checkbox.Label className="font-bold text-purple-600">
    VIP 特权
  </Checkbox.Label>
</Checkbox>
```

### 多列布局

```tsx
<View className="grid grid-cols-2 gap-3">
  {technologies.map(tech => (
    <Checkbox key={tech}>
      <Checkbox.Indicator size="sm" variant="rounded" />
      <Checkbox.Label size="sm">{tech}</Checkbox.Label>
    </Checkbox>
  ))}
</View>
```

## 💡 最佳实践

1. **使用非受控模式** - 对于简单表单，使用 `defaultChecked`
2. **使用受控模式** - 当需要与外部状态同步时
3. **提供描述文本** - 帮助用户理解选项含义
4. **合理使用尺寸** - 移动端建议使用 `md` 或 `lg`
5. **禁用状态提示** - 对禁用的选项提供说明
6. **无障碍支持** - 确保 Label 清晰易懂

## 🎯 实际应用场景

- ✅ 用户协议同意
- ✅ 功能开关设置
- ✅ 多选筛选器
- ✅ 权限配置
- ✅ 偏好设置
- ✅ 任务清单
- ✅ 表单多选

## 📱 小程序注意事项

1. **性能优化** - 避免在列表中渲染大量 Checkbox
2. **触摸区域** - 确保点击区域足够大（至少 44px）
3. **视觉反馈** - 使用 `active:scale-95` 提供点击反馈
4. **状态同步** - 注意受控模式下的状态更新时机

## 🔗 相关组件

- [Switch](/src/components/ui/Switch.tsx) - 开关组件
- [Radio](/src/components/ui/Radio.tsx) - 单选框组件
- [Button](/src/components/ui/Button.tsx) - 按钮组件

## 📖 参考资源

- [shadcn/ui Checkbox](https://ui.shadcn.com/docs/components/checkbox)
- [Radix UI Checkbox](https://www.radix-ui.com/docs/primitives/components/checkbox)
- [WAI-ARIA Checkbox Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/)

