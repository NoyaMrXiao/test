# ODE小程序 API接口文档

## 目录
- [接口概述](#接口概述)
- [认证相关](#认证相关)
- [配方相关](#配方相关)
- [订单相关](#订单相关)
- [支付相关](#支付相关)
- [地址管理](#地址管理)
- [机器相关](#机器相关)
- [喷香相关](#喷香相关)
- [用户行为追踪](#用户行为追踪)
- [健康检查](#健康检查)
- [其他接口](#其他接口)

---

## 接口概述

### 基础配置

**开发环境：** `http://localhost:30010`

**生产环境：** `https://www.ode.asia/api/ode_mini_new/wxApi`

### 认证方式

所有需要认证的接口使用 Bearer Token 认证：

```
Authorization: Bearer {access_token}
```

### 通用请求函数

```typescript
request<T>({
  url: string              // 接口路径
  dev?: boolean           // 是否使用开发环境，默认true
  isAuthRequired?: boolean // 是否需要认证，默认true
  options?: {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
    data?: any
    header?: Record<string, string>
  }
  showLoading?: boolean   // 是否显示加载提示，默认true
})
```

### 通用响应格式

```typescript
{
  success: boolean
  data: T | null
  message?: string
}
```

---

## 认证相关

### 1. 微信登录

**接口路径：** `/auth/wechat/login`

**请求方法：** `POST`

**是否需要认证：** 否

**请求参数：**

```typescript
{
  code: string        // 微信登录凭证
  qrCodeId?: string   // 扫码绑定的二维码ID（可选）
}
```

**响应数据：**

```typescript
{
  user: {
    id: string
    nickName: string
    gender: number
    homeCity?: string
    vipLevel?: string
    createTime: string
    openID: string
  }
  accessToken: string
  refreshToken: string
  expiresIn: number     // 过期时间（秒），默认7200
}
```

**调用位置：**
- `src/actions/api.ts` - `performLogin()`

---

### 2. 刷新Token

**接口路径：** `/auth/refresh`

**请求方法：** `POST`

**是否需要认证：** 否

**请求参数：**

```typescript
{
  refreshToken: string
}
```

**响应数据：**

```typescript
{
  accessToken: string
  refreshToken: string
  expiresIn: number
}
```

**调用位置：**
- `src/actions/api.ts` - `refreshToken()`

---

### 3. 绑定机器

**接口路径：** `/auth/bind-machine`

**请求方法：** `POST`

**是否需要认证：** 是

**请求参数：**

```typescript
{
  qrCodeId: string      // 二维码ID
}
```

**调用位置：**
- `src/actions/api.ts` - `bindMachine()`

---

### 4. 更新用户信息

**接口路径：** `/auth/update-profile`

**请求方法：** `PUT`

**是否需要认证：** 是

**请求参数：**

```typescript
{
  nickName?: string
  gender?: number
  homeCity?: string
  avatarUrl?: string
}
```

**调用位置：**
- `src/packageA/my/edit.tsx`

---

## 配方相关

### 1. 获取推荐配方列表

**接口路径：** `/recipes/recommended`

**请求方法：** `GET`

**是否需要认证：** 否

**请求参数：**

```typescript
{
  page?: number        // 页码，默认1
  limit?: number       // 每页数量，默认10
}
```

**响应数据：**

```typescript
{
  data: Array<{
    id: string
    name: string
    description: string
    imageUrl: string
    price: number
    tags: string[]
    isFavorited: boolean
  }>
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}
```

**调用位置：**
- `src/pages/index/index.tsx`
- `src/pages/products/index.tsx`

---

### 2. 获取我的配方列表

**接口路径：** `/recipes/my`

**请求方法：** `GET`

**是否需要认证：** 是

**请求参数：**

```typescript
{
  page?: number
  limit?: number
  type?: string        // 配方类型：all, favorited, experienced
}
```

**响应数据：** 同推荐配方列表

**调用位置：**
- `src/pages/my-formulas/index.tsx`
- `src/usehooks/usePageData.ts` - `useUserRecipesData()`

---

### 3. 获取配方详情

**接口路径：** `/recipes/:id`

**请求方法：** `GET`

**是否需要认证：** 否

**路径参数：**
- `id`: 配方ID

**响应数据：**

```typescript
{
  id: string
  name: string
  description: string
  imageUrl: string
  price: number
  tags: string[]
  isFavorited: boolean
  notes: {
    top: string[]
    middle: string[]
    base: string[]
  }
  ingredients: Array<{
    name: string
    percentage: number
  }>
}
```

**调用位置：**
- `src/packageA/formula-detail/index.tsx`

---

### 4. 添加收藏

**接口路径：** `/recipes/:id/favorite`

**请求方法：** `POST`

**是否需要认证：** 是

**路径参数：**
- `id`: 配方ID

**调用位置：**
- `src/packageA/formula-detail/index.tsx`

---

### 5. 取消收藏

**接口路径：** `/recipes/:id/favorite`

**请求方法：** `DELETE`

**是否需要认证：** 是

**路径参数：**
- `id`: 配方ID

**调用位置：**
- `src/packageA/formula-detail/index.tsx`

---

### 6. 获取已体验配方列表

**接口路径：** `/recipes/experienced`

**请求方法：** `GET`

**是否需要认证：** 是

**请求参数：**

```typescript
{
  page?: number
  limit?: number
}
```

---

### 7. 创建用户配方

**接口路径：** `/recipes`

**请求方法：** `POST`

**是否需要认证：** 是

**请求参数：**

```typescript
{
  name: string
  description: string
  ingredients: Array<{
    ingredientId: string
    percentage: number
  }>
}
```

---

### 8. 获取配方类型列表

**接口路径：** `/recipes/types`

**请求方法：** `GET`

**是否需要认证：** 否

---

## 订单相关

### 1. 创建体验订单

**接口路径：** `/orders/experience`

**请求方法：** `POST`

**是否需要认证：** 是

**请求参数：**

```typescript
{
  recipeId: string
  perfumeName: string
  price: number
  qrCodeId?: string
  imageUrl?: string
}
```

**响应数据：**

```typescript
{
  id: string
  orderNumber: string
  recipeId: string
  perfumeName: string
  price: number
  status: string
  userId: string
  user: {
    openID: string
  }
}
```

**调用位置：**
- `src/usehooks/useCreateOrder.ts`
- `src/packageA/formula-detail/index.tsx`

---

### 2. 获取体验订单详情

**接口路径：** `/orders/experience/:id`

**请求方法：** `GET`

**是否需要认证：** 是

**路径参数：**
- `id`: 订单ID

**响应数据：**

```typescript
{
  id: string
  orderNumber: string
  perfumeName: string
  price: number
  status: string
  createTime: string
  paymentTime?: string
  userId: string
  user: {
    openID: string
  }
  recipe: {
    id: string
    name: string
    imageUrl: string
  }
}
```

**调用位置：**
- `src/packageA/order-confirm/index.tsx`

---

### 3. 创建购买订单

**接口路径：** `/orders/purchase`

**请求方法：** `POST`

**是否需要认证：** 是

**请求参数：**

```typescript
{
  recipeId: string
  perfumeName: string
  quantity: number
  totalPrice: number
  priceId: string
  qrCodeId?: string
  addressId?: string
  address?: {
    recipientName: string
    recipientPhone: string
    province: string
    city: string
    district: string
    detailAddress: string
  }
}
```

**响应数据：**

```typescript
{
  id: string
  orderNumber: string
  recipeId: string
  perfumeName: string
  quantity: number
  price: number
  totalPrice: number
  status: string
  userId: string
  user: {
    openID: string
  }
}
```

**调用位置：**
- `src/packageB/buyPerfume/confimeOrder.tsx`

---

### 4. 获取购买订单列表

**接口路径：** `/orders/purchase`

**请求方法：** `GET`

**是否需要认证：** 是

**请求参数：**

```typescript
{
  page?: number
  limit?: number
  status?: string      // pending, paid, shipped, completed, cancelled
}
```

**响应数据：**

```typescript
{
  data: Array<{
    id: string
    orderNumber: string
    perfumeName: string
    quantity: number
    totalPrice: number
    status: string
    createTime: string
    paymentTime?: string
    shippingTime?: string
  }>
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}
```

**调用位置：**
- `src/packageA/my-orders/index.tsx`

---

### 5. 获取购买订单详情

**接口路径：** `/orders/purchase/:id`

**请求方法：** `GET`

**是否需要认证：** 是

**路径参数：**
- `id`: 订单ID

**响应数据：**

```typescript
{
  id: string
  orderNumber: string
  perfumeName: string
  quantity: number
  price: number
  totalPrice: number
  status: string
  paymentStatus: string
  shippingStatus?: string
  trackingNumber?: string
  createTime: string
  paymentTime?: string
  shippingTime?: string
  completedTime?: string
  address: {
    recipientName: string
    recipientPhone: string
    province: string
    city: string
    district: string
    detailAddress: string
  }
  recipe: {
    id: string
    name: string
    imageUrl: string
  }
}
```

**调用位置：**
- `src/packageB/order-detail/index.tsx`
- `src/packageA/my-orders/order-detail.tsx`

---

### 6. 获取所有订单

**接口路径：** `/orders`

**请求方法：** `GET`

**是否需要认证：** 是

**请求参数：**

```typescript
{
  page?: number
  limit?: number
  type?: string        // all, experience, purchase
  status?: string
}
```

**调用位置：**
- `src/packageA/my-orders/index.tsx`

---

### 7. 更新订单状态

**接口路径：** 
- 体验订单：`/orders/experience/:id/status`
- 购买订单：`/orders/purchase/:id/status`

**请求方法：** `PUT`

**是否需要认证：** 是

**请求参数：**

```typescript
{
  status: string       // pending, paid, processing, completed, cancelled
}
```

---

### 8. 更新订单物流信息

**接口路径：** `/orders/purchase/:id/shipping`

**请求方法：** `PUT`

**是否需要认证：** 是

**请求参数：**

```typescript
{
  trackingNumber: string
  shippingCompany: string
  shippingTime: string
}
```

---

### 9. 获取订单统计

**接口路径：** `/orders/stats`

**请求方法：** `GET`

**是否需要认证：** 是

---

## 支付相关

### 1. 微信预支付

**接口路径：** `/payment/wechat/prepay`

**请求方法：** `POST`

**是否需要认证：** 是

**请求参数：**

```typescript
{
  orderId: string
  body: string         // 商品描述
  totalFee: number     // 金额（分）
  openid: string       // 用户openid
  attach: {
    userId: string
    orderType: 'EXPERIENCE_SPRAY' | 'PURCHASE_PERFUME'
  }
  product_id: string   // 商品ID
}
```

**响应数据：**

```typescript
{
  appId: string
  timeStamp: string
  nonceStr: string
  package: string
  signType: string
  paySign: string
}
```

**调用位置：**
- `src/packageA/order-confirm/index.tsx`
- `src/packageB/buyPerfume/confimeOrder.tsx`
- `src/packageB/order-detail/index.tsx`

---

### 2. 微信支付回调通知

**接口路径：** `/payment/wechat/notify`

**请求方法：** `POST`

**是否需要认证：** 否

**说明：** 微信支付完成后的回调接口，由微信服务器调用

---

### 3. 查询支付结果

**接口路径：** `/payment/wechat/query`

**请求方法：** `GET`

**是否需要认证：** 是

**请求参数：**

```typescript
{
  orderId: string
}
```

---

### 4. 测试签名

**接口路径：** `/payment/wechat/test-sign`

**请求方法：** `POST`

**是否需要认证：** 是

---

### 5. 支付配置检查

**接口路径：** `/payment/wechat/config-check`

**请求方法：** `GET`

**是否需要认证：** 是

---

## 地址管理

### 1. 获取地址列表

**接口路径：** `/addresses`

**请求方法：** `GET`

**是否需要认证：** 是

**响应数据：**

```typescript
Array<{
  id: string
  recipientName: string
  recipientPhone: string
  province: string
  city: string
  district: string
  detailAddress: string
  isDefault: boolean
  createTime: string
  updateTime: string
}>
```

**调用位置：**
- `src/packageB/address/addressList.tsx`

---

### 2. 添加地址

**接口路径：** `/addresses`

**请求方法：** `POST`

**是否需要认证：** 是

**请求参数：**

```typescript
{
  recipientName: string
  recipientPhone: string
  province: string
  city: string
  district: string
  detailAddress: string
  isDefault?: boolean
}
```

**调用位置：**
- `src/packageB/address/addAddress.tsx`

---

### 3. 编辑地址

**接口路径：** `/addresses/:id`

**请求方法：** `PUT`

**是否需要认证：** 是

**路径参数：**
- `id`: 地址ID

**请求参数：** 同添加地址

**调用位置：**
- `src/packageB/address/editAddress.tsx`

---

### 4. 删除地址

**接口路径：** `/addresses/:id`

**请求方法：** `DELETE`

**是否需要认证：** 是

**路径参数：**
- `id`: 地址ID

**调用位置：**
- `src/packageB/address/addressList.tsx`

---

### 5. 获取地址详情

**接口路径：** `/addresses/:id`

**请求方法：** `GET`

**是否需要认证：** 是

**路径参数：**
- `id`: 地址ID

**调用位置：**
- `src/packageB/address/editAddress.tsx`

---

### 6. 设置默认地址

**接口路径：** `/addresses/:id/default`

**请求方法：** `PUT`

**是否需要认证：** 是

**路径参数：**
- `id`: 地址ID

**调用位置：**
- `src/packageB/address/addressList.tsx`

---

### 7. 获取默认地址

**接口路径：** `/addresses/default`

**请求方法：** `GET`

**是否需要认证：** 是

**调用位置：**
- `src/packageB/buyPerfume/confimeOrder.tsx`

---

## 机器相关

### 1. 获取机器列表

**接口路径：** `/machines`

**请求方法：** `GET`

**是否需要认证：** 是

---

### 2. 获取机器详情

**接口路径：** `/machines/:id`

**请求方法：** `GET`

**是否需要认证：** 是

**路径参数：**
- `id`: 机器ID

---

### 3. 根据二维码获取机器信息

**接口路径：** `/machines/code/:code`

**请求方法：** `GET`

**是否需要认证：** 否

**路径参数：**
- `code`: 二维码内容

---

### 4. 创建机器

**接口路径：** `/machines`

**请求方法：** `POST`

**是否需要认证：** 是

---

### 5. 更新机器信息

**接口路径：** `/machines/:id`

**请求方法：** `PUT`

**是否需要认证：** 是

**路径参数：**
- `id`: 机器ID

---

### 6. 删除机器

**接口路径：** `/machines/:id`

**请求方法：** `DELETE`

**是否需要认证：** 是

**路径参数：**
- `id`: 机器ID

---

### 7. 获取机器统计

**接口路径：** `/machines/stats`

**请求方法：** `GET`

**是否需要认证：** 是

---

### 8. 添加机器喷口

**接口路径：** `/machines/:id/nozzles`

**请求方法：** `POST`

**是否需要认证：** 是

**路径参数：**
- `id`: 机器ID

---

### 9. 更新机器喷口

**接口路径：** `/machines/nozzles/:nozzleId`

**请求方法：** `PUT`

**是否需要认证：** 是

**路径参数：**
- `nozzleId`: 喷口ID

---

### 10. 删除机器喷口

**接口路径：** `/machines/nozzles/:nozzleId`

**请求方法：** `DELETE`

**是否需要认证：** 是

**路径参数：**
- `nozzleId`: 喷口ID

---

### 11. 生成机器二维码映射

**接口路径：** `/machines/qr-mappings`

**请求方法：** `POST`

**是否需要认证：** 是

**请求参数：**

```typescript
{
  scene: string        // 小程序场景值
  page: string         // 跳转页面路径
  width?: number       // 二维码宽度
  machineId?: string   // 机器ID
}
```

---

### 12. 获取二维码跳转页面

**接口路径：** `/qrcode/:id/jumppage`

**请求方法：** `GET`

**是否需要认证：** 否

**路径参数：**
- `id`: 二维码ID

---

## 喷香相关

### 1. 点击喷香

**接口路径：** `/spray`

**请求方法：** `POST`

**是否需要认证：** 是

**请求参数：**

```typescript
{
  recipeId: string     // 配方ID
  machineId: string    // 机器ID（二维码ID）
}
```

**调用位置：**
- `src/packageA/spray/index.tsx`

**说明：** 用于体验订单的喷香功能

---

### 2. 免费试香

**接口路径：** `/spray/nozzle`

**请求方法：** `POST`

**是否需要认证：** 是

**请求参数：**

```typescript
{
  nozzleId: number     // 喷口ID
  qrCodeId: string     // 机器二维码ID
}
```

**响应数据：**

```typescript
{
  sprayId: string
  status: string
  message: string
}
```

**调用位置：**
- `src/packageA/free-trial/index.tsx`

**说明：** 用于预设配方的免费试香功能

---

## 用户行为追踪

### 1. 添加操作日志

**接口路径：** `/logs`

**请求方法：** `POST`

**是否需要认证：** 否

**请求参数：**

```typescript
{
  eventId: string                        // 事件唯一标识
  sessionId: string                      // 会话ID
  eventName: string                      // 事件名称
  qrCodeId?: string                      // 二维码ID（可选）
  pagePath?: string                      // 页面路径
  elementId?: string                     // 元素ID
  eventProperties?: Record<string, any>  // 事件属性
  userProperties?: Record<string, any>   // 用户属性
  deviceInfo?: {                         // 设备信息
    userAgent?: string
    platform?: string
    language?: string
    timezone?: string
    system?: string
    model?: string
    brand?: string
    screenWidth?: number
    screenHeight?: number
  }
  timestamp: number                      // 时间戳（毫秒）
}
```

**调用位置：**
- `src/actions/api.ts` - `trackUserBehavior()`, `trackEvent()`

**说明：** 用于追踪用户行为，支持页面访问、点击事件、喷香操作等

---

### 2. 批量添加日志

**接口路径：** `/logs/batch`

**请求方法：** `POST`

**是否需要认证：** 否

**请求参数：**

```typescript
{
  logs: Array<{
    eventId: string
    sessionId: string
    eventName: string
    // ... 其他字段同单个日志
  }>
}
```

---

### 3. 获取日志列表

**接口路径：** `/logs`

**请求方法：** `GET`

**是否需要认证：** 是

**请求参数：**

```typescript
{
  page?: number
  limit?: number
  startTime?: string
  endTime?: string
  eventName?: string
}
```

---

### 4. 获取日志详情

**接口路径：** `/logs/:id`

**请求方法：** `GET`

**是否需要认证：** 是

**路径参数：**
- `id`: 日志ID

---

### 5. 获取日志统计

**接口路径：** `/logs/stats`

**请求方法：** `GET`

**是否需要认证：** 是

---

## 价格相关

### 1. 获取商品规格

**接口路径：** `/prices`

**请求方法：** `GET`

**是否需要认证：** 否

**请求参数：**

```typescript
{
  recipeId?: string
  type?: string        // EXPERIENCE_SPRAY, PURCHASE_PERFUME
}
```

**调用位置：**
- `src/packageB/buyPerfume/buyPerfume.tsx`

---

### 2. 获取激活的价格列表

**接口路径：** `/prices/active`

**请求方法：** `GET`

**是否需要认证：** 否

---

### 3. 获取分组价格

**接口路径：** `/prices/grouped`

**请求方法：** `GET`

**是否需要认证：** 否

---

### 4. 根据类型获取价格

**接口路径：** `/prices/type`

**请求方法：** `GET`

**是否需要认证：** 否

**请求参数：**

```typescript
{
  type: string         // EXPERIENCE_SPRAY, PURCHASE_PERFUME
}
```

---

### 5. 获取价格详情

**接口路径：** `/prices/:id`

**请求方法：** `GET`

**是否需要认证：** 否

**路径参数：**
- `id`: 价格ID

---

### 6. 获取机器价格

**接口路径：** `/prices/machine:id`

**请求方法：** `GET`

**是否需要认证：** 否

**路径参数：**
- `id`: 机器ID

---

## AI相关

### 1. AI生成配方

**接口路径：** `/chat/completions`

**请求方法：** `POST`

**是否需要认证：** 是

**请求参数：**

```typescript
{
  content: string      // 问卷数据的JSON字符串
}
```

**响应数据：**

```typescript
{
  recipeId: string
}
```

**调用位置：**
- `src/actions/api.ts` - `submitTestData()`

**说明：** 根据用户问卷答案生成个性化香水配方

---

### 2. 获取AI模型列表

**接口路径：** `/chat/models`

**请求方法：** `GET`

**是否需要认证：** 是

---

## 文件上传

### 1. 上传头像

**接口路径：** `/file/upload`

**请求方法：** `POST`

**是否需要认证：** 是

**请求参数：** FormData

```typescript
{
  file: File
}
```

**调用位置：**
- `src/packageA/my/edit.tsx`

---

### 2. 上传图片

**接口路径：** `/upload/image`

**请求方法：** `POST`

**是否需要认证：** 是

**请求参数：** FormData

```typescript
{
  file: File
}
```

---

## 健康检查

所有模块都提供健康检查接口，用于监控服务状态：

### 1. 全局健康检查

**接口路径：** `/health`

**请求方法：** `GET`

**是否需要认证：** 否

---

### 2. 聊天服务健康检查

**接口路径：** `/chat/health`

**请求方法：** `GET`

**是否需要认证：** 否

---

### 3. 认证服务健康检查

**接口路径：** `/auth/health`

**请求方法：** `GET`

**是否需要认证：** 否

---

### 4. 配方服务健康检查

**接口路径：** `/recipes/health`

**请求方法：** `GET`

**是否需要认证：** 否

---

### 5. 日志服务健康检查

**接口路径：** `/logs/health`

**请求方法：** `GET`

**是否需要认证：** 否

---

### 6. 订单服务健康检查

**接口路径：** `/orders/health`

**请求方法：** `GET`

**是否需要认证：** 否

---

### 7. 价格服务健康检查

**接口路径：** `/prices/health`

**请求方法：** `GET`

**是否需要认证：** 否

---

### 8. 地址服务健康检查

**接口路径：** `/addresses/health`

**请求方法：** `GET`

**是否需要认证：** 否

---

### 9. 支付服务健康检查

**接口路径：** `/payment/health`

**请求方法：** `GET`

**是否需要认证：** 否

---

### 10. 问卷服务健康检查

**接口路径：** `/questionnaires/health`

**请求方法：** `GET`

**是否需要认证：** 否

---

### 11. 成分服务健康检查

**接口路径：** `/ingredients/health`

**请求方法：** `GET`

**是否需要认证：** 否

---

### 12. 机器服务健康检查

**接口路径：** `/machines/health`

**请求方法：** `GET`

**是否需要认证：** 否

---

## 其他接口

### 1. 获取消息列表

**接口路径：** `/logs`

**请求方法：** `GET`

**是否需要认证：** 是

**说明：** 与日志接口相同，用于获取用户消息通知

---

### 2. 接收消息

**接口路径：** `/logs`

**请求方法：** `POST`

**是否需要认证：** 是

---

## 会话管理

小程序内置了完善的会话管理系统：

### 会话类型

1. **设备ID（qrcode_id）**
   - 永久标识符，用于用户识别
   - 首次启动时生成，存储在本地

2. **App会话ID（app_session_id）**
   - 每次启动小程序生成
   - 用于追踪用户行为轨迹

3. **活动会话ID（activity_session_id）**
   - 基于用户活动的会话
   - 30分钟无活动自动过期

### 会话函数

```typescript
// 生成App会话
generateAppSession(): string

// 获取当前会话信息
getCurrentSessionInfo(): {
  deviceId: string
  appSessionId: string
  activitySessionId: string
  launchCount: number
}
```

---

## Token管理

### Token刷新策略

- Token默认过期时间：2小时（7200秒）
- 提前5分钟自动刷新
- 刷新失败时保留当前token继续使用
- 401/403错误时自动尝试刷新token

### 认证状态检查

```typescript
// 检查认证状态
checkAuthStatus(): {
  isAuthenticated: boolean
  reason?: string
  userInfo?: any
  tokenExpiry?: string
}

// 清理认证信息
clearAuthInfo(): void
```

---

## 错误处理

### 通用错误码

- `401`: 未授权，需要登录
- `403`: 禁止访问
- `429`: 请求过于频繁
- `500`: 服务器内部错误

### 错误处理流程

1. Token过期 → 自动刷新 → 重试请求
2. 网络错误 → 显示错误提示
3. 服务器错误 → 显示错误消息

---

## 数据缓存

应用使用本地缓存优化性能：

```typescript
// 设置缓存
setCache<T>(key: string, value: T, ttl?: number): void

// 获取缓存
getCache<T>(key: string): T | null

// 清除缓存
clearCache(key: string): void
```

**常用缓存键：**

- `qrCodeId`: 扫码绑定的机器ID
- `token`: 访问令牌
- `refreshToken`: 刷新令牌
- `userInfo`: 用户信息
- `current_app_session`: 当前App会话
- `activity_session`: 活动会话

---

## 请求示例

### 示例1：创建体验订单并支付

```typescript
import { request, trackEvent } from '@/actions/api'
import { routes } from '@/data/route'
import Taro from '@tarojs/taro'

// 1. 创建订单
const createOrder = async (recipeId: string) => {
  const orderData = await request({
    url: routes.launched.createOrder.path,
    options: {
      method: 'POST',
      data: {
        recipeId,
        perfumeName: '测试香水',
        price: 3900,  // 39元（单位：分）
        qrCodeId: 'qr_123',
        imageUrl: 'https://example.com/image.jpg'
      }
    }
  })
  
  // 2. 获取支付参数
  const payParams = await request({
    url: routes.launched.wepay.path,
    options: {
      method: 'POST',
      data: {
        orderId: orderData.orderNumber,
        body: orderData.perfumeName,
        totalFee: orderData.price,
        openid: orderData.user.openID,
        attach: {
          userId: orderData.userId,
          orderType: 'EXPERIENCE_SPRAY'
        },
        product_id: orderData.recipeId
      }
    }
  })
  
  // 3. 调起微信支付
  await Taro.requestPayment({
    timeStamp: payParams.timeStamp.toString(),
    nonceStr: payParams.nonceStr,
    package: payParams.package,
    paySign: payParams.paySign,
    signType: payParams.signType
  })
  
  // 4. 追踪事件
  trackEvent('支付成功', {
    pagePath: '/pages/order/confirm',
    eventProperties: {
      orderId: orderData.id,
      amount: orderData.price
    }
  })
}
```

### 示例2：获取分页数据

```typescript
import { usePageData } from '@/usehooks/usePageData'
import { routes } from '@/data/route'

// 使用Hook获取数据
const MyComponent = () => {
  const { data, error, refresh } = usePageData({
    url: routes.launched.recommend.path,
    method: 'GET',
    postData: {
      page: 1,
      limit: 10
    },
    pageName: 'RecommendList'
  })
  
  return (
    <View>
      {data?.map(item => (
        <View key={item.id}>{item.name}</View>
      ))}
    </View>
  )
}
```

### 示例3：用户行为追踪

```typescript
import { trackEvent } from '@/actions/api'

// 追踪页面访问
trackEvent('页面访问', {
  pagePath: '/pages/index/index',
  eventProperties: {
    referrer: '首页'
  }
})

// 追踪按钮点击
trackEvent('按钮点击', {
  pagePath: '/pages/products/index',
  elementId: 'buy_button',
  eventProperties: {
    productId: '123',
    productName: '测试香水'
  }
})

// 追踪喷香操作
trackEvent('点击喷香', {
  pagePath: '/packageA/spray/index',
  eventProperties: {
    recipeId: '456',
    machineId: 'qr_789'
  }
})
```

---

## 附录

### API调用统计

**总接口数量：** 约80+

**核心接口分布：**
- 认证相关：4个
- 配方相关：8个
- 订单相关：9个
- 支付相关：5个
- 地址管理：7个
- 机器相关：12个
- 喷香相关：2个
- 用户行为追踪：5个
- 价格相关：6个
- AI相关：2个
- 文件上传：2个
- 健康检查：12个
- 其他：6个

### 常用工具函数

```typescript
// 格式化订单状态
getOrderStatus(status: number): string

// 获取导航栏信息
getNavBarInfo(): {
  statusBarHeight: number
  navBarHeight: number
  totalHeight: number
}

// 拨打客服电话
handleCallCustomerService(): void

// 打开企业微信客服
handleOpenCustomerService(): void
```

### 联系方式

- **客服电话：** 见 `src/data/config.ts` 中的 `CUSTOMER_SERVICE_PHONE`
- **企业微信：** 见 `src/data/config.ts` 中的 `QIYE_WX`

---

**文档版本：** v1.0.0  
**最后更新：** 2025-10-29  
**维护者：** ODE开发团队

