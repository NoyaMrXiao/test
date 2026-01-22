# 组件库使用指南

基于 TailwindCSS 的夜店风格组件库，提供统一的UI设计系统。

## 导入方式

```typescript
import { 
  Button, 
  Card, 
  Typography, 
  Badge, 
  Container,
  PerfumeCard,
  DeviceCard,
  Input,
  Modal,
  Progress,
  Loading,
  Avatar,
  Divider,
  Switch,
  NavigationBar,
  TabBar,
  TabItem
} from '../../components'
```

## 基础组件

### Button 按钮组件

```typescript
<Button variant="primary" size="md" onClick={handleClick}>
  主要按钮
</Button>

<Button variant="secondary" size="sm" loading>
  加载中
</Button>

<Button variant="premium" size="lg" fullWidth>
  高级按钮
</Button>
```

**属性:**
- `variant`: 'primary' | 'secondary' | 'outline' | 'ghost' | 'premium'
- `size`: 'sm' | 'md' | 'lg'
- `loading`: boolean
- `fullWidth`: boolean
- `disabled`: boolean

### Card 卡片组件

```typescript
<Card variant="glass" padding="md">
  <Typography>卡片内容</Typography>
</Card>

<Card variant="premium" padding="lg">
  <Typography color="white">高级卡片</Typography>
</Card>
```

**属性:**
- `variant`: 'default' | 'glass' | 'premium' | 'neon'
- `padding`: 'sm' | 'md' | 'lg'

### Typography 文字组件

```typescript
<Typography variant="h1" color="neon" glow>
  标题文字
</Typography>

<Typography variant="body1" color="secondary">
  正文内容
</Typography>
```

**属性:**
- `variant`: 'h1' | 'h2' | 'h3' | 'h4' | 'body1' | 'body2' | 'caption'
- `color`: 'primary' | 'secondary' | 'neon' | 'pink' | 'green' | 'white'
- `glow`: boolean

### Badge 徽章组件

```typescript
<Badge variant="primary" size="md">
  热门
</Badge>
```

**属性:**
- `variant`: 'primary' | 'secondary' | 'success' | 'warning' | 'error'
- `size`: 'sm' | 'md' | 'lg'

### Input 输入框组件

```typescript
<Input
  variant="glass"
  size="md"
  placeholder="输入内容"
  leftIcon={<Text>🔍</Text>}
  fullWidth
/>

<Input
  variant="neon"
  label="用户名"
  error="用户名不能为空"
  value={username}
  onInput={(e) => setUsername(e.detail.value)}
/>
```

**属性:**
- `variant`: 'default' | 'glass' | 'neon'
- `size`: 'sm' | 'md' | 'lg'
- `label`: string
- `error`: string
- `leftIcon`: ReactNode
- `rightIcon`: ReactNode
- `fullWidth`: boolean

### Modal 弹窗组件

```typescript
<Modal
  visible={showModal}
  title="确认删除"
  onClose={() => setShowModal(false)}
  onConfirm={handleDelete}
  onCancel={() => setShowModal(false)}
  variant="glass"
>
  <Typography>确定要删除这个项目吗？</Typography>
</Modal>
```

**属性:**
- `visible`: boolean
- `title`: string
- `onClose`: () => void
- `onConfirm`: () => void
- `onCancel`: () => void
- `variant`: 'default' | 'glass' | 'premium'
- `size`: 'sm' | 'md' | 'lg'
- `maskClosable`: boolean

### Progress 进度条组件

```typescript
<Progress
  percent={75}
  variant="neon"
  size="md"
  label="正在分析香水成分"
  animated
/>

<Progress
  percent={50}
  variant="pink"
  showText={false}
  size="lg"
/>
```

**属性:**
- `percent`: number
- `variant`: 'default' | 'neon' | 'pink' | 'green'
- `size`: 'sm' | 'md' | 'lg'
- `showText`: boolean
- `textPosition`: 'inside' | 'outside'
- `animated`: boolean
- `label`: string

### Loading 加载组件

```typescript
<Loading type="neon-ring" size="md" text="加载中..." />

<Loading type="dots" variant="pink" size="lg" />

<Loading type="spinner" fullScreen text="正在处理..." />
```

**属性:**
- `type`: 'spinner' | 'dots' | 'pulse' | 'bars' | 'neon-ring'
- `size`: 'sm' | 'md' | 'lg'
- `variant`: 'default' | 'neon' | 'pink' | 'green'
- `text`: string
- `fullScreen`: boolean
- `overlay`: boolean

