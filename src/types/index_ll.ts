// 李亮的类型定义

import { RequestMethod } from './index'

/**
 * 请求配置选项接口
 */
export interface RequestConfigOptions {
    method?: RequestMethod
    data?: any
    header?: Record<string, string>
}

/**
 * 微信登录请求参数
 */
export interface WeChatLoginRequest {
    code: string
}

/**
 * 李亮后端接口响应格式
 */
export interface LLApiResponse<T = any> {
    msg: string
    code: number
    data: T
}

/**
 * 问卷第一步请求/响应
 */
export interface StepOneRequest {
    input: string
}

export interface StepOneResponse {
    responseOne: string
    responseTwo: string
}

/**
 * 幸运签数据
 */
export interface LuckySign {
    createTime: string
    id: number
    title: string
    imgUrl: string
    description: string
    bgImgUrl: string[]
}

/**
 * 香水配方生成
 */
export interface GeneratePerfumeFormulaRequest {
    input1: string
    input2: string
    input3: string
    input4: string
}

export interface PerfumeNotes {
    top: string[]
    middle: string[]
    base: string[]
}

export interface PerfumeFeature {
    title: string
    tags: string[]
}

export interface PerfumeReview {
    author: string
    date: string
    title: string
    content: string
}

export interface GeneratePerfumeFormulaResponse {
    id: string
    name: string
    englishName: string
    productId: string
    subtitle: string
    userResultRecordId: string
    image: string
    description: string
    notes: PerfumeNotes
    personalityDesc: string
    features: PerfumeFeature[]
    review: PerfumeReview
    bgImageUrl: string
    fontsColor: string
    bgColor: string
    productMainImage: string,
    qrCode: string,
    scentPersonalityData: {
            id: number,
            personalityTitle: string,
            personalityTitleEn: string,
            personalityDesc: string,
            aromaTraits: []
        },
}

/**
 * 分享海报生成
 */
export interface SharePosterRequest {
    hero?: string
    footer?: string
    avatar?: string
    qr?: string
    title?: string
    englishTitle?: string
    bgColor?: string
    textColor?: string
    desc?: string
    output?: string
}

export interface SharePosterResponse {
    url?: string
}

/**
 * 微信登录响应数据
 */
export interface WeChatLoginResponse {
    createTime: string
    userId: number
    nickName: string
    openId: string
    token: string
    avatar: string
    delFlag: number
    lastLoginTime: string
}


// 更新用户信息请求接口
export interface UpdateUserInfoRequest {
    nickName?: string;    // 用户名（可选）
    avatar?: string;      // 头像URL（可选）
    email?: string;       // 邮箱（可选）
    phone?: string;       // 手机号（可选）
    personalSignature?: string;   // 个性签名（可选）
    gender?: number;      // 性别（可选）：1=男，2=女，0=保密
  }

// 更新用户信息响应接口
export interface UpdateUserInfoResponse {
    msg: string;
    code: number;
    data: {
        fileName: string;
        avatarUrl: string;
        fileSize: number;
        attachmentId: number;
        uploadTime: string;
    };
}

// 更新用户基础信息与偏好
export interface UpdateUserProfileRequest {
    userName?: string
    avatar?: string
    id?: string
    isLike?: string
}

/**
 * 添加地址请求参数
 */
export interface AddAddressRequest {
    recipient: string      // 收件人
    phone: string          // 电话
    province: string       // 省份
    city: string           // 城市
    district: string       // 区
    detailAddress: string  // 详细地址
    isDefault: "0" | "1"   // 是否默认（"0"表示否，"1"表示是）
}

/**
 * 地址信息
 */
export interface AddressInfo {
    id?: number
    recipient: string
    phone: string
    province: string
    city: string
    district: string
    detailAddress: string
    isDefault: "0" | "1"
    [key: string]: any
}

/**
 * 添加地址响应数据
 */
export interface AddAddressResponse extends AddressInfo {
    // 可以添加其他返回字段
}

/**
 * 更新地址请求参数（和添加地址参数相同）
 */
export interface UpdateAddressRequest {
    id: number              // 地址ID
    recipient?: string      // 收件人
    phone?: string          // 电话
    province?: string       // 省份
    city?: string           // 城市
    district?: string       // 区
    detailAddress?: string  // 详细地址
    isDefault?: "0" | "1"   // 是否默认（"0"表示否，"1"表示是）
}

/**
 * 更新地址响应数据
 */
export interface UpdateAddressResponse extends AddressInfo {
    // 可以添加其他返回字段
}

/**
 * 问卷结果详情 - 香调笔记
 */
export interface QuestionnaireNotes {
    top: string[]
    middle: string[]
    base: string[]
}

/**
 * 问卷结果详情 - 个性描述
 */
export interface QuestionnairePersonality {
    title: string
    enTitle: string
    description: string
}

/**
 * 问卷结果详情 - 特性标签
 */
export interface QuestionnaireFeature {
    title: string
    tags: string[]
}

