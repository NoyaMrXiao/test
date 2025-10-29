# ODE小程序 API 快速索引

## 🔗 快速导航

| 分类 | 接口数量 | 主要功能 |
|------|---------|---------|
| [认证相关](#认证相关) | 4个 | 登录、Token刷新、绑定机器、更新资料 |
| [配方相关](#配方相关) | 8个 | 推荐、收藏、详情、创建配方 |
| [订单相关](#订单相关) | 9个 | 体验订单、购买订单、订单列表 |
| [支付相关](#支付相关) | 5个 | 微信支付、支付查询 |
| [地址管理](#地址管理) | 7个 | 增删改查地址 |
| [机器相关](#机器相关) | 12个 | 机器管理、喷口管理 |
| [喷香相关](#喷香相关) | 2个 | 点击喷香、免费试香 |
| [行为追踪](#行为追踪) | 5个 | 用户行为日志 |

---

## 认证相关

| 接口名称 | 路径 | 方法 | 认证 |
|---------|------|------|------|
| 微信登录 | `/auth/wechat/login` | POST | ❌ |
| 刷新Token | `/auth/refresh` | POST | ❌ |
| 绑定机器 | `/auth/bind-machine` | POST | ✅ |
| 更新用户信息 | `/auth/update-profile` | PUT | ✅ |

---

## 配方相关

| 接口名称 | 路径 | 方法 | 认证 |
|---------|------|------|------|
| 推荐配方列表 | `/recipes/recommended` | GET | ❌ |
| 我的配方列表 | `/recipes/my` | GET | ✅ |
| 配方详情 | `/recipes/:id` | GET | ❌ |
| 添加收藏 | `/recipes/:id/favorite` | POST | ✅ |
| 取消收藏 | `/recipes/:id/favorite` | DELETE | ✅ |
| 已体验配方 | `/recipes/experienced` | GET | ✅ |
| 创建配方 | `/recipes` | POST | ✅ |
| 配方类型 | `/recipes/types` | GET | ❌ |

---

## 订单相关

| 接口名称 | 路径 | 方法 | 认证 | 说明 |
|---------|------|------|------|------|
| 创建体验订单 | `/orders/experience` | POST | ✅ | 用于试香 |
| 体验订单详情 | `/orders/experience/:id` | GET | ✅ | |
| 创建购买订单 | `/orders/purchase` | POST | ✅ | 用于购买 |
| 购买订单列表 | `/orders/purchase` | GET | ✅ | 支持分页 |
| 购买订单详情 | `/orders/purchase/:id` | GET | ✅ | |
| 所有订单 | `/orders` | GET | ✅ | 混合列表 |
| 更新订单状态 | `/orders/{type}/:id/status` | PUT | ✅ | |
| 更新物流信息 | `/orders/purchase/:id/shipping` | PUT | ✅ | |
| 订单统计 | `/orders/stats` | GET | ✅ | |

---

## 支付相关

| 接口名称 | 路径 | 方法 | 认证 |
|---------|------|------|------|
| 微信预支付 | `/payment/wechat/prepay` | POST | ✅ |
| 支付回调 | `/payment/wechat/notify` | POST | ❌ |
| 查询支付 | `/payment/wechat/query` | GET | ✅ |
| 测试签名 | `/payment/wechat/test-sign` | POST | ✅ |
| 配置检查 | `/payment/wechat/config-check` | GET | ✅ |

---

## 地址管理

| 接口名称 | 路径 | 方法 | 认证 |
|---------|------|------|------|
| 地址列表 | `/addresses` | GET | ✅ |
| 添加地址 | `/addresses` | POST | ✅ |
| 编辑地址 | `/addresses/:id` | PUT | ✅ |
| 删除地址 | `/addresses/:id` | DELETE | ✅ |
| 地址详情 | `/addresses/:id` | GET | ✅ |
| 设置默认 | `/addresses/:id/default` | PUT | ✅ |
| 获取默认 | `/addresses/default` | GET | ✅ |

---

## 机器相关

| 接口名称 | 路径 | 方法 | 认证 |
|---------|------|------|------|
| 机器列表 | `/machines` | GET | ✅ |
| 机器详情 | `/machines/:id` | GET | ✅ |
| 扫码获取 | `/machines/code/:code` | GET | ❌ |
| 创建机器 | `/machines` | POST | ✅ |
| 更新机器 | `/machines/:id` | PUT | ✅ |
| 删除机器 | `/machines/:id` | DELETE | ✅ |
| 机器统计 | `/machines/stats` | GET | ✅ |
| 添加喷口 | `/machines/:id/nozzles` | POST | ✅ |
| 更新喷口 | `/machines/nozzles/:nozzleId` | PUT | ✅ |
| 删除喷口 | `/machines/nozzles/:nozzleId` | DELETE | ✅ |
| 二维码映射 | `/machines/qr-mappings` | POST | ✅ |
| 获取跳转页 | `/qrcode/:id/jumppage` | GET | ❌ |

---

## 喷香相关

| 接口名称 | 路径 | 方法 | 认证 | 使用场景 |
|---------|------|------|------|----------|
| 点击喷香 | `/spray` | POST | ✅ | 体验订单喷香 |
| 免费试香 | `/spray/nozzle` | POST | ✅ | 预设配方试香 |

**请求示例：**

```typescript
// 点击喷香（体验订单）
{
  recipeId: "recipe_123",
  machineId: "qr_456"
}

// 免费试香（预设配方）
{
  nozzleId: 1,           // 喷口编号 1-12
  qrCodeId: "qr_456"
}
```

---

## 行为追踪

| 接口名称 | 路径 | 方法 | 认证 |
|---------|------|------|------|
| 添加日志 | `/logs` | POST | ❌ |
| 批量添加 | `/logs/batch` | POST | ❌ |
| 日志列表 | `/logs` | GET | ✅ |
| 日志详情 | `/logs/:id` | GET | ✅ |
| 日志统计 | `/logs/stats` | GET | ✅ |

---

## 价格相关

| 接口名称 | 路径 | 方法 | 认证 |
|---------|------|------|------|
| 商品规格 | `/prices` | GET | ❌ |
| 激活价格 | `/prices/active` | GET | ❌ |
| 分组价格 | `/prices/grouped` | GET | ❌ |
| 类型价格 | `/prices/type` | GET | ❌ |
| 价格详情 | `/prices/:id` | GET | ❌ |
| 机器价格 | `/prices/machine:id` | GET | ❌ |

---

## AI相关

| 接口名称 | 路径 | 方法 | 认证 |
|---------|------|------|------|
| AI生成配方 | `/chat/completions` | POST | ✅ |
| AI模型列表 | `/chat/models` | GET | ✅ |

---

## 文件上传

| 接口名称 | 路径 | 方法 | 认证 |
|---------|------|------|------|
| 上传头像 | `/file/upload` | POST | ✅ |
| 上传图片 | `/upload/image` | POST | ✅ |

---

## 健康检查

所有服务模块都有对应的健康检查接口：`/{module}/health`

| 模块 | 路径 |
|------|------|
| 全局 | `/health` |
| 认证 | `/auth/health` |
| 聊天 | `/chat/health` |
| 配方 | `/recipes/health` |
| 日志 | `/logs/health` |
| 订单 | `/orders/health` |
| 价格 | `/prices/health` |
| 地址 | `/addresses/health` |
| 支付 | `/payment/health` |
| 问卷 | `/questionnaires/health` |
| 成分 | `/ingredients/health` |
| 机器 | `/machines/health` |

---

## 📊 统计信息

- **总接口数量：** 80+
- **需要认证：** 约60%
- **支持分页：** 配方列表、订单列表、日志列表
- **支持实时追踪：** 所有用户操作

---

## 🔑 核心流程

### 1️⃣ 用户登录流程

```
微信登录 → 获取code → 调用登录接口 → 保存token → 完成
```

### 2️⃣ 创建体验订单流程

```
选择配方 → 创建订单 → 获取支付参数 → 微信支付 → 喷香
```

### 3️⃣ 购买香水流程

```
选择配方 → 选择规格 → 填写地址 → 创建订单 → 支付 → 等待发货
```

### 4️⃣ 免费试香流程

```
扫码绑定机器 → 选择产品 → 点击试香 → 调用喷口接口
```

---

## 📱 常用页面对应接口

### 首页 (pages/index)
- `/recipes/recommended` - 获取推荐配方

### 我的配方 (pages/my-formulas)
- `/recipes/my` - 获取我的配方列表

### 配方详情 (packageA/formula-detail)
- `/recipes/:id` - 获取配方详情
- `/recipes/:id/favorite` - 收藏/取消收藏
- `/orders/experience` - 创建体验订单

### 喷香页面 (packageA/spray)
- `/spray` - 点击喷香

### 免费试香 (packageA/free-trial)
- `/spray/nozzle` - 免费试香

### 订单确认 (packageA/order-confirm)
- `/orders/experience/:id` - 获取订单详情
- `/payment/wechat/prepay` - 获取支付参数

### 我的订单 (packageA/my-orders)
- `/orders` - 获取所有订单

### 购买香水 (packageB/buyPerfume)
- `/prices` - 获取价格规格
- `/orders/purchase` - 创建购买订单
- `/payment/wechat/prepay` - 获取支付参数

### 地址管理 (packageB/address)
- `/addresses` - 增删改查地址
- `/addresses/default` - 获取默认地址

### 订单详情 (packageB/order-detail)
- `/orders/purchase/:id` - 获取订单详情

---

## 🛠️ 开发工具

### 请求封装

```typescript
// 基础请求
import { request } from '@/actions/api'

const data = await request({
  url: '/recipes/recommended',
  options: { method: 'GET' }
})
```

### 分页数据Hook

```typescript
// 使用 usePageData
import { usePageData } from '@/usehooks/usePageData'

const { data, error, refresh } = usePageData({
  url: '/recipes/my',
  method: 'GET'
})
```

### 用户追踪

```typescript
// 追踪事件
import { trackEvent } from '@/actions/api'

trackEvent('按钮点击', {
  pagePath: '/pages/index',
  eventProperties: { buttonId: 'buy' }
})
```

---

## 📝 注意事项

1. **Token管理**
   - Token有效期2小时
   - 提前5分钟自动刷新
   - 401错误时自动重试

2. **会话追踪**
   - App会话：每次启动生成
   - 活动会话：30分钟无活动过期
   - 设备ID：永久标识

3. **错误处理**
   - 429：请求过于频繁
   - 401：未授权，需要登录
   - 500：服务器错误

4. **最佳实践**
   - 使用 `usePageData` Hook 自动管理加载状态
   - 所有用户操作使用 `trackEvent` 追踪
   - 敏感操作添加二次确认

---

**查看完整文档：** [API接口文档.md](./API接口文档.md)

