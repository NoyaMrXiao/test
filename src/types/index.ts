/**
 * 通用类型定义
 */
// 基础响应接口
export type RequestMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  timestamp: string;
}

// 分页参数接口
export interface PaginationParams {
  page: number;
  limit: number;
  skip: number;
  offset: number;
}

// AI相关类型
export interface AIUsage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
}

export interface AIServiceResult<T = any> {
  data: T;
  usage: AIUsage;
  model: string;
  timestamp: string;
}

// 查询记录类型
export interface QueryRecord {
  id: string;
  input: string;
  result: any;
  usage: AIUsage;
  model: string;
  created_at: string;
  updated_at: string;
}


// 微信登录响应接口
export interface WechatLoginResponse {
	user: UserInfo
	accessToken: string
	refreshToken: string
	expiresIn: number
}

// 扫码检测相关类型
export interface ScanDetectionResult {
  isScanEntry: boolean;
  scanMethod: 'qrcode_scan' | 'qrcode_url' | 'referrer_scan' | 'path_scan' | '';
  qrCodeId?: string;
  decodedUrl?: string;
  options: any;
}

export interface WechatLaunchOptions {
  scene?: number;
  query?: {
    q?: string;
    [key: string]: any;
  };
  referrerInfo?: {
    appId?: string;
    extraData?: any;
  };
  path?: string;
  [key: string]: any;
}

// 扩展Express Request接口
export interface ExtendedRequest extends Request {
  validatedInput?: {
    [key: string]: any;
  };
  validatedSchema?: object;
  pagination?: {
    page: number;
    limit: number;
  };
  apiVersion?: string;
}

// 验证结果接口
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  sanitizedInput: any;
}

// 聊天相关类型定义

// 结构化输出配置
export interface ResponseFormat {
  type: 'json_schema';
  json_schema: {
    name: string;
    schema: object;
    strict?: boolean;
  };
}

// 聊天完成请求接口
export interface ChatCompletionRequest {
  content: string;
  temperature?: number;
  top_p?: number;
  n?: number;
  stream?: boolean;
  stop?: string | string[];
  max_tokens?: number;
  presence_penalty?: number;
  frequency_penalty?: number;
  logit_bias?: { [key: string]: number } | null;
  user?: string;
  response_format?: ResponseFormat;
}

// 聊天完成响应中的选择
export interface ChatChoice {
  index: number;
  message: {
    role: string;
    content: string;
  };
  finish_reason: string;
}

// 聊天完成响应接口
export interface ChatCompletionResponse {
  id: string;
  object: string;
  created: number;
  choices: ChatChoice[];
  usage: AIUsage;
}

// 微信相关类型定义

// 微信授权请求接口
export interface WechatAuthRequest {
  code: string;
}

// 微信授权响应接口
export interface WechatAuthResponse {
  openid: string;
  session_key: string;
  unionid?: string;
  errcode?: number;
  errmsg?: string;
}

// 用户信息接口
export interface UserInfo {
  id: string;  // 数据库用户ID
  openid: string;
  unionid?: string;
  session_key: string;
  email: string;
  username?: string;
  name?: string;
  avatar?: string;
  status: string;
  level: number;
  created_at: string;
  isNewUser: boolean;  // 标识是否为新创建的用户
}

// 配方相关类型定义

// 配方原料信息
export interface RecipeIngredientInfo {
  id: string;
  name: string;
  categoryName: string;
  noteStage: 'top' | 'middle' | 'base';
  ratio: string;
  nozzleId?: string;
  position?: number;
}


// 简化版配方信息（用于列表展示）
export interface RecipeSummary {
  id: string;
  code: string;
  name: string;
  nameEn: string;
  imageUrl: string;
  lastingTime: string;
  isRecommended: boolean;
  usageCount: number;
  remainingUses?: number;
  creatorId?: string;
  creatorName?: string;
  notes?: string;
  formula?: {
    name: string; 
    nameEn: string;
    type: string; 
    image: string;
    topNotes: string;
    middleNotes: string;
    baseNotes: string;
    topNotesDescription: string;
    middleNotesDescription: string;
    baseNotesDescription: string;
  };
  personality?: string;
  personalityDescription?: string;
  healing?: number;
  mystery?: number;
  vitality?: number;
  warmth?: number;
  createdAt: string;
  updatedAt: string;
}

// 配方详细信息（用于详情页展示）
export interface RecipeDetail extends RecipeSummary {
  ingredients: RecipeIngredientInfo[];
  isFavorite?: boolean; // 当前用户是否已收藏
}

// 获取推荐配方请求参数
export interface GetRecommendedRecipesRequest {
  userId?: string; // 用户ID，用于获取收藏状态
  page?: number;
  limit?: number;
  type?: string; // 香调类型筛选
}