/**
 * 问卷结果详情 - 评价
 */
export interface QuestionnaireReview {
    author: string
    date: string
    title: string
    content: string
}

/**
 * 问卷结果详情响应数据
 */
export interface QuestionnaireResultDetail {
    id: string
    productId: string
    name: string
    englishName: string
    subtitle: string
    image: string
    description: string
    notes: QuestionnaireNotes
    personalityDesc: string
    personality: QuestionnairePersonality
    features: QuestionnaireFeature[]
    review: QuestionnaireReview
}

/**
 * SKU 配置项
 */
export interface OdeSkuConfigDto {
    id: number
    skuType: string
}

/**
 * 创建订单请求参数
 */
export interface OrderCreateRequest {
    addressId?: string
    productId: string
    skuId?: string
    quantity?: string
    remark?: string
    odeSkuConfigDtoList?: OdeSkuConfigDto[]
    orderType: '0' | '1' | '2'
    machinePrice?:IPrice|null
    // 订单类型：0：喷香体验订单 1：AI定制香水购买订单 2：商城购买订单
}

/**
 * 创建订单响应数据
 */
export interface OrderCreateResponse {
    id: string
}

/**
 * SKU信息
 */
export interface SkuInfo {
    skuId: number
    skuName: string
    description: string
    price: number
    giftBox: string
    image:string
}

/**
 * 订单商品项
 */
export interface OrderItem {
    itemId: number
    productId: number
    skuId: number
    productName: string
    subtitle: string
    productSpecs: string
    productSpecsMap: Record<string, any>
    productImage: string
    skuCode: string
    price: number
    quantity: number
    subtotal: number
    scentName: string
    scentFamily: string
    scentIntensity: number
    specText: string
}

/**
 * 订单详情
 */
export interface OrderDetail {
    createTime: string
    id: number
    orderSn: string
    status: number
    orderType: number
    recipient: string
    phone: string
    province: string
    city: string
    district: string
    payAmount: number
    totalAmount: number
    orderItems: OrderItem[]
}

/**
 * 香调笔记
 */
export interface ScentNotes {
    topNotes: string | string[] | null
    baseNotes: string | string[] | null
    middleNotes: string | string[] | null
    scentFamily: string
}

/**
 * 商品信息
 */
export interface ProductInfo {
    productId: number
    productName: string
    productCode: string
    categoryId: number
    brandId: number
    subtitle: string
    scentName: string
    scentNotes?: ScentNotes
    scentFamily: string
    scentTags: string[]
    scentIntensity: number
    mainImage: string[]
    images: string[]
    isHot: number
    isNew: number
    isRecommend: number
    isExclusive: number
    isLimited: number
    status: number
    sortOrder: number
    rating: string
    salesRanking: string
    price: number
    marketPrice: number
    description?: string
}

/**
 * 微信支付参数响应
 */
export interface WechatPayParamsResponse {
    prepayId: string
    nonceStr: string
    timeStamp: number
    paySign: string
}

/**
 * 订单列表项（简化版，用于列表展示）
 */
export interface OrderInfo {
    createTime: string                // 创建时间
    id: number                         // 订单ID
    status: number                     // 订单状态码
    orderType: number                  // 订单类型：0：喷香体验订单 1：AI定制香水购买订单 2：商城购买订单
    payAmount: number                  // 支付金额（分为单位）
    quantity: number                   // 数量
    orderTypeLabel: string             // 订单类型标签
    productImage: string               // 商品图片
    productName: string                // 商品名称
    subtitle: string                   // 商品副标题
    orderStatus: string                // 订单状态文本
    price: string                      // 价格（字符串格式，如 "129.00"）
    storeName: string                  // 店铺名称
    productSpecs: string               // 商品规格（JSON字符串）
    [key: string]: any                // 允许其他字段
}
  
export interface IPrice{
    price: number
}


/**
 * 创建订单请求参数
 */
// /wxApi/order/experienceOrderCreate
export interface ExperienceCreateRequest {
    productId:string
    // 订单类型：0：喷香体验订单 1：AI定制香水购买订单 2：商城购买订单
}

/**
 * 创建订单响应数据
 */
export interface ExperienceCreateResponse {
    id: string
}

/**
 * 免费试香次数统计
 */
export interface FreePerfumeCountSummary {
    dailyLimit: number
    usedCount: number
    remainingCount: number
    canUse: boolean
}

/**
 * 香水历史记录项
 */
export interface PerfumeHistoryRecord {
    productId?: number
    type?:string  //type为2，type为3，
    productName: string
    productImage: string
    resultId?: string
}

/**
 * 香水历史数据响应
 */
export interface PerfumeHistoryResponse {
    hasMore: boolean
    pageSize: number
    total: number
    pageNum: number
    records: PerfumeHistoryRecord[]
}

/**
 * 订单状态统计
 */
export interface OrderStatusCountSummary {
    pendingReceive: number
    pendingPayment: number
    pendingShipment: number
    completed: number
}
