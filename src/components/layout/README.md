# 自定义Layout组件使用说明

## 概述

本项目提供了一套完整的自定义UI组件，包括：
- 自定义悬浮Tab栏
- 自定义导航栏
- 页面布局组件

## 组件说明

### 1. CustomTabBar - 自定义悬浮Tab栏

悬浮在页面底部的Tab栏，AI定制按钮居中突出显示。

**使用方法：**
```tsx
import { CustomTabBar } from '@/components/layout'

<CustomTabBar selected={0} />
```

**特点：**
- 悬浮设计，带有毛玻璃效果
- AI定制按钮采用渐变背景和发光效果
- 活跃状态有视觉反馈
- 自动根据当前页面显示选中状态

### 2. CustomNavigationBar - 自定义导航栏

自定义的页面导航栏，支持自定义标题、返回按钮和右侧操作按钮。

**使用方法：**
```tsx
import { CustomNavigationBar } from '@/components/layout'

<CustomNavigationBar 
  title="页面标题"
  showBack={true}
  rightButton={{
    text: "保存",
    onClick: () => console.log('保存')
  }}
/>
```

**属性：**
- `title`: 页面标题
- `showBack`: 是否显示返回按钮
- `backgroundColor`: 背景色类名
- `textColor`: 文字颜色类名
- `rightButton`: 右侧按钮配置
- `onBack`: 自定义返回事件

### 3. PageLayout - 页面布局组件

包含自定义导航栏的完整页面布局。

**使用方法：**
```tsx
import { PageLayout } from '@/components/layout'

<PageLayout title="我的页面">
  <View>页面内容</View>
</PageLayout>
```

### 4. TabLayout - Tab页面布局组件

包含自定义Tab栏的页面布局，用于Tab页面。

**使用方法：**
```tsx
import { TabLayout } from '@/components/layout'

<TabLayout>
  <View>Tab页面内容</View>
</TabLayout>
```

## 配置说明

### app.config.ts

```typescript
export default defineAppConfig({
  window: {
    navigationStyle: 'custom' // 启用自定义导航栏
  },
  tabBar: {
    custom: true, // 启用自定义Tab栏
    list: [
      { pagePath: 'pages/index/index', text: '首页' },
      { pagePath: 'pages/ai-chat/index', text: '定制香水' },
      { pagePath: 'pages/my/index', text: '我的' }
    ]
  }
})
```

## 样式说明

所有组件都使用了TailwindCSS进行样式设计，包括：
- 毛玻璃效果：`backdrop-blur-md`
- 渐变背景：`bg-gradient-to-r from-cyan-400 to-blue-500`
- 发光效果：`shadow-cyan-500/50`
- 动画效果：`transition-all duration-300`

## 首页快速入口

首页已添加三个快速入口：
1. **附近设备** - 跳转到附近设备页面
2. **我的配方** - 跳转到我的配方页面
3. **客服中心** - 跳转到客服中心页面

## 注意事项

1. 使用自定义导航栏时，需要为页面内容添加适当的上边距（`pt-22`）
2. 使用自定义Tab栏时，需要为页面内容添加适当的下边距（`pb-24`）
3. 所有组件都支持TypeScript类型检查
4. 确保页面配置正确，特别是Tab页面的路由配置 