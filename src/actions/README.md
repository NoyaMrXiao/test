# 用户行为追踪 API 使用文档

## 📋 概述

本文档介绍了如何使用项目中集成的用户行为追踪功能。该功能会自动收集用户的行为数据，包括页面访问、按钮点击、表单提交等，以便进行数据分析和用户体验优化。

## 🚀 快速开始

### 1. 导入追踪函数

```typescript
import { trackPageView, trackButtonClick, trackFormSubmit } from '@/actions/api'
```

### 2. 基本使用

#### 页面访问追踪
```typescript
// 在页面加载时调用
useLoad(() => {
  trackPageView('spray', {
    formulaId: 'formula_123',
    timestamp: Date.now()
  })
})
```

#### 按钮点击追踪
```typescript
const handleButtonClick = () => {
  trackButtonClick('purchase_button', 'spray_success', {
    productId: 'product_123',
    price: 288,
    action: 'purchase_perfume'
  })
  
  // 执行实际的业务逻辑
  navigateTo({ url: '/pages/purchase/index' })
}
```

#### 表单提交追踪
```typescript
const handleFormSubmit = () => {
  trackFormSubmit('rating_form', 'spray_success', {
    rating: 5,
    recipeName: '午夜花开',
    action: 'submit_rating'
  })
  
  // 执行表单提交逻辑
}
```

## 📊 追踪数据结构

### 自动收集的数据
每个请求都会自动收集以下追踪信息：

```typescript
{
  event_id: "event_1703123456789_abc123def",
  session_id: "session_1703123456789_xyz789abc",
  event_type: "button_click",
  page_name: "spray_success",
  element_id: "purchase_button",
  timestamp: 1703123456789,
  device_info: {
    device_id: "device_fingerprint_hash",
    device_type: "ios",
    app_version: "8.0.5",
    system_version: "iOS 17.0",
    brand: "Apple",
    model: "iPhone 14 Pro",
    screen_width: 393,
    screen_height: 852,
    pixel_ratio: 3
  }
}
```

### HTTP 请求头
追踪信息会作为 HTTP 请求头发送：

```
X-Event-Id: event_1703123456789_abc123def
X-Session-Id: session_1703123456789_xyz789abc
X-Event-Type: button_click
X-Page-Name: spray_success
X-Element-Id: purchase_button
X-Timestamp: 1703123456789
X-Device-Id: device_fingerprint_hash
X-Client-Type: ios
X-App-Version: 8.0.5
X-System-Version: iOS 17.0
X-Device-Brand: Apple
X-Device-Model: iPhone 14 Pro
X-Screen-Resolution: 393x852
X-Pixel-Ratio: 3
```

## 🔧 高级使用

### 自定义追踪信息
```typescript
import { request } from '@/actions/api'

// 在API请求中添加自定义追踪信息
const response = await request({
  url: '/api/perfume/spray',
  options: {
    method: 'POST',
    data: { formulaId: 'formula_123' },
    tracking: {
      event_type: 'spray_perfume',
      element_id: 'spray_button',
      page_name: 'spray_page',
      custom_data: {
        sprayCount: 3,
        maxSprayCount: 3
      }
    }
  }
})
```

### 批量追踪
```typescript
// 一次性追踪多个事件
const trackMultipleEvents = async () => {
  await Promise.all([
    trackButtonClick('btn1', 'page1', { action: 'action1' }),
    trackButtonClick('btn2', 'page1', { action: 'action2' }),
    trackFormSubmit('form1', 'page1', { value: 'test' })
  ])
}
```

## 📈 追踪事件类型

### 页面访问事件
- `event_type: 'page_view'`
- 用于追踪用户访问的页面

### 按钮点击事件
- `event_type: 'button_click'`
- 用于追踪用户点击的按钮或交互元素

### 表单提交事件
- `event_type: 'form_submit'`
- 用于追踪表单提交、评分等操作

### API 请求事件
- `event_type: 'api_request'`
- 自动追踪所有 API 请求

## 🛡️ 隐私和安全

### 数据脱敏
- 敏感信息（如密码、身份证号等）不会被追踪
- 所有追踪数据都经过必要的脱敏处理

### 设备指纹
- 使用设备指纹而非真实设备标识
- 保护用户隐私的同时提供数据分析能力

### 会话管理
- 会话ID自动生成和管理
- 支持跨页面的用户行为关联

## 📝 实际使用示例

### 喷香页面追踪
```typescript
// pages/spray/index.tsx
export default function Spray() {
  useLoad(() => {
    // 页面访问追踪
    trackPageView('spray', {
      formulaId: formulaId || 'unknown',
      maxSprayCount: 3
    })
  })

  const handleSpray = () => {
    // 按钮点击追踪
    trackButtonClick('spray_button', 'spray', {
      currentSprayCount: sprayCount,
      action: 'spray_perfume'
    })
    
    // 业务逻辑
    setIsAnimating(true)
    // ...
  }
}
```

### 成功页面追踪
```typescript
// pages/spray/spray-success.tsx
export default function SpraySuccess() {
  useLoad(() => {
    // 页面访问追踪
    trackPageView('spray_success', {
      recipeName: sprayInfo.recipeName,
      price: sprayInfo.price
    })
  })

  const handleRatingChange = (newRating: number) => {
    // 表单提交追踪
    trackFormSubmit('rating_change', 'spray_success', {
      previousRating: rating,
      newRating: newRating,
      action: 'rate_experience'
    })
    
    setRating(newRating)
  }

  const handlePurchase = () => {
    // 购买按钮追踪
    trackButtonClick('purchase_button', 'spray_success', {
      recipeName: sprayInfo.recipeName,
      price: sprayInfo.price,
      action: 'purchase_perfume'
    })
    
    navigateTo({ url: '/pages/purchase/index' })
  }
}
```

## 🐛 调试和日志

### 开发模式
在开发环境中，所有追踪信息都会打印到控制台：

```
请求URL: https://leeloong.cn/api/track/behavior
请求参数: { event_type: 'button_click', ... }
追踪信息: { X-Event-Id: 'event_...', ... }
```

### 错误处理
追踪失败不会影响主要业务功能：

```typescript
// 追踪失败时的处理
try {
  await trackButtonClick('button_id', 'page_name', data)
} catch (error) {
  console.error('追踪失败:', error)
  // 继续执行业务逻辑，不中断用户体验
}
```

## 📋 最佳实践

1. **及时追踪**：在用户操作发生时立即调用追踪函数
2. **语义化命名**：使用清晰的 `element_id` 和 `event_type`
3. **适量数据**：只追踪必要的数据，避免过度收集
4. **错误处理**：确保追踪失败不影响主业务流程
5. **性能优化**：避免在高频操作中进行追踪调用

## 📞 支持

如有疑问或需要帮助，请联系开发团队。 