// 获取用户配方请求参数
export interface GetUserRecipesRequest {
  userId: string;
  page?: number;
  limit?: number;
  type?: string;
}

// 创建配方请求参数
export interface CreateRecipeRequest {
  code: string;
  name: string;
  nameEn?: string;
  type: string;
  lastingTime: string;
  isRecommended?: boolean;
  remainingUses?: number;
  userPersona?: {
    title: string;
    description: string;
  };
  notes?: {
    top: string;
    middle: string;
    base: string;
  };
  ingredients: {
    ingredientId: string;
    noteStage: 'top' | 'middle' | 'base';
    ratio: string;
    nozzleId?: string;
  }[];
  // 注意：creatorId 从请求头或JWT token中获取，不在请求体中
}

// 分页响应接口
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// 日志相关类型定义

// 事件类型枚举
export type EventType = 
  | 'click'
  | 'page_view'
  | 'scroll'
  | 'input'
  | 'submit'
  | 'search'
  | 'share'
  | 'download'
  | 'login'
  | 'logout'
  | 'purchase'
  | 'add_to_cart'
  | 'remove_from_cart'
  | 'scan_qr'
  | 'recipe_select'
  | 'perfume_spray'
  | 'questionnaire_start'
  | 'questionnaire_complete'
  | 'custom';

// 创建日志请求参数
export interface CreateLogRequest {
  eventId: string;
  userId: string;
  sessionId: string;
  eventType: EventType;
  eventName: string;
  pagePath?: string;
  elementId?: string;
  eventProperties?: Record<string, any>;
  userProperties?: Record<string, any>;
  deviceInfo?: {
    userAgent?: string;
    platform?: string;
    screenResolution?: string;
    language?: string;
    timezone?: string;
  };
  locationInfo?: {
    ip?: string;
    country?: string;
    region?: string;
    city?: string;
    latitude?: number;
    longitude?: number;
  };
  timestamp?: number; // 可选，不提供则使用当前时间
}

// 批量创建日志请求参数
export interface BatchCreateLogsRequest {
  logs: CreateLogRequest[];
}

// 查询日志请求参数
export interface GetLogsRequest {
  userId?: string;
  sessionId?: string;
  eventType?: EventType;
  eventName?: string;
  startTime?: string; // ISO 8601 格式
  endTime?: string;   // ISO 8601 格式
  page?: number;
  limit?: number;
}

// 日志信息
export interface UserActionLogInfo {
  id: string;
  eventId: string;
  userId: string;
  sessionId: string;
  eventType: EventType;
  eventName: string;
  pagePath?: string;
  elementId?: string;
  eventProperties?: Record<string, any>;
  userProperties?: Record<string, any>;
  deviceInfo?: Record<string, any>;
  locationInfo?: Record<string, any>;
  timestamp: string; // 转换为字符串格式的时间戳
  createdAt: string;
  // 关联的用户信息（可选）
  user?: {
    id: string;
    name?: string;
    username?: string;
    email: string;
  };
}

// 订单相关类型定义

// 体验订单状态枚举
export type ExperienceOrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'inProgress'
  | 'completed'
  | 'cancelled';

// 购买订单状态枚举
export type PurchaseOrderStatus = 
  | 'pending'
  | 'paid'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'completed'
  | 'cancelled'
  | 'refunded';

// 物流状态枚举
export type ShippingStatus = 
  | 'pending'
  | 'current'
  | 'completed';

// 物流步骤信息
export interface ShippingStepInfo {
  id: string;
  step: string;
  status: ShippingStatus;
  time?: string;
  order: number;
  remark?: string;
}

// 体验订单信息
export interface ExperienceOrderInfo {
  id: string;
  orderNumber: string;
  userId: string;
  recipeId: string;
  perfumeName: string;
  status: ExperienceOrderStatus;
  price: number;
  imageUrl?: string;
  description?: string;
  machineId?: string;
  duration?: number;
  createTime: string;
  updatedAt: string;
  // 关联信息
  user?: {
    id: string;
    name?: string;
    username?: string;
    email: string;
    openID: string;
  };
  recipe?: {
    id: string;
    code: string;
    name: string;
    type: string;
  };
  machine?: {
    id: string;
    code: string;
    location: string;
  };
}

