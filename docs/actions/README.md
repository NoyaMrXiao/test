# Actions 模块说明

## 概述
Actions 模块包含了应用的核心业务逻辑，包括 API 请求、设备管理、工具函数等。

## 模块结构

### api.ts
主要的 API 请求模块，包含：
- 通用请求函数
- 用户行为追踪（已改为批量上传）
- 会话管理
- 设备信息获取

### logs/logManager.ts
日志管理器模块，负责：
- 日志收集和本地缓存
- 批量上传日志
- 自动上传机制（数量阈值、定时上传）
- 失败重试和日志清理

### qrcode.ts
二维码相关功能模块，包含：
- 缓存管理
- 数据存储
- 过期处理

### util.ts
通用工具函数模块

## 使用示例

### 缓存管理
```typescript
import { setCache, getCache } from '@/actions/qrcode'

// 设置缓存
setCache('user_data', { name: 'John', age: 30 })

// 获取缓存
const userData = getCache('user_data')
```

### API 请求
```typescript
import { request } from '@/actions/api'

const response = await request({
  url: '/api/users',
  options: {
    method: 'GET'
  }
})
```

### 用户行为追踪（批量上传）

**重要变更：** 所有日志现在使用批量上传机制，不再立即发送请求。

```typescript
import { trackEvent } from '@/actions/api'

// 所有 trackEvent 调用会自动添加到日志队列，批量上传
trackEvent('button_click', {
  pagePath: '/pages/home',
  elementId: 'login_button',
  eventProperties: {
    button_type: 'primary'
  }
})
```

#### 批量上传机制

日志会在以下情况自动批量上传：
1. **数量阈值**：日志队列达到 10 条时自动上传
2. **定时上传**：每 30 秒自动上传一次
3. **小程序退出时**：在 `useDidHide` 生命周期中手动触发上传

#### 日志管理器

日志管理器 (`logs/logManager.ts`) 负责：
- 收集所有用户行为日志
- 本地缓存未上传的日志
- 自动批量上传日志
- 失败重试机制
- 自动清理过期日志（7天）

**注意：** 无需修改现有的 `trackEvent` 调用，所有日志会自动使用批量上传机制。

## 配置说明

### 二维码信息配置
```typescript
qrcode_info: {
  qrcode_id: "qrcode_fingerprint_hash",
  qrcode_type: "ios",
  app_version: "1.0.0"
}
```

### 请求头配置
```typescript
headers: {
  'Content-Type': 'application/json',
  'X-Qrcode-Id': qrcode_fingerprint_hash
}
```

### 设备信息配置
```typescript
headers: {
  'X-Qrcode-Brand': Apple
  'X-Qrcode-Model': iPhone 14 Pro
}
``` 
