# 日志管理数据格式说明

## 概述
日志管理器 (`logs/logManager_ll.ts`) 负责收集用户行为日志，批量上传到服务器。

## 数据流程

### 1. 输入数据（addLogToQueue 接收的参数）
```typescript
{
  eventName: string                    // 事件名称，必填
  pagePath?: string                    // 页面路径，可选
  elementId?: string                   // 元素ID，可选
  eventProperties?: Record<string, any> // 事件属性，可选
}
```

### 2. 中间处理数据（createUserBehaviorEvent 返回）
```typescript
interface UserBehaviorEvent {
  eventId: string                        // 事件唯一标识，自动生成
  sessionId: string                      // 活动会话ID
  eventName: string                      // 事件名称
  pagePath?: string                      // 页面路径
  elementId?: string                     // 元素ID
  eventProperties?: Record<string, any>   // 事件属性（包含 device_info_complete）
  userProperties?: Record<string, any>  // 用户属性
  deviceInfo?: {                         // 设备信息
    platform?: string                    // 'miniprogram'
    version?: string                     // 小程序版本
    system?: string                      // 系统版本
    model?: string                       // 设备型号
    brand?: string                       // 设备品牌
    screenWidth?: number                 // 屏幕宽度
    screenHeight?: number                 // 屏幕高度
    scannedQrcodeId?: string | null       // 扫码绑定的二维码ID
    qrcodeFingerprint?: string           // 二维码指纹ID（永久设备ID）
  }
  timestamp: number                      // 时间戳（毫秒）
}
```

### 3. 最终发送到服务器的数据格式（logEntry）

在 `logs/logManager_ll.ts` 中，会构建最终的日志对象：

```typescript
{
  eventId: string                        // 事件唯一标识
  sessionId: string                      // 活动会话ID
  eventName: string                      // 事件名称
  qrCodeId?: string                      // 扫码绑定的二维码ID（从缓存获取）
  pagePath?: string                      // 页面路径
  elementId?: string                     // 元素ID
  eventProperties?: Record<string, any>   // 事件属性
  userProperties?: Record<string, any>    // 用户属性
  deviceInfo: {                          // 设备信息（重新构建）
    userAgent: string                     // 'Taro/{platform}'
    platform: string                      // 'miniprogram' 或 'unknown'
    language: string                      // 'zh-CN'
    timezone: string                      // 时区，如 'Asia/Shanghai'
    system: string                        // 系统版本
    model: string                         // 设备型号
    brand: string                         // 设备品牌
    screenWidth: number                   // 屏幕宽度
    screenHeight: number                  // 屏幕高度
  }
  timestamp: number                      // 时间戳（毫秒）
}
```

### 4. 批量上传的请求格式

```typescript
// 请求 URL: /tracking/events/batch
// 请求方法: POST
// 请求体:
{
  events: Array<logEntry>  // 日志对象数组，每个对象格式如上
}
```

## 字段说明

### eventProperties（事件属性）
包含用户自定义的事件属性，以及自动添加的：
- `device_info_complete`: boolean - 设备信息是否完整获取

### userProperties（用户属性）
从本地存储的用户信息中获取：
```typescript
{
  nickName?: string           // 昵称
  gender?: number             // 性别（0/1/2）
  homeCity?: string           // 家乡城市
  vip_level?: string           // 会员等级，默认 'normal'
  registration_date?: string   // 注册时间
}
```

### deviceInfo（设备信息）
- **userAgent**: 固定格式 `Taro/{platform}`
- **platform**: 平台标识，小程序为 `'miniprogram'`
- **language**: 语言，固定为 `'zh-CN'`
- **timezone**: 时区，通过 `Intl.DateTimeFormat().resolvedOptions().timeZone` 获取
- **system**: 系统版本，如 `'iOS 17.0'` 或 `'Android 12'`
- **model**: 设备型号，如 `'iPhone 14 Pro'`
- **brand**: 设备品牌，如 `'Apple'`
- **screenWidth**: 屏幕宽度（像素）
- **screenHeight**: 屏幕高度（像素）

### qrCodeId（二维码ID）
- 从本地缓存 `qrCodeId` 中获取
- 如果不存在，则为 `undefined`（不会发送该字段）
- 用于标识扫码绑定的设备

## 示例数据

### 单个日志对象示例
```json
{
  "eventId": "event_1703123456789_abc123xyz",
  "sessionId": "activity_1703123456789_def456uvw",
  "eventName": "点击购买",
  "qrCodeId": "machine_001",
  "pagePath": "/packageA/free-trial/index",
  "elementId": "click_buy_now",
  "eventProperties": {
    "product_name": "甜腐",
    "product_index": 0,
    "device_info_complete": true,
    "app_session_id": "app_session_1703123456789_ghi789rst",
    "activity_session_id": "activity_1703123456789_def456uvw",
    "device_id": "qrcode_1703123456789_jkl012mno",
    "qrcode_id": "machine_001",
    "has_scanned_qrcode": true
  },
  "userProperties": {
    "nickName": "用户昵称",
    "gender": 1,
    "homeCity": "上海",
    "vip_level": "normal",
    "registration_date": "2024-01-01T00:00:00.000Z"
  },
  "deviceInfo": {
    "userAgent": "Taro/miniprogram",
    "platform": "miniprogram",
    "language": "zh-CN",
    "timezone": "Asia/Shanghai",
    "system": "iOS 17.0",
    "model": "iPhone 14 Pro",
    "brand": "Apple",
    "screenWidth": 393,
    "screenHeight": 852
  },
  "timestamp": 1703123456789
}
```

### 批量上传请求示例
```json
{
  "events": [
    {
      "eventId": "event_1703123456789_abc123xyz",
      "sessionId": "activity_1703123456789_def456uvw",
      "eventName": "点击购买",
      "qrCodeId": "machine_001",
      "pagePath": "/packageA/free-trial/index",
      "elementId": "click_buy_now",
      "eventProperties": { ... },
      "userProperties": { ... },
      "deviceInfo": { ... },
      "timestamp": 1703123456789
    },
    {
      "eventId": "event_1703123456790_xyz789abc",
      "sessionId": "activity_1703123456789_def456uvw",
      "eventName": "滑动产品",
      "pagePath": "/packageA/free-trial/index",
      "eventProperties": { ... },
      "userProperties": { ... },
      "deviceInfo": { ... },
      "timestamp": 1703123456790
    }
  ]
}
```

## 上传触发条件

1. **达到阈值**：日志队列达到 10 条时自动上传
2. **定时上传**：每 30 秒自动上传一次
3. **手动触发**：调用 `flushLogs()` 函数

## 注意事项

1. 日志会先保存到本地存储，确保离线时也能记录
2. 上传失败时，日志会重新放回队列，优先上传
3. 超过 7 天的日志会被自动清理
4. 所有日志操作都是异步的，不会阻塞主流程