// 购买订单信息
export interface PurchaseOrderInfo {
  id: string;
  orderNumber: string;
  userId: string;
  recipeId?: string;
  perfumeName: string;
  status: PurchaseOrderStatus;
  price: number;
  imageUrl?: string;
  description?: string;
  trackingNumber?: string;
  quantity: number;
  volume?: string;
  giftWrap: boolean;
  // 收货地址信息
  receiverName?: string;
  receiverPhone?: string;
  province?: string;
  city?: string;
  district?: string;
  detailAddress?: string;
  postalCode?: string;
  addressTag?: string;
  createTime: string;
  updatedAt: string;
  // 关联信息
  user?: {
    id: string;
    name?: string;
    username?: string;
    email: string;
  };
  recipe?: {
    id: string;
    code: string;
    name: string;
    type: string;
  };
  shippingSteps?: ShippingStepInfo[];
}

// 创建体验订单请求参数
export interface CreateExperienceOrderRequest {
  userId: string;
  recipeId: string;
  perfumeName: string;
  price: number;
  imageUrl?: string;
  description?: string;
}

// 创建购买订单请求参数
export interface CreatePurchaseOrderRequest {
  userId: string;
  recipeId?: string;
  perfumeName: string;
  price: number;
  imageUrl?: string;
  description?: string;
  quantity?: number;
  volume?: string;
  giftWrap?: boolean;
  // 收货地址信息
  receiverName: string;
  receiverPhone: string;
  province: string;
  city: string;
  district?: string;
  detailAddress: string;
  postalCode?: string;
  addressTag?: string;
}

// 更新订单状态请求参数
export interface UpdateOrderStatusRequest {
  status: ExperienceOrderStatus | PurchaseOrderStatus;
  remark?: string;
}

// 更新物流信息请求参数
export interface UpdateShippingRequest {
  trackingNumber?: string;
  steps: {
    step: string;
    status: ShippingStatus;
    time?: string;
    order: number;
    remark?: string;
  }[];
}

// 查询订单请求参数
export interface GetOrdersRequest {
  userId?: string;
  status?: ExperienceOrderStatus | PurchaseOrderStatus;
  startTime?: string;
  endTime?: string;
  page?: number;
  limit?: number;
}

// 订单统计信息
export interface OrderStatsInfo {
  totalExperienceOrders: number;
  totalPurchaseOrders: number;
  experienceOrdersByStatus: Array<{
    status: ExperienceOrderStatus;
    count: number;
  }>;
  purchaseOrdersByStatus: Array<{
    status: PurchaseOrderStatus;
    count: number;
  }>;
  totalRevenue: number;
  timeRange?: {
    startTime?: string;
    endTime?: string;
  };
}

// 价格相关类型定义

// 价格类型枚举
export type PriceType = 
  | 'EXPERIENCE_SPRAY'
  | 'CUSTOM_BOTTLE_30ML'
  | 'CUSTOM_BOTTLE_50ML'
  | 'GIFT_WRAP'
  | 'EXPRESS_SHIPPING';

// 价格配置信息
export interface PriceConfigInfo {
  id: string;
  type: PriceType;
  name: string;
  amount: number;
  currency: string;
  isActive: boolean;
  description?: string;
  imageUrls?: string[]; // 商品图片列表
  createdAt: string;
  updatedAt: string;
}

// 获取价格配置请求参数
export interface GetPriceConfigsRequest {
  type?: PriceType;
  isActive?: boolean;
  page?: number;
  limit?: number;
}

// 分组的价格配置响应
export interface GroupedPriceConfigs {
  experienceSpray?: PriceConfigInfo[];
  customBottles?: PriceConfigInfo[];
  services?: PriceConfigInfo[];
}

// 地址相关类型定义

