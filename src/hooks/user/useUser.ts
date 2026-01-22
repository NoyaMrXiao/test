import { useState, useEffect, useCallback } from 'react'
import Taro from '@tarojs/taro'

export interface UserInfo {
    id: number
    nickName: string
    avatar: string
    token: string
    phone?: string
    signature?: string
    [key: string]: any
}

/**
 * 获取用户信息的 Hook
 * @param redirectIfNotLogin 是否跳转到登录页（默认 true）
 */
export function useUserInfo() {
    const [user, setUser] = useState<UserInfo | null>(null)

    const loadUser = () => {
        const token = Taro.getStorageSync('token')
        const userInfo = Taro.getStorageSync('userInfo')

        if (!token) {
            // Taro.redirectTo({ url: '/pages/login/login' })
            setUser(null)
            return
        }

        if (token && userInfo) {
            try {
                // 检查userInfo是否已经是对象类型
                if (typeof userInfo === 'object' && userInfo !== null) {
                    setUser(userInfo as UserInfo)
                } else if (typeof userInfo === 'string') {
                    // 只有在是字符串的情况下才进行JSON解析
                    const parsedUserInfo = JSON.parse(userInfo)
                    setUser(parsedUserInfo)
                } else {
                    // 如果数据格式不正确，清除存储并跳转到登录页
                    console.warn('用户信息格式不正确，清除存储')
                    Taro.removeStorageSync('userInfo')
                    Taro.removeStorageSync('token')
                    Taro.redirectTo({ url: '/pages/login/login' })
                }
            } catch (error) {
                console.error('JSON解析用户信息失败:', error)
                // 清除损坏的数据
                Taro.removeStorageSync('userInfo')
                Taro.removeStorageSync('token')
                Taro.redirectTo({ url: '/pages/login/login' })
            }
        } else {
            // Taro.redirectTo({ url: '/pages/login/login' })
            setUser(null)
            return
        }
    }

    useEffect(loadUser, [])

    // 刷新用户信息的函数
    const refreshUser = useCallback(() => {
        loadUser()
    }, [])

    return { user, setUser, refreshUser }
}