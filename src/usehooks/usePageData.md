# usePageData 钩子使用指南

`usePageData` 是一个基于 Taro 框架 `useLoad` 生命周期钩子封装的数据加载钩子，专门用于页面级数据获取，提供了更丰富的功能和更好的用户体验。

## 功能特性

- ✅ 使用 Taro 原生 `useLoad` 生命周期钩子
- ✅ 自动数据加载（页面加载时自动执行）
- ✅ 手动刷新和重新加载
- ✅ 成功/错误回调处理
- ✅ 数据缓存支持
- ✅ 加载状态管理
- ✅ 手动数据设置
- ✅ 页面级数据加载优化
- ✅ 列表数据加载支持

## 基础用法

### 1. 基本页面数据加载

```tsx
import { usePageData } from '@/usehooks'

function MyPage() {
  const { data, error, loading, refresh } = usePageData({
    url: '/api/user/profile',
    pageName: '用户资料页',
    onSuccess: (data) => {
      console.log('数据加载成功:', data)
    },
    onError: (error) => {
      console.error('数据加载失败:', error)
    }
  })

  if (loading) return <div>加载中...</div>
  if (error) return <div>错误: {error}</div>
  if (!data) return <div>暂无数据</div>

  return (
    <div>
      <h1>{data.name}</h1>
      <button onClick={refresh}>刷新</button>
    </div>
  )
}
```

### 2. 页面级数据加载 (usePageData)

```tsx
import { usePageData } from '@/usehooks'

function HomePage() {
  const { data, error, loading, refresh } = usePageData({
    url: '/api/home/data',
    pageName: '首页',
    onSuccess: (data) => {
      Taro.showToast({ title: '数据加载成功', icon: 'success' })
    }
  })

  return (
    <div>
      {loading && <Loading />}
      {error && <ErrorMessage error={error} onRetry={refresh} />}
      {data && <HomeContent data={data} />}
    </div>
  )
}
```

### 3. 列表数据加载 (useListData)

```tsx
import { useListData } from '@/usehooks'

function OrderListPage() {
  const { data, error, loading, refresh } = useListData({
    url: '/api/orders',
    pageSize: 20,
    currentPage: 1,
    postData: {
      status: 'all'
    },
    onSuccess: (data) => {
      console.log('订单列表加载成功:', data)
    }
  })

  return (
    <div>
      {loading && <Loading />}
      {error && <ErrorMessage error={error} onRetry={refresh} />}
      {data && (
        <div>
          {data.map(order => (
            <OrderItem key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  )
}
```

### 4. 兼容性用法 (useLoad - 已废弃)

```tsx
import { useLoad } from '@/usehooks'

function SearchPage() {
  const { data, error, loading, refresh, setData } = useLoad({
    url: '/api/search',
    pageName: '搜索页面',
    postData: { keyword: '' }
  })

  const handleSearch = (keyword: string) => {
    // 手动触发搜索
    refresh()
  }

  const clearResults = () => {
    // 手动清空数据
    setData(null)
  }

  return (
    <div>
      <SearchInput onSearch={handleSearch} />
      <button onClick={clearResults}>清空结果</button>
      
      {loading && <Loading />}
      {error && <ErrorMessage error={error} />}
      {data && <SearchResults data={data} />}
    </div>
  )
}
```

## 与 PageLoading 组件结合使用

```tsx
import { usePageData } from '@/usehooks'
import { PageLoading } from '@/components/layout/Pageloading'

function HomePage() {
  const { data, error, loading, refresh } = usePageData({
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

## API 参考

### usePageData 参数

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `url` | `string` | - | 请求地址 |
| `method` | `'GET' \| 'POST'` | `'GET'` | 请求方法 |
| `postData` | `Record<string, any>` | - | POST 请求数据 |
| `isAuthRequired` | `boolean` | `true` | 是否需要认证 |
| `isDev` | `boolean` | `true` | 是否为开发环境 |
| `cacheKey` | `string` | - | 缓存键名 |
| `onSuccess` | `(data: any) => void` | - | 成功回调 |
| `onError` | `(error: string) => void` | - | 错误回调 |
| `pageName` | `string` | - | 页面名称，用于日志记录 |

### usePageData 返回值

| 属性 | 类型 | 说明 |
|------|------|------|
| `data` | `T \| null` | 加载的数据 |
| `error` | `string \| null` | 错误信息 |
| `loading` | `boolean` | 加载状态 |
| `refresh` | `() => void` | 手动刷新函数 |
| `reload` | `() => void` | 重新加载函数 |
| `setData` | `(data: T \| null) => void` | 手动设置数据 |

### useListData 额外参数

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `pageSize` | `number` | `10` | 每页数量 |
| `currentPage` | `number` | `1` | 当前页码 |

## 生命周期说明

### Taro useLoad 生命周期

- **触发时机**: 页面加载时自动触发
- **执行顺序**: 在组件挂载后立即执行
- **数据获取**: 自动发起网络请求获取数据
- **状态管理**: 自动管理 loading、error、data 状态

### 与 useEffect 的区别

| 特性 | Taro useLoad | useEffect |
|------|-------------|-----------|
| 触发时机 | 页面加载时 | 组件挂载/依赖变化时 |
| 执行次数 | 页面加载时执行一次 | 可多次执行 |
| 适用场景 | 页面级数据获取 | 组件级数据获取 |
| 性能优化 | 原生优化 | 需要手动优化 |

## 函数命名说明

为了避免与 Taro 框架自带的 `useLoad` 生命周期钩子冲突，我们重新命名了钩子函数：

| 新函数名 | 旧函数名 | 说明 | 状态 |
|----------|----------|------|------|
| `usePageData` | `usePageLoad` | 页面数据加载 | ✅ 推荐使用 |
| `useListData` | `useListLoad` | 列表数据加载 | ✅ 推荐使用 |
| `useLoad` | - | 兼容性函数 | ⚠️ 已废弃，请使用 usePageData |
| `usePageLoad` | - | 兼容性函数 | ⚠️ 已废弃，请使用 usePageData |
| `useListLoad` | - | 兼容性函数 | ⚠️ 已废弃，请使用 useListData |

## 最佳实践

1. **使用 usePageData 进行页面级数据加载**
   - 利用 Taro 原生生命周期钩子
   - 自动处理页面加载时的数据获取
   - 提供页面级别的日志记录

2. **使用 useListData 进行列表数据加载**
   - 自动处理分页参数
   - 适合表格、列表等场景

3. **合理使用缓存**
   - 对于不经常变化的数据使用 `cacheKey`
   - 避免重复请求相同数据

4. **错误处理**
   - 使用 `onError` 回调进行统一错误处理
   - 提供用户友好的错误提示

5. **加载状态管理**
   - 使用 `loading` 状态显示加载指示器
   - 提供刷新和重试功能

6. **与 PageLoading 组件配合**
   - 提供完整的加载状态展示
   - 统一的用户体验

## 注意事项

1. **页面级使用**: `usePageData` 和 `useListData` 只能在页面组件中使用
2. **自动执行**: 页面加载时会自动执行数据获取，无需手动触发
3. **生命周期**: 基于 Taro 的 `useLoad` 生命周期钩子
4. **性能优化**: 原生优化，性能更好
5. **错误处理**: 提供完整的错误处理机制
6. **函数命名**: 避免与 Taro 的 `useLoad` 冲突，使用 `usePageData` 和 `useListData` 