# Textarea 组件

基于 Taro 的通用多行文本输入组件，与 Input 组件保持一致的设计风格，支持多种样式变体和丰富的功能配置。

## ✨ 特性

- 🎨 **多种样式变体** - 支持 minimal、underline、filled、outlined、rounded 五种风格
- 📏 **灵活尺寸** - 提供 sm、md、lg 三种尺寸选择
- 🔢 **字符计数** - 可选的字符计数功能，支持最大长度限制
- 📱 **小程序优化** - 针对微信小程序键盘交互优化
- 🎯 **自适应高度** - 支持自动高度或固定高度模式
- ♿ **表单友好** - 支持 label、error 提示等表单元素
- 💎 **现代设计** - 精美的过渡动画和交互反馈

## 📦 安装

组件已内置在项目中，无需额外安装。

```tsx
import { Textarea } from '@/components/ui/Textarea'
```

## 🚀 基础用法

### 简单文本域

```tsx
<Textarea 
  placeholder="请输入内容..."
  value={value}
  onInput={(e) => setValue(e.detail.value)}
/>
```

### 带标签和错误提示

```tsx
<Textarea
  label="个人简介"
  placeholder="请输入您的个人简介..."
  error={error}
  value={value}
  onInput={(e) => setValue(e.detail.value)}
/>
```

### 字符计数

```tsx
<Textarea
  label="留言"
  placeholder="请输入留言..."
  showCount
  maxlength={200}
  value={value}
  onInput={(e) => setValue(e.detail.value)}
/>
```

## 🎯 组件 API

### Props

| 属性 | 类型 | 默认值 | 说明 |
|-----|------|--------|------|
| variant | `'minimal' \| 'underline' \| 'filled' \| 'outlined' \| 'rounded'` | `'outlined'` | 样式变体 |
| size | `'sm' \| 'md' \| 'lg'` | `'md'` | 尺寸 |
| label | `string` | - | 标签文本 |
| error | `string` | - | 错误提示信息 |
| fullWidth | `boolean` | `true` | 是否占满父容器宽度 |
| showCount | `boolean` | `false` | 是否显示字符计数 |
| autoHeight | `boolean` | `false` | 是否自适应内容高度 |
| minHeight | `number` | - | 最小高度（px），仅在 autoHeight 为 false 时生效 |
| adjustPosition | `boolean` | `true` | 键盘弹起时自动调整位置 |
| holdKeyboard | `boolean` | `false` | 点击键盘上的按钮时是否保持键盘不收起 |
| cursorSpacing | `number` | `30` | 光标与键盘的距离（px） |
| containerClassName | `string` | - | 容器自定义样式类 |

### 继承的 Taro TextareaProps

组件继承了所有 Taro `Textarea` 组件的原生属性，包括：

- `placeholder` - 占位文本
- `placeholderStyle` - 占位文本样式
- `disabled` - 禁用状态
- `maxlength` - 最大输入长度（-1 表示不限制）
- `focus` - 获取焦点
- `value` - 输入框的值
- `onInput` - 输入时触发
- `onFocus` - 聚焦时触发
- `onBlur` - 失焦时触发
- `onConfirm` - 点击完成按钮时触发
- 等等...

## 📚 使用示例

### 不同样式变体

```tsx
{/* Minimal - 无边框 */}
<Textarea 
  variant="minimal"
  placeholder="Minimal 样式..."
/>

{/* Underline - 下划线 */}
<Textarea 
  variant="underline"
  placeholder="Underline 样式..."
/>

{/* Filled - 填充背景 */}
<Textarea 
  variant="filled"
  placeholder="Filled 样式..."
/>

{/* Outlined - 边框（默认） */}
<Textarea 
  variant="outlined"
  placeholder="Outlined 样式..."
/>

{/* Rounded - 圆角 */}
<Textarea 
  variant="rounded"
  placeholder="Rounded 样式..."
/>
```

### 不同尺寸

不同尺寸会影响文本大小、内边距和默认高度：
- `sm`: 文本 14px，默认高度 100px
- `md`: 文本 16px，默认高度 140px（默认）
- `lg`: 文本 18px，默认高度 180px

```tsx
{/* 小尺寸 */}
<Textarea 
  size="sm"
  label="小尺寸文本域"
  placeholder="请输入..."
/>

{/* 中尺寸（默认） */}
<Textarea 
  size="md"
  label="中尺寸文本域"
  placeholder="请输入..."
/>

{/* 大尺寸 */}
<Textarea 
  size="lg"
  label="大尺寸文本域"
  placeholder="请输入..."
/>
```

### 自适应高度

```tsx
{/* 根据内容自动调整高度 */}
<Textarea
  label="自适应高度"
  placeholder="输入内容会自动调整高度..."
  autoHeight
  value={value}
  onInput={(e) => setValue(e.detail.value)}
/>
```

### 固定高度

