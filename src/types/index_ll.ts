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
 * 微信登录响应数据
 */
export interface WeChatLoginResponse {
    createTime: string
    userId: number
    nickName: string
    openId: string
    token: string
    delFlag: number
    lastLoginTime: string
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
    recipient: string      // 收件人
    phone: string          // 电话
    province: string       // 省份
    city: string           // 城市
    district: string       // 区
    detailAddress: string  // 详细地址
    isDefault: "0" | "1"   // 是否默认（"0"表示否，"1"表示是）
}

/**
 * 更新地址响应数据
 */
export interface UpdateAddressResponse extends AddressInfo {
    // 可以添加其他返回字段
}
  