// 用户地址信息
export interface UserAddressInfo {
  id: string;
  userId: string;
  receiverName: string;
  receiverPhone: string;
  province: string;
  city: string;
  district?: string;
  detailAddress: string;
  postalCode?: string;
  addressTag?: string;
  isDefault: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// 创建用户地址请求参数
export interface CreateUserAddressRequest {
  receiverName: string;
  receiverPhone: string;
  province: string;
  city: string;
  district?: string;
  detailAddress: string;
  postalCode?: string;
  addressTag?: string;
  isDefault?: boolean;
}

// 更新用户地址请求参数
export interface UpdateUserAddressRequest {
  receiverName?: string;
  receiverPhone?: string;
  province?: string;
  city?: string;
  district?: string;
  detailAddress?: string;
  postalCode?: string;
  addressTag?: string;
  isDefault?: boolean;
  isActive?: boolean;
}

// 获取用户地址列表请求参数
export interface GetUserAddressesRequest {
  userId: string;
  isActive?: boolean;
  page?: number;
  limit?: number;
}

// 微信支付相关类型定义

// 微信支付统一下单请求参数
export interface WechatPayUnifiedOrderRequest {
  userId: string;
  orderId: string;
  body: string;          // 商品描述
  totalFee: number;      // 总金额（分）
  spbillCreateIp: string; // 用户端IP
  openid?: string;       // 用户openid（小程序支付必需）
  attach?: string | object; // 附加数据（字符串或对象，对象会自动序列化为JSON）
}

// 微信支付统一下单响应
export interface WechatPayUnifiedOrderResponse {
  return_code: string;
  return_msg?: string;
  appid?: string;
  mch_id?: string;
  nonce_str?: string;
  sign?: string;
  result_code?: string;
  err_code?: string;
  err_code_des?: string;
  prepay_id?: string;
  trade_type?: string;
}

// 微信支付参数（返回给前端）
export interface WechatPayParams {
  appId: string;
  timeStamp: string;
  nonceStr: string;
  package: string;
  signType: string;
  paySign: string;
}

// 微信支付回调通知数据
export interface WechatPayNotifyData {
  return_code: string;
  return_msg?: string;
  appid?: string;
  mch_id?: string;
  nonce_str?: string;
  sign?: string;
  result_code?: string;
  err_code?: string;
  err_code_des?: string;
  openid?: string;
  is_subscribe?: string;
  trade_type?: string;
  bank_type?: string;
  total_fee?: string;
  fee_type?: string;
  cash_fee?: string;
  cash_fee_type?: string;
  transaction_id?: string;
  out_trade_no?: string;
  attach?: string;
  time_end?: string;
}

// 微信支付订单查询请求
export interface WechatPayOrderQueryRequest {
  transactionId?: string; // 微信订单号
  outTradeNo?: string;    // 商户订单号
}

// 微信支付订单查询响应
export interface WechatPayOrderQueryResponse {
  return_code: string;
  return_msg?: string;
  appid?: string;
  mch_id?: string;
  nonce_str?: string;
  sign?: string;
  result_code?: string;
  err_code?: string;
  err_code_des?: string;
  openid?: string;
  is_subscribe?: string;
  trade_type?: string;
  trade_state?: string;
  bank_type?: string;
  total_fee?: string;
  fee_type?: string;
  cash_fee?: string;
  cash_fee_type?: string;
  transaction_id?: string;
  out_trade_no?: string;
  attach?: string;
  time_end?: string;
  trade_state_desc?: string;
}

// ==================== 问卷相关类型定义 ====================

// 问卷信息接口
export interface QuestionnaireInfo {
  id: string;
  title: string;
  description?: string;
  version: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  questions?: QuestionInfo[];
  userQuestionnaire?: UserQuestionnaireInfo;
}

// 题目信息接口
export interface QuestionInfo {
  id: string;
  questionnaireId: string;
  title: string;
  description?: string;
  options?: string[]; // 选项数组，为空时是开放式题目，不为空时是选择题
  isRequired: boolean;
  order: number;
  createdAt: string;
  userAnswer?: UserAnswerInfo;
}

// 用户答卷信息接口
export interface UserQuestionnaireInfo {
  id: string;
  userId: string;
  questionnaireId: string;
  status: 'inProgress' | 'completed' | 'abandoned';
  startTime: string;
  completeTime?: string;
  createdAt: string;
  updatedAt: string;
  userAnswers?: UserAnswerInfo[];
  questionnaire?: QuestionnaireInfo;
}

// 用户答案信息接口
export interface UserAnswerInfo {
  id: string;
  userQuestionnaireId: string;
  questionId: string;
  answer?: string; // 用户答案（选择题存储选择的选项文本，开放题存储文本内容）
  createdAt: string;
  updatedAt: string;
  question?: QuestionInfo;
}

// 创建问卷请求接口
export interface CreateQuestionnaireRequest {
  title: string;
  description?: string;
  version?: string;
  isActive?: boolean;
  questions?: CreateQuestionRequest[];
}

// 创建题目请求接口
export interface CreateQuestionRequest {
  title: string;
  description?: string;
  options?: string[]; // 选项数组，为空时是开放式题目，不为空时是选择题
  isRequired?: boolean;
  order?: number;
}

// 开始答卷请求接口
export interface StartQuestionnaireRequest {
  userId: string;
  questionnaireId: string;
}

// 提交答案请求接口
export interface SubmitAnswerRequest {
  questionId: string;
  answer?: string; // 用户答案（选择题提交选择的选项文本，开放题提交文本内容）
}

// 提交答卷请求接口
export interface SubmitQuestionnaireRequest {
  userQuestionnaireId: string;
  answers: SubmitAnswerRequest[];
}

// 查询问卷请求接口
export interface GetQuestionnairesRequest {
  isActive?: boolean;
  version?: string;
  userId?: string; // 用于获取特定用户的答卷状态
  page?: number;
  limit?: number;
}

// 查询用户答卷请求接口
export interface GetUserQuestionnairesRequest {
  userId: string;
  questionnaireId?: string;
  status?: 'inProgress' | 'completed' | 'abandoned';
  page?: number;
  limit?: number;
}

// 问卷统计信息接口
export interface QuestionnaireStatsInfo {
  totalQuestionnaires: number;
  activeQuestionnaires: number;
  totalUserQuestionnaires: number;
  completedUserQuestionnaires: number;
  inProgressUserQuestionnaires: number;
  abandonedUserQuestionnaires: number;
  completionRate: number;
  avgCompletionTime: number; // 平均完成时间（分钟）
}

// 题目统计信息接口
export interface QuestionStatsInfo {
  questionId: string;
  questionTitle: string;
  totalAnswers: number;
  choiceStats?: {
    optionText: string;
    count: number;
    percentage: number;
  }[]; // 选择题的选项统计
  answerSamples?: string[]; // 答案样本（选择题显示选项分布，开放题显示文本样本）
}

// 分页问卷响应接口
export interface PaginatedQuestionnairesResponse extends PaginatedResponse<QuestionnaireInfo> {}

// 分页用户答卷响应接口
export interface PaginatedUserQuestionnairesResponse extends PaginatedResponse<UserQuestionnaireInfo> {}

// ==================== 问卷相关类型定义结束 ====================

// ==================== 原料相关类型定义 ====================

// 原料类别信息接口
export interface IngredientCategoryInfo {
  id: string;
  name: string;
  imageUrl?: string;
  description?: string;
  createdAt: string;
  ingredientCount?: number; // 该类别下原料数量
}

// 原料信息接口
export interface IngredientInfo {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  createdAt: string;
  // 关联的喷口数量
  nozzleCount?: number;
  // 关联的配方数量
  recipeCount?: number;
  category?: IngredientCategoryInfo;
}

// 原料详细信息接口（包含关联信息）
export interface IngredientDetailInfo extends IngredientInfo {
  // 关联的喷口信息
  nozzles?: {
    id: string;
    sprayId: string;
    machineId: string;
    machineCode: string;
    machineLocation: string;
    position?: number;
  }[];
  // 关联的配方信息
  recipes?: {
    id: string;
    code: string;
    name: string;
    type: string;
    noteStage: 'top' | 'middle' | 'base';
    ratio: string;
  }[];
}

// 创建原料类别请求接口
export interface CreateIngredientCategoryRequest {
  name: string;
  imageUrl?: string;
  description?: string;
}

// 更新原料类别请求接口
export interface UpdateIngredientCategoryRequest {
  name?: string;
  imageUrl?: string;
  description?: string;
}

// 创建原料请求接口
export interface CreateIngredientRequest {
  name: string;
  categoryId: string;
}

// 更新原料请求接口
export interface UpdateIngredientRequest {
  name?: string;
  categoryId?: string;
}

// 获取原料类别列表请求接口
export interface GetIngredientCategoriesRequest {
  includeIngredientCount?: boolean;
  page?: number;
  limit?: number;
}

// 获取原料列表请求接口
export interface GetIngredientsRequest {
  categoryId?: string;
  search?: string; // 按原料名称搜索
  includeStats?: boolean; // 是否包含统计信息（喷口数量、配方数量）
  page?: number;
  limit?: number;
}

// 原料统计信息接口
export interface IngredientStatsInfo {
  totalCategories: number;
  totalIngredients: number;
  categoryStats: Array<{
    categoryId: string;
    categoryName: string;
    ingredientCount: number;
  }>;
  topUsedIngredients: Array<{
    ingredientId: string;
    ingredientName: string;
    categoryName: string;
    usageCount: number; // 在配方中的使用次数
  }>;
}

// 分页原料类别响应接口
export interface PaginatedIngredientCategoriesResponse extends PaginatedResponse<IngredientCategoryInfo> {}

// 分页原料响应接口
export interface PaginatedIngredientsResponse extends PaginatedResponse<IngredientInfo> {}

// ==================== 原料相关类型定义结束 ====================

// ==================== 机器相关类型定义 ====================

// 机器信息接口
export interface MachineInfo {
  id: string;
  code: string;
  location: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  // 关联的喷口数量
  nozzleCount?: number;
  // 关联的体验订单数量
  experienceOrderCount?: number;
  // 关联的二维码映射数量
  qrCodeMappingCount?: number;
}

// 机器详细信息接口（包含关联信息）
export interface MachineDetailInfo extends MachineInfo {
  // 关联的喷口信息
  nozzles?: {
    id: string;
    sprayId: string;
    ingredientId: string;
    ingredientName: string;
    ingredientCategoryName: string;
    position?: number;
  }[];
  // 关联的体验订单信息（最近的几条）
  recentExperienceOrders?: {
    id: string;
    orderNumber: string;
    userId: string;
    userName?: string;
    recipeId: string;
    recipeName: string;
    perfumeName: string;
    status: string;
    createTime: string;
  }[];
  // 关联的二维码映射信息
  qrCodeMappings?: {
    id: string;
    qrCode: string;
    isActive: boolean;
    description?: string;
    createdAt: string;
  }[];
}

// 创建机器请求接口
export interface CreateMachineRequest {
  code: string;
  location: string;
  status?: string;
}

// 更新机器请求接口
export interface UpdateMachineRequest {
  code?: string;
  location?: string;
  status?: string;
}

// 获取机器列表请求接口
export interface GetMachinesRequest {
  status?: string; // 按状态筛选
  location?: string; // 按位置搜索
  includeStats?: boolean; // 是否包含统计信息（喷口数量、订单数量等）
  page?: number;
  limit?: number;
}

// 机器统计信息接口
export interface MachineStatsInfo {
  totalMachines: number;
  statusStats: Array<{
    status: string;
    count: number;
    percentage: number;
  }>;
  locationStats: Array<{
    location: string;
    machineCount: number;
    activeCount: number;
    inactiveCount: number;
  }>;
  topActiveMachines: Array<{
    machineId: string;
    machineCode: string;
    location: string;
    experienceOrderCount: number;
    nozzleCount: number;
  }>;
  recentActivity: Array<{
    machineId: string;
    machineCode: string;
    location: string;
    lastOrderTime?: string;
    lastOrderCount: number; // 最近24小时的订单数量
  }>;
}

// ==================== 统一订单相关类型定义 ====================

// 统一订单信息（用于列表展示）
export interface UnifiedOrderInfo {
  id: string;
  orderNumber: string;
  perfumeName: string;
  type: 'experience' | 'purchase';
  typeText: string;
  status: string;
  statusText: string;
  createTime: string;
  price: number;
  imageUrl?: string;
}

// 获取统一订单列表请求参数
export interface GetUnifiedOrdersRequest {
  userId?: string;
  type?: 'experience' | 'purchase' | 'all';
  status?: string;
  startTime?: string;
  endTime?: string;
  page?: number;
  limit?: number;
}

// 分页统一订单响应接口
export interface PaginatedUnifiedOrdersResponse extends PaginatedResponse<UnifiedOrderInfo> {}

// 机器喷口分配请求接口
export interface AssignNozzleRequest {
  sprayId: string;
  ingredientId: string;
  position?: number;
}

// 机器喷口更新请求接口
export interface UpdateNozzleRequest {
  ingredientId?: string;
  position?: number;
}

// 机器二维码映射请求接口
export interface CreateQrCodeMappingRequest {
  qrCode: string;
  machineCode: string;
  isActive?: boolean;
  description?: string;
}

// 更新二维码映射请求接口
export interface UpdateQrCodeMappingRequest {
  qrCode?: string;
  machineCode?: string;
  isActive?: boolean;
  description?: string;
}

// 分页机器响应接口
export interface PaginatedMachinesResponse extends PaginatedResponse<MachineInfo> {}

// ==================== 配方收藏相关类型定义 ====================

// 用户收藏配方信息
export interface UserFavoriteRecipeInfo {
  id: string;
  userId: string;
  recipeId: string;
  createdAt: string;
  recipe?: RecipeSummary;
}

// 添加收藏请求
export interface AddFavoriteRecipeRequest {
  userId: string;
  recipeId: string;
}

// 取消收藏请求
export interface RemoveFavoriteRecipeRequest {
  userId: string;
  recipeId: string;
}

// 获取用户收藏配方列表请求
export interface GetUserFavoriteRecipesRequest {
  userId: string;
  page?: number;
  limit?: number;
  type?: string; // 香调类型筛选
}

// 分页收藏配方响应
export interface PaginatedFavoriteRecipesResponse extends PaginatedResponse<UserFavoriteRecipeInfo> {}

// ==================== 喷香相关类型定义 ====================

/**
 * 喷香请求参数
 */
export interface SprayRequest {
  recipeId: string;  // 配方ID
  machineId: string; // 机器ID
}

/**
 * 喷香结果详情
 */
export interface SprayResult {
  success: boolean;
  message: string;
  details: {
    nozzlesUsed: number;        // 使用的喷口数量
    ingredientsSprayed: string[]; // 喷香的原料列表
    sprayIntensity: 'low' | 'medium' | 'high'; // 喷香强度
    sprayDuration: number;      // 喷香持续时间（毫秒）
  };
}

/**
 * 喷香元数据
 */
export interface SprayMetadata {
  operator: string;     // 操作员
  batchNumber: string;  // 批次号
  qualityScore: number; // 质量评分
  recipeUsage?: {       // 配方使用情况（可选）
    usageCount: number;     // 已使用次数
    remainingUses: number | null; // 剩余使用次数
  };
}

/**
 * 喷香响应结果
 */
export interface SprayResponse {
  sprayId: string;      // 喷香操作ID
  recipeId: string;     // 配方ID
  machineId: string;    // 机器ID
  status: 'pending' | 'processing' | 'completed' | 'failed'; // 喷香状态
  startTime: string;    // 开始时间
  endTime: string;      // 结束时间
  duration: number;     // 持续时间（毫秒）
  result: SprayResult;  // 喷香结果
  metadata: SprayMetadata; // 喷香元数据
}

// ==================== 机器相关类型定义结束 ====================

// ==================== 权限管理相关类型定义 ====================

// JWT载荷接口
export interface JwtPayload {
  userId: string;
  email: string;
  username?: string;
  roles: string[]; // 角色名称数组
  permissions: string[]; // 权限名称数组
  iat?: number; // 签发时间
  exp?: number; // 过期时间
}

// JWT认证请求接口
export interface JwtAuthRequest extends Request {
  user?: JwtPayload; // 经过JWT中间件验证后添加的用户信息
}

// 角色信息接口
export interface RoleInfo {
  id: string;
  name: string;
  displayName: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  permissions?: PermissionInfo[];
  userCount?: number; // 拥有该角色的用户数量
}

// 权限信息接口
export interface PermissionInfo {
  id: string;
  name: string;
  displayName: string;
  description?: string;
  resource: string;
  action: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// 用户角色信息接口
export interface UserRoleInfo {
  id: string;
  userId: string;
  roleId: string;
  createdAt: string;
  createdBy?: string;
  role: RoleInfo;
}

// 角色权限信息接口
export interface RolePermissionInfo {
  id: string;
  roleId: string;
  permissionId: string;
  createdAt: string;
  createdBy?: string;
  permission: PermissionInfo;
}

// 登录请求接口
export interface LoginRequest {
  email?: string;
  username?: string;
  password: string;
}

// 登录响应接口
export interface LoginResponse {
  user: {
    id: string;
    email: string;
    username?: string;
    name?: string;
    avatar?: string;
    status: string;
    level: number;
    roles: string[];
    permissions: string[];
  };
  accessToken: string;
  refreshToken: string;
  expiresIn: number; // access token过期时间（秒）
}

// 刷新令牌请求接口
export interface RefreshTokenRequest {
  refreshToken: string;
}

// 刷新令牌响应接口
export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

// ==================== 通用认证令牌相关类型 ====================

// 令牌类型枚举
export enum TokenType {
  REFRESH_TOKEN = 'REFRESH_TOKEN',
  API_KEY = 'API_KEY',
  ADMIN_TOKEN = 'ADMIN_TOKEN',
  SYSTEM_TOKEN = 'SYSTEM_TOKEN',
  TEMPORARY_ACCESS = 'TEMPORARY_ACCESS',
  EMAIL_VERIFICATION = 'EMAIL_VERIFICATION',
  PASSWORD_RESET = 'PASSWORD_RESET',
  QRCODE_TOKEN = 'QRCODE_TOKEN',
  WEBHOOK_TOKEN = 'WEBHOOK_TOKEN',
  INTEGRATION_TOKEN = 'INTEGRATION_TOKEN'
}

// 认证令牌信息接口
export interface AuthTokenInfo {
  id: string;
  token: string;
  tokenType: TokenType;
  userId: string;
  name?: string;
  scopes?: string[];
  expiresAt?: Date;
  lastUsedAt?: Date;
  isRevoked: boolean;
  isActive: boolean;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

// 创建认证令牌请求接口
export interface CreateAuthTokenRequest {
  tokenType: TokenType;
  name?: string;
  scopes?: string[];
  expiresAt?: Date;
  metadata?: Record<string, any>;
}

// 创建认证令牌响应接口
export interface CreateAuthTokenResponse {
  id: string;
  token: string;
  tokenType: TokenType;
  name?: string;
  scopes?: string[];
  expiresAt?: Date;
  createdAt: Date;
}

// 令牌验证结果接口
export interface TokenValidationResult {
  isValid: boolean;
  tokenInfo?: AuthTokenInfo;
  error?: string;
}

// 令牌列表查询参数接口
export interface TokenListParams extends PaginationParams {
  tokenType?: TokenType;
  isActive?: boolean;
  isRevoked?: boolean;
  userId?: string;
}

// 用户注册请求接口（适配微信小程序）
export interface RegisterRequest {
  email: string;
  username?: string;
  password?: string; // 微信用户可以不设置密码
  name?: string;
  confirmPassword?: string; // 只有在设置密码时才需要
}

// 创建角色请求接口
export interface CreateRoleRequest {
  name: string;
  displayName: string;
  description?: string;
  permissionIds?: string[]; // 分配的权限ID数组
}

// 更新角色请求接口
export interface UpdateRoleRequest {
  name?: string;
  displayName?: string;
  description?: string;
  isActive?: boolean;
  permissionIds?: string[]; // 重新分配的权限ID数组
}

// 创建权限请求接口
export interface CreatePermissionRequest {
  name: string;
  displayName: string;
  description?: string;
  resource: string;
  action: string;
}

// 更新用户信息请求接口
export interface UpdateUserInfoRequest {
  username?: string;    // 用户名（可选）
  name?: string;        // 姓名（可选）
  avatar?: string;      // 头像URL（可选）
  email?: string;       // 邮箱（可选）
  phone?: string;       // 手机号（可选）
  signature?: string;   // 个性签名（可选）
}

// 更新用户信息响应接口
export interface UpdateUserInfoResponse {
  success: boolean;
  message?: string;
  data?: {
    id: string;
    username?: string;
    name?: string;
    avatar?: string;
    email?: string;
    phone?: string;
    signature?: string;
    updatedAt: string;
  };
}

// 更新权限请求接口
export interface UpdatePermissionRequest {
  name?: string;
  displayName?: string;
  description?: string;
  resource?: string;
  action?: string;
  isActive?: boolean;
}

// 分配用户角色请求接口
export interface AssignUserRoleRequest {
  userId: string;
  roleIds: string[]; // 角色ID数组
}

// 移除用户角色请求接口
export interface RemoveUserRoleRequest {
  userId: string;
  roleIds: string[]; // 要移除的角色ID数组
}

// 权限检查请求接口
export interface PermissionCheckRequest {
  userId: string;
  resource: string;
  action: string;
}

// 权限检查响应接口
export interface PermissionCheckResponse {
  hasPermission: boolean;
  userRoles: string[];
  requiredPermission: string;
}

// 获取角色列表请求接口
export interface GetRolesRequest {
  isActive?: boolean;
  includePermissions?: boolean;
  includeUserCount?: boolean;
  page?: number;
  limit?: number;
}

// 获取权限列表请求接口
export interface GetPermissionsRequest {
  resource?: string;
  action?: string;
  isActive?: boolean;
  page?: number;
  limit?: number;
}

// 获取用户角色请求接口
export interface GetUserRolesRequest {
  userId: string;
  includePermissions?: boolean;
}

// 权限资源和操作枚举
export enum ResourceType {
  USER = 'user',
  ROLE = 'role',
  PERMISSION = 'permission',
  RECIPE = 'recipe',
  ORDER = 'order',
  MACHINE = 'machine',
  INGREDIENT = 'ingredient',
  LOG = 'log',
  QUESTIONNAIRE = 'questionnaire',
  PAYMENT = 'payment',
  PRICE = 'price',
  ADDRESS = 'address',
  CHAT = 'chat'
}

export enum ActionType {
  CREATE = 'create',
  READ = 'read',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  ASSIGN = 'assign',
  MANAGE = 'manage',
  APPROVE = 'approve',
  REJECT = 'reject'
}

// 扩展Express Request接口以包含JWT用户信息
export interface AuthenticatedRequest extends ExtendedRequest {
  user?: JwtPayload;
}

// 权限中间件选项接口
export interface PermissionMiddlewareOptions {
  resource: ResourceType | string;
  action: ActionType | string;
  requireAll?: boolean; // 是否需要满足所有权限，默认为false（满足任一权限即可）
}

// 分页角色响应接口
export interface PaginatedRolesResponse extends PaginatedResponse<RoleInfo> {}

// 分页权限响应接口
export interface PaginatedPermissionsResponse extends PaginatedResponse<PermissionInfo> {}

// 用户详细信息（包含角色权限）
export interface UserDetailWithAuth extends UserInfo {
  roles: RoleInfo[];
  permissions: PermissionInfo[];
  lastLoginAt?: string;
  isEmailVerified: boolean;
}

// 修改密码请求接口
export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

// 重置密码请求接口
export interface ResetPasswordRequest {
  email: string;
  token: string;
  newPassword: string;
  confirmPassword: string;
}

// 忘记密码请求接口
export interface ForgotPasswordRequest {
  email: string;
}

// ==================== 权限管理相关类型定义结束 ====================

export type { ProductData } from './product'
