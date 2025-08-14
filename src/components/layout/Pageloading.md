# PageLoading 组件使用指南

`PageLoading` 是一个多功能的状态展示组件，用于显示页面的不同状态，包括加载中、错误、空数据、成功等状态。

## 功能特性

- ✅ 多种状态类型：loading、error、empty、success
- ✅ 自定义标题和副标题
- ✅ 错误状态支持重试功能
- ✅ 可自定义图标显示
- ✅ 响应式设计
- ✅ 便捷的子组件

## 基础用法

### 1. 加载状态

```tsx
import { PageLoading, LoadingState } from '@/components/layout/Pageloading'

// 使用主组件
function MyPage() {
  return (
    <PageLoading 
      type="loading" 
      title="正在加载数据" 
      subtitle="请稍候片刻" 
    />
  )
}

// 使用便捷组件
function MyPage() {
  return <LoadingState title="正在加载数据" subtitle="请稍候片刻" />
}
```

### 2. 错误状态

```tsx
import { PageLoading, ErrorState } from '@/components/layout/Pageloading'

function MyPage() {
  const handleRetry = () => {
    // 重新加载数据
    console.log('重新加载')
  }

  return (
    <PageLoading 
      type="error" 
      title="加载失败" 
      subtitle="网络连接异常，请检查网络设置"
      onRetry={handleRetry}
    />
  )
}

// 使用便捷组件
function MyPage() {
  return (
    <ErrorState 
      title="加载失败" 
      subtitle="网络连接异常，请检查网络设置"
      onRetry={() => console.log('重新加载')}
    />
  )
}
```

### 3. 空数据状态

```tsx
import { PageLoading, EmptyState } from '@/components/layout/Pageloading'

function MyPage() {
  return (
    <PageLoading 
      type="empty" 
      title="暂无数据" 
      subtitle="当前没有相关数据，请稍后再试" 
    />
  )
}

// 使用便捷组件
function MyPage() {
  return <EmptyState title="暂无数据" subtitle="当前没有相关数据，请稍后再试" />
}
```

### 4. 成功状态

```tsx
import { PageLoading, SuccessState } from '@/components/layout/Pageloading'

function MyPage() {
  return (
    <PageLoading 
      type="success" 
      title="加载完成" 
      subtitle="数据已成功加载" 
    />
  )
}

// 使用便捷组件
function MyPage() {
  return <SuccessState title="加载完成" subtitle="数据已成功加载" />
}
```

## 与 useLoad 钩子结合使用

```tsx
import { usePageLoad } from '@/usehooks'
import { PageLoading } from '@/components/layout/Pageloading'

function HomePage() {
  const { data, error, loading, refresh } = usePageLoad({
    url: '/api/home/data',
    pageName: '首页'
  })

  // 加载状态
  if (loading) {
    return <PageLoading type="loading" title="正在加载首页数据" />
  }

  // 错误状态
  if (error) {
    return (
      <PageLoading 
        type="error" 
        title="加载失败" 
        subtitle={error}
        onRetry={refresh}
      />
    )
  }

  // 空数据状态
  if (!data || (Array.isArray(data) && data.length === 0)) {
    return <PageLoading type="empty" title="暂无数据" />
  }

  // 正常显示数据
  return (
    <div>
      <h1>首页内容</h1>
      {/* 渲染数据 */}
    </div>
  )
}
```

## 自定义样式

```tsx
import { PageLoading } from '@/components/layout/Pageloading'

function MyPage() {
  return (
    <PageLoading 
      type="loading"
      title="自定义标题"
      subtitle="自定义副标题"
      showIcon={true}
      className="bg-gray-50 min-h-screen"
    />
  )
}
```

## 隐藏图标

```tsx
import { PageLoading } from '@/components/layout/Pageloading'

function MyPage() {
  return (
    <PageLoading 
      type="loading"
      title="仅显示文字"
      showIcon={false}
    />
  )
}
```

## API 参考

### PageLoading 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `type` | `'loading' \| 'error' \| 'empty' \| 'success'` | `'loading'` | 状态类型 |
| `title` | `string` | - | 主标题 |
| `subtitle` | `string` | - | 副标题 |
| `onRetry` | `() => void` | - | 重试回调（仅 error 状态） |
| `showIcon` | `boolean` | `true` | 是否显示图标 |
| `className` | `string` | `''` | 自定义样式类 |

### 便捷组件

| 组件 | 说明 | 特殊属性 |
|------|------|----------|
| `LoadingState` | 加载状态 | `title`, `subtitle` |
| `ErrorState` | 错误状态 | `title`, `subtitle`, `onRetry` |
| `EmptyState` | 空数据状态 | `title`, `subtitle` |
| `SuccessState` | 成功状态 | `title`, `subtitle` |

## 默认文案

### 加载状态
- 标题：`加载中...`
- 副标题：`请稍候`

### 错误状态
- 标题：`加载失败`
- 副标题：`网络异常，请检查网络连接`

### 空数据状态
- 标题：`暂无数据`
- 副标题：`当前没有相关数据`

### 成功状态
- 标题：`加载完成`
- 副标题：`''`（空字符串）

## 最佳实践

1. **与 useLoad 钩子配合使用**
   - 使用 `usePageLoad` 获取数据
   - 根据 loading、error、data 状态显示对应组件

2. **提供有意义的文案**
   - 自定义标题和副标题，让用户了解当前状态
   - 错误状态提供具体的错误信息和解决建议

3. **错误处理**
   - 为错误状态提供重试功能
   - 记录错误日志便于调试

4. **响应式设计**
   - 组件会自动适应不同屏幕尺寸
   - 使用 Tailwind CSS 类名进行样式定制

5. **性能优化**
   - 组件轻量级，不会影响页面性能
   - 可以根据需要隐藏图标减少渲染开销 