```tsx
{/* 指定固定最小高度 */}
<Textarea
  label="固定高度"
  placeholder="固定 150px 高度..."
  minHeight={150}
  value={value}
  onInput={(e) => setValue(e.detail.value)}
/>
```

### 表单验证

```tsx
function FormExample() {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  const handleInput = (e) => {
    const newValue = e.detail.value
    setValue(newValue)
    
    if (newValue.length < 10) {
      setError('至少输入 10 个字符')
    } else {
      setError('')
    }
  }

  return (
    <Textarea
      label="反馈建议"
      placeholder="请输入您的反馈建议..."
      error={error}
      showCount
      maxlength={500}
      value={value}
      onInput={handleInput}
    />
  )
}
```

### 禁用状态

```tsx
<Textarea
  label="已禁用"
  placeholder="此文本域已禁用"
  disabled
  value="不可编辑的内容"
/>
```

### 完整表单示例

```tsx
function FeedbackForm() {
  const [formData, setFormData] = useState({
    name: '',
    feedback: ''
  })
  const [errors, setErrors] = useState({})

  const handleSubmit = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) {
      newErrors.name = '请输入姓名'
    }
    
    if (!formData.feedback.trim()) {
      newErrors.feedback = '请输入反馈内容'
    } else if (formData.feedback.length < 20) {
      newErrors.feedback = '反馈内容至少需要 20 个字符'
    }
    
    setErrors(newErrors)
    
    if (Object.keys(newErrors).length === 0) {
      // 提交表单
      console.log('提交:', formData)
    }
  }

  return (
    <View className="p-4">
      <Input
        label="姓名"
        placeholder="请输入您的姓名"
        error={errors.name}
        value={formData.name}
        onInput={(e) => setFormData({ ...formData, name: e.detail.value })}
      />
      
      <Textarea
        label="反馈内容"
        placeholder="请详细描述您的反馈..."
        error={errors.feedback}
        showCount
        maxlength={500}
        minHeight={150}
        value={formData.feedback}
        onInput={(e) => setFormData({ ...formData, feedback: e.detail.value })}
      />
      
      <Button onClick={handleSubmit}>提交反馈</Button>
    </View>
  )
}
```

### 小程序键盘优化

```tsx
{/* 键盘弹起时自动调整位置，避免遮挡 */}
<Textarea
  label="评论"
  placeholder="说点什么..."
  adjustPosition
  cursorSpacing={50}
  holdKeyboard
  value={value}
  onInput={(e) => setValue(e.detail.value)}
/>
```

## 🎨 样式定制

### 自定义容器样式

```tsx
<Textarea
  containerClassName="shadow-lg"
  placeholder="自定义容器样式..."
/>
```

### 自定义文本样式

```tsx
<Textarea
  className="text-purple-600 font-bold"
  placeholder="自定义文本样式..."
/>
```

## 💡 最佳实践

### 1. 合理使用字符计数

对于有长度限制的输入场景，建议开启字符计数：

```tsx
<Textarea
  showCount
  maxlength={200}
  placeholder="最多输入 200 字..."
/>
```

### 2. 提供清晰的错误提示

使用 `error` 属性提供明确的错误信息：

```tsx
<Textarea
  error="内容不能少于 10 个字符"
  value={value}
/>
```

### 3. 根据场景选择样式

- **表单场景**：使用 `outlined` 或 `filled` 变体
- **评论场景**：使用 `rounded` 变体
- **简洁场景**：使用 `minimal` 或 `underline` 变体

### 4. 优化键盘体验

在小程序中，合理设置键盘相关属性：

```tsx
<Textarea
  adjustPosition={true}  // 自动调整位置
  cursorSpacing={50}     // 增加光标与键盘的距离
  holdKeyboard={true}    // 保持键盘常驻
/>
```

### 5. 性能优化

对于大量文本输入，使用受控组件时注意防抖：

```tsx
import { useDebounceFn } from 'ahooks'

function Example() {
  const [value, setValue] = useState('')
  
  const { run: handleChange } = useDebounceFn(
    (newValue) => {
      // 处理值变化
      setValue(newValue)
    },
    { wait: 300 }
  )
  
  return (
    <Textarea
      value={value}
      onInput={(e) => handleChange(e.detail.value)}
    />
  )
}
```

## 🔗 相关组件

- [Input](/src/components/ui/Input.tsx) - 单行文本输入
- [Button](/src/components/ui/Button.tsx) - 按钮组件
- [Modal](/src/components/ui/Modal.tsx) - 模态框组件

## 📝 注意事项

1. **Text 组件换行**：使用 `<Text>` 组件时，如需换行请设置 `block` 属性
2. **边框样式**：使用 border 时，记得声明 `border-solid`
3. **高度设置**：`minHeight` 仅在 `autoHeight={false}` 时生效
4. **字符计数**：设置 `maxlength={-1}` 时表示不限制长度，但仍会显示已输入字符数
5. **键盘遮挡**：如果遇到键盘遮挡问题，尝试增大 `cursorSpacing` 的值