### Avatar 头像组件

```typescript
<Avatar
  src="/path/to/avatar.jpg"
  size="lg"
  variant="neon"
  bordered
/>

<Avatar
  placeholder="用户名"
  size="md"
  variant="pink"
  onClick={() => console.log('点击头像')}
/>

<Avatar
  icon={<Text>👤</Text>}
  size="sm"
  variant="green"
  shape="square"
/>
```

**属性:**
- `src`: string
- `size`: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
- `variant`: 'default' | 'neon' | 'pink' | 'green'
- `shape`: 'circle' | 'square'
- `placeholder`: string
- `icon`: ReactNode
- `bordered`: boolean
- `onClick`: () => void

### Divider 分割线组件

```typescript
<Divider />

<Divider variant="neon" glow>
  或者
</Divider>

<Divider orientation="vertical" size="lg" />
```

**属性:**
- `orientation`: 'horizontal' | 'vertical'
- `variant`: 'default' | 'neon' | 'pink' | 'green'
- `size`: 'sm' | 'md' | 'lg'
- `textAlign`: 'left' | 'center' | 'right'
- `dashed`: boolean
- `glow`: boolean

### Switch 开关组件

```typescript
<Switch
  checked={isEnabled}
  onChange={setIsEnabled}
  variant="neon"
  size="md"
  label="启用通知"
/>

<Switch
  checked={soundEnabled}
  onChange={setSoundEnabled}
  variant="pink"
  disabled={!isEnabled}
  labelPosition="left"
>
  <Typography>声音提醒</Typography>
</Switch>
```

**属性:**
- `checked`: boolean
- `onChange`: (checked: boolean) => void
- `variant`: 'default' | 'neon' | 'pink' | 'green'
- `size`: 'sm' | 'md' | 'lg'
- `disabled`: boolean
- `label`: string
- `labelPosition`: 'left' | 'right'

### NavigationBar 导航栏组件

```typescript
<NavigationBar
  title="页面标题"
  showBack
  onBack={() => console.log('返回')}
  variant="glass"
  textColor="neon"
  glow
/>

<NavigationBar
  title="自定义导航"
  variant="neon"
  leftContent={<Button variant="ghost">菜单</Button>}
  rightContent={<Button variant="ghost">设置</Button>}
  fixed
/>
```

**属性:**
- `title`: string
- `showBack`: boolean
- `onBack`: () => void
- `leftContent`: ReactNode
- `rightContent`: ReactNode
- `variant`: 'default' | 'glass' | 'neon' | 'transparent'
- `textColor`: 'primary' | 'secondary' | 'neon' | 'pink' | 'green' | 'white'
- `glow`: boolean
- `fixed`: boolean
- `bordered`: boolean
- `height`: 'sm' | 'md' | 'lg'

### TabBar 标签栏组件

```typescript
const tabItems: TabItem[] = [
  {
    key: 'home',
    label: '首页',
    icon: <Text>🏠</Text>,
    activeIcon: <Text>🏠</Text>,
    badge: 5
  },
  {
    key: 'discover',
    label: '发现',
    icon: <Text>🔍</Text>,
    activeIcon: <Text>🔍</Text>
  },
  {
    key: 'profile',
    label: '我的',
    icon: <Text>👤</Text>,
    activeIcon: <Text>👤</Text>,
    badge: 'NEW'
  }
]

<TabBar
  items={tabItems}
  activeKey={activeTab}
  onChange={setActiveTab}
  variant="glass"
  fixed
  glow
/>
```

**属性:**
- `items`: TabItem[]
- `activeKey`: string
- `onChange`: (key: string) => void
- `variant`: 'default' | 'glass' | 'neon' | 'floating'
- `position`: 'top' | 'bottom'
- `size`: 'sm' | 'md' | 'lg'
- `animated`: boolean
- `showBadge`: boolean
- `fixed`: boolean
- `safeArea`: boolean
- `glow`: boolean

**TabItem 类型:**
```typescript
interface TabItem {
  key: string
  label: string
  icon?: ReactNode
  activeIcon?: ReactNode
  badge?: number | string
  disabled?: boolean
}
```

## 布局组件

### Container 容器组件

```typescript
<Container>
  <View>页面内容</View>
</Container>

<Container padding={false}>
  <View>无内边距页面</View>
</Container>
```

**属性:**
- `padding`: boolean - 是否添加默认内边距

## 业务组件

### PerfumeCard 香水卡片

