# ODE 微信小程序 API 文档

## 基础信息

- **基础URL**: `https://leeloong.cn`
- **生产环境URL**: `https://app.leeloong.cn/applet-oude`
- **认证方式**: Bearer Token (存储在 localStorage 中的 'token' 字段)
- **请求格式**: JSON
- **响应格式**: JSON

## 通用请求头

所有 API 请求都会包含以下追踪头信息：

```javascript
{
  'Content-Type': 'application/json',
  'Authorization': token,
  'X-Event-Id': '事件唯一ID',
  'X-Session-Id': '活动会话ID',
  'X-App-Session-Id': '应用会话ID',
  'X-Device-Id': '设备唯一ID',
  'X-Launch-Count': '启动次数',
  'X-Event-Type': '事件类型',
  'X-Page-Name': '页面名称',
  'X-Element-Id': '元素ID',
  'X-Timestamp': '时间戳',
  'X-Client-Type': '客户端类型',
  'X-App-Version': '应用版本',
  'X-System-Version': '系统版本',
  'X-Device-Brand': '设备品牌',
  'X-Device-Model': '设备型号',
  'X-Screen-Resolution': '屏幕分辨率',
  'X-Pixel-Ratio': '像素比率'
}
```

## 认证相关

### 登录状态检查

当 `isAuthRequired: true` 时，系统会自动检查用户登录状态：
- 如果未登录，会显示"请先登录"提示并跳转到登录页面
- 如果已登录，会在请求头中包含 Authorization token

---

## 1. 用户相关 API

### 1.1 获取用户信息

**接口地址**: `/api/v1/user/get_user_info`

**请求方式**: `GET`

**是否需要认证**: `false`

**请求参数**: 无

**使用场景**: 首页加载时获取用户基本信息

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "user_id": "123456",
    "nickname": "用户昵称",
    "avatar": "头像URL",
    "preferences": {
      "season": "春季",
      "flower_type": "花香",
      "style": "清新自然",
      "personality": "活力优雅"
    }
  }
}
```

### 1.2 用户基础接口

**接口地址**: `/api/v1/user`

**请求方式**: `GET`

**是否需要认证**: `false`

**请求参数**: 无

**使用场景**: 验证用户状态，在首页输入确认前调用

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "status": "active",
    "permissions": ["chat", "formula_create", "purchase"]
  }
}
```

---

## 2. 配方相关 API

### 2.1 获取我的配方列表

**接口地址**: `/api/v1/formulas/my`

**请求方式**: `GET`

**是否需要认证**: `true`

**请求参数**:
```javascript
{
  page?: number,        // 页码，默认1
  limit?: number,       // 每页数量，默认10
  category?: string,    // 分类筛选：'all' | 'purchased' | 'used' | 'trial'
  search?: string       // 搜索关键词
}
```

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "total": 25,
    "list": [
      {
        "id": 1,
        "name": "梦幻花园",
        "description": "清新花香调 · 浪漫优雅",
        "type": "花香调配方",
        "created": "2024-01-15 3:20",
        "notes": ["柑橘", "玫瑰", "麝香", "檀香"],
        "rating": 5,
        "review": "香味层次非常丰富...",
        "usage_count": 3,
        "location": "上海静安寺店",
        "status": "used",
        "status_text": "已使用",
        "is_favorited": true,
        "image_url": "图片URL",
        "features": "适合描述..."
      }
    ]
  }
}
```

### 2.2 获取配方详情

**接口地址**: `/api/v1/formulas/{id}`

**请求方式**: `GET`

**是否需要认证**: `true`

**请求参数**:
- `id`: 配方ID (路径参数)

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 1,
    "name": "春日花语",
    "code": "#SPRING-A001",
    "note": ["清新花香调","春日限定"],
    "price": 5.99,
    "perfume_features": "融合三种花香精油，层次丰富持久",
    "top_notes": [
      {
        "name": "清晨第一缕阳光",
        "trail_time":'25-30分钟'
        "personality_traits": "唤醒敏感心灵的温柔晨光",
        "percentage": 15,
        "id":13
      }
    ],
    "middle_notes": [...],
    "base_notes": [...],
  }
}
```

### 2.3 获取推荐配方

**接口地址**: `/api/v1/formulas/recommended`

**请求方式**: `GET`

**是否需要认证**: `false`

**请求参数**:
```javascript
{
  limit?: number,       // 推荐数量，默认6
  user_preferences?: object  // 用户偏好（可选）
}
```

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "list": [
      {
        "id": 1,
        "name": "经典玫瑰",
        "description": "永恒经典 · 优雅迷人",
        "image_url": "图片URL",
        "created_time":"2024-01-02",
        "price": 4.99,
        "fragrance_notes":"花香调",
        "tags": ["经典", "优雅"],
        "perfume_features":"该款香水非常的清晰自然，适合"
      }
    ]
  }
}
```

---

## 3. AI 聊天相关 API

### 3.1 发送聊天消息

**接口地址**: `/api/v1/ai/chat`

**请求方式**: `POST`

**是否需要认证**: `true`

**请求参数**:
```javascript
{
  message: string,      // 用户输入的消息
  session_id?: string,  // 聊天会话ID（可选）
  context?: object      // 上下文信息（可选）
}
```

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "session_id": "chat_session_123",
    "ai_response": "AI回复内容",
    "suggested_formulas": [
      {
        "id": 1,
        "name": "配方名称",
        "match_score": 95
      }
    ],
    "next_questions": [
      "您更偏爱清新还是浓郁的香调？",
      "想要什么场景使用？"
    ]
  }
}
```

