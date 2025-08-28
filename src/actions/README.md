# Actions 模块说明

## 概述
Actions 模块包含了应用的核心业务逻辑，包括 API 请求、设备管理、工具函数等。

## 模块结构

### api.ts
主要的 API 请求模块，包含：
- 通用请求函数
- 用户行为追踪
- 会话管理
- 设备信息获取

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

### 用户行为追踪
```typescript
import { trackEvent } from '@/actions/api'

trackEvent('button_click', {
  pagePath: '/pages/home',
  elementId: 'login_button',
  eventProperties: {
    button_type: 'primary'
  }
})
```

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