```typescript
<PerfumeCard
  perfume={{
    id: 1,
    name: '夜幕魅影',
    description: '神秘性感，适合夜店氛围',
    image: '/path/to/image.jpg',
    price: 29.9,
    tag: '🔥 热门'
  }}
  onExperience={(perfume) => console.log('体验:', perfume)}
  onChangePerfume={() => console.log('换一款')}
  showActions={true}
/>
```

### DeviceCard 设备卡片

```typescript
<DeviceCard
  device={{
    id: '1',
    name: '夜色酒吧香氛站',
    address: '朝阳区工体北路88号',
    distance: 0.5,
    status: 'online'
  }}
  onNavigation={(device) => console.log('导航:', device)}
  onExperience={(device) => console.log('体验:', device)}
/>
```

## 样式主题

组件库使用以下颜色主题：

- **主要颜色**: bg-primary, text-primary
- **次要颜色**: bg-secondary, text-secondary  
- **霓虹蓝**: accent-neon (#00ffff)
- **霓虹粉**: accent-pink (#ff00ff)
- **霓虹紫**: accent-purple (#8a2be2)
- **霓虹绿**: accent-green (#00ff00)

## 最佳实践

1. **统一使用组件库**: 避免直接写 TailwindCSS 类，优先使用组件库
2. **类型安全**: 充分利用 TypeScript 类型检查
3. **响应式设计**: 组件已内置响应式支持
4. **性能优化**: 按需导入组件，避免打包体积过大

## 扩展组件

如需添加新组件：

1. 在 `src/components/ui/` 或 `src/components/business/` 创建组件
2. 在 `src/components/index.ts` 中导出
3. 遵循现有的设计规范和类型定义

## 示例页面转换

将现有页面转换为使用组件库：

```typescript
// 原来的写法
<View className="min-h-screen bg-gradient-dark p-5">
  <View className="bg-glass-bg backdrop-blur-glass-strong border border-glass-border rounded-3xl p-6">
    <Text className="text-2xl font-bold text-accent-neon text-shadow-neon">
      标题
    </Text>
  </View>
</View>

// 使用组件库
<Container>
  <Card variant="glass" padding="md">
    <Typography variant="h3" color="neon" glow>
      标题
    </Typography>
  </Card>
</Container>
```

## 常见用例

### 带导航栏的页面
```typescript
<Container padding={false}>
  <NavigationBar
    title="香水商城"
    variant="glass"
    textColor="neon"
    glow
    fixed
  />
  
  <View className="pt-14">
    <Card variant="glass" padding="lg">
      <Typography variant="h2" color="neon" glow>
        内容区域
      </Typography>
    </Card>
  </View>
</Container>
```

### 底部Tab页面
```typescript
const [activeTab, setActiveTab] = useState('home')

const tabItems: TabItem[] = [
  {
    key: 'home',
    label: '首页',
    icon: <Text>🏠</Text>,
    badge: 2
  },
  {
    key: 'scan',
    label: '扫描',
    icon: <Text>📱</Text>
  },
  {
    key: 'profile',
    label: '我的',
    icon: <Text>👤</Text>
  }
]

<Container padding={false}>
  <View className="pb-16">
    {/* 页面内容 */}
  </View>
  
  <TabBar
    items={tabItems}
    activeKey={activeTab}
    onChange={setActiveTab}
    variant="glass"
    fixed
    glow
  />
</Container>
```

### 表单页面
```typescript
<Container>
  <Card variant="glass" padding="lg">
    <Typography variant="h2" color="neon" glow className="mb-6">
      用户设置
    </Typography>
    
    <View className="space-y-4">
      <Input
        label="昵称"
        variant="glass"
        fullWidth
        placeholder="输入你的昵称"
      />
      
      <Divider />
      
      <Switch
        label="推送通知"
        variant="neon"
        checked={notifications}
        onChange={setNotifications}
      />
      
      <Switch
        label="声音提醒"
        variant="pink"
        checked={soundEnabled}
        onChange={setSoundEnabled}
        disabled={!notifications}
      />
    </View>
    
    <View className="mt-6 flex gap-3">
      <Button variant="outline" fullWidth>
        取消
      </Button>
      <Button variant="primary" fullWidth>
        保存
      </Button>
    </View>
  </Card>
</Container>
```

### 加载状态页面
```typescript
<Container>
  <Card variant="glass" padding="lg">
    <View className="text-center">
      <Loading type="neon-ring" size="lg" text="AI正在分析你的喜好..." />
      <Progress percent={progress} variant="neon" className="mt-4" />
    </View>
  </Card>
</Container> 