---

## 4. 订单相关 API

### 4.1 创建订单

**接口地址**: `/api/v1/orders/create`

**请求方式**: `POST`

**是否需要认证**: `true`

**请求参数**:
```javascript
{
  formula_id: number,   // 配方ID
  formula_name: string, // 配方名称
  quantity?: number,    // 数量，默认1
  note?: string        // 备注（可选）
}
```

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "order_id": "ORDER_123456",
    "status": "pending",
    "total_amount": 5.99,
    "created_at": "2024-01-15T10:30:00Z"
  }
}
```

### 4.2 获取我的订单列表

**接口地址**: `/api/v1/orders/my`

**请求方式**: `GET`

**是否需要认证**: `true`

**请求参数**:
```javascript
{
  page?: number,        // 页码，默认1
  limit?: number,       // 每页数量，默认10
  status?: string       // 订单状态筛选（可选）
}
```

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "total": 15,
    "list": [
      {
        "order_id": "ORDER_123456",
        "formula_name": "春日花语",
        "status": "completed",
        "status_text": "已完成",
        "total_amount": 5.99,
        "created_at": "2024-01-15T10:30:00Z",
        "completed_at": "2024-01-15T11:00:00Z"
      }
    ]
  }
}
```

---

## 5. 用户行为追踪 API

### 5.1 行为追踪

**接口地址**: `/api/track/behavior`

**请求方式**: `POST`

**是否需要认证**: `false`

**请求参数**:
```javascript
{
  event_type: string,   // 事件类型：'page_view' | 'button_click' | 'form_submit' | 'app_launch' | 'app_show'
  page_name?: string,   // 页面名称
  element_id?: string,  // 元素ID
  custom_data?: object, // 自定义数据
  tracking_info: {      // 追踪信息
    event_id: string,
    session_id: string,
    timestamp: number
  }
}
```

**常见事件类型**:

- `page_view`: 页面访问
- `button_click`: 按钮点击
- `form_submit`: 表单提交
- `app_launch`: 应用启动
- `app_show`: 应用显示（从后台切回）

**响应示例**:
```json
{
  "code": 200,
  "message": "追踪成功"
}
```

---

## 6. 设备相关 API

### 6.1 设备信息上报

系统会自动收集并在请求头中发送以下设备信息：

- `device_id`: 设备唯一标识
- `device_type`: 设备类型 (ios/android/devtools)
- `system_version`: 系统版本
- `brand`: 设备品牌
- `model`: 设备型号
- `screen_width`: 屏幕宽度
- `screen_height`: 屏幕高度
- `pixel_ratio`: 像素比率

---

## 7. 错误处理

### 通用错误响应格式

```json
{
  "code": 400,
  "message": "错误描述",
  "error_code": "SPECIFIC_ERROR_CODE",
  "data": null
}
```

### 常见错误码

| HTTP状态码 | 错误码 | 描述 |
|-----------|--------|------|
| 401 | UNAUTHORIZED | 未登录或登录已过期 |
| 403 | FORBIDDEN | 权限不足 |
| 404 | NOT_FOUND | 资源不存在 |
| 422 | VALIDATION_ERROR | 参数验证失败 |
| 500 | INTERNAL_ERROR | 服务器内部错误 |

### 网络错误处理

当网络异常时，客户端会显示"网络异常"提示，并抛出相应的错误。

---

## 8. 会话管理

系统使用多层会话追踪机制：

1. **设备ID**: 永久标识符，用于用户识别
2. **应用会话ID**: 每次启动小程序生成，用于行为轨迹追踪
3. **活动会话ID**: 基于用户活动，30分钟无活动自动过期

### 会话信息获取

```javascript
// 获取当前会话信息
const sessionInfo = getCurrentSessionInfo()
// 返回: { deviceId, appSessionId, activitySessionId, launchCount }
```

---

## 9. 使用示例

### 基础请求示例

```javascript
import { request } from '@/actions/api'

// 获取用户信息
const userInfo = await request({
  url: '/api/v1/user/get_user_info',
  isAuthRequired: false,
  options: {
    method: 'GET',
    tracking: {
      page_name: 'index',
      event_type: 'api_request'
    }
  }
})

// 创建订单
const order = await request({
  url: '/api/v1/orders/create',
  isAuthRequired: true,
  options: {
    method: 'POST',
    data: {
      formula_id: 1,
      formula_name: '春日花语'
    },
    tracking: {
      page_name: 'order-confirm',
      event_type: 'create_order'
    }
  }
})
```

### 追踪示例

```javascript
import { trackPageView, trackButtonClick } from '@/actions/api'

// 页面访问追踪
trackPageView('index', { user_name: 'test_user' })

// 按钮点击追踪
trackButtonClick('ai_chat_input', 'index', {
  input_value: '用户输入内容',
  input_length: 10
})
```

---

## 10. 注意事项

1. **认证状态**: 所有需要认证的接口都会自动检查登录状态
2. **追踪信息**: 所有请求都会自动添加用户行为追踪信息
3. **错误处理**: 网络异常和业务错误都有统一的处理机制
4. **加载状态**: 请求期间会自动显示加载提示
5. **环境切换**: 通过 `dev` 参数控制开发/生产环境
6. **会话过期**: 活动会话 30 分钟无活动自动过期
7. **设备指纹**: 自动生成设备唯一标识用于追踪

---

*本文档基于代码分析生成，实际接口可能需要根据后端实现进行调整* 