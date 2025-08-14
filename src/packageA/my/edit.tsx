import React, { useState } from 'react'
import { View, Text, Image, } from '@tarojs/components'
import Taro, { useLoad, showToast, navigateBack } from '@tarojs/taro'
import { Button, Input } from '../../components'
import { AppContainer } from '../../components/layout'

interface UserEditInfo {
    name: string
    status: string
    avatarUrl?: string
    phone: string
    email: string
    bio: string
}

export default function Edit() {
    const [userInfo, setUserInfo] = useState<UserEditInfo>({
        name: 'Sophia',
        status: '今日已使用香氛 ✅',
        avatarUrl: '/assets/images/user-avatar.jpg',
        phone: '138****8888',
        email: 'sophia@example.com',
        bio: '热爱香氛的生活美学家'
    })

    const [isEditing, setIsEditing] = useState(false)

    useLoad(() => {
        console.log('编辑页面加载')
    })

    const handleInputChange = (field: keyof UserEditInfo, value: string) => {
        setUserInfo(prev => ({
            ...prev,
            [field]: value
        }))
        setIsEditing(true)
    }

    const handleAvatarClick = () => {
        Taro.chooseImage({
            count: 1,
            sizeType: ['compressed'],
            sourceType: ['album', 'camera'],
            success: (res) => {
                const tempFilePath = res.tempFilePaths[0]
                setUserInfo(prev => ({
                    ...prev,
                    avatarUrl: tempFilePath
                }))
                setIsEditing(true)
            }
        })
    }

    const handleSave = async () => {
        try {
            Taro.showLoading({ title: '保存中...' })

            // 这里应该调用API保存用户信息
            // await saveUserInfo(userInfo)

            // 模拟保存过程
            await new Promise(resolve => setTimeout(resolve, 800))

            showToast({
                title: '已保存',
                icon: 'success',
                duration: 1000
            })

            setIsEditing(false)

            // 延迟返回上一页
            setTimeout(() => {
                navigateBack()
            }, 1000)

        } catch (error) {
            showToast({
                title: '保存失败',
                icon: 'error'
            })
        } finally {
            Taro.hideLoading()
        }
    }

    const handleCancel = () => {
        navigateBack()
    }

    return (
        <AppContainer
            showNavigation={true}
            navigationConfig={{
                title: '编辑资料',
                showBack: true,
                backgroundColor: '#ffffff',
                textColor: '#000000',
                onBack: handleCancel
            }}
            backgroundColor="#ffffff"
            className="h-screen"
        >

            {/* 头像区域 */}
            <View className="flex justify-center pt-6 pb-4">
                <View
                    className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center"
                    onClick={handleAvatarClick}
                >
                    {userInfo.avatarUrl && userInfo.avatarUrl.trim() ? (
                        <Image
                            src={userInfo.avatarUrl}
                            className="w-full h-full rounded-full object-cover"
                        />
                    ) : (
                        <Text className="text-gray-400 text-xl font-light">
                            {userInfo.name.charAt(0)}
                        </Text>
                    )}
                </View>
            </View>

            {/* 表单区域 */}
            <View className="px-6 space-y-4">

                {/* 用户名 */}
                <Input
                    label="用户名"
                    value={userInfo.name}
                    onInput={(e) => handleInputChange('name', e.detail.value)}
                    placeholder="请输入用户名"
                    maxlength={20}
                />

                {/* 个性签名 */}
                <Input
                    label="个性签名"
                    value={userInfo.status}
                    onInput={(e) => handleInputChange('status', e.detail.value)}
                    placeholder="写点什么介绍一下自己..."
                    maxlength={50}
                />

                {/* 个人简介 */}
                <Input
                    label="个人简介"
                    value={userInfo.bio}
                    onInput={(e) => handleInputChange('bio', e.detail.value)}
                    placeholder="分享你的香氛故事..."
                    maxlength={100}
                />

                {/* 手机号 */}
                <Input
                    label="手机号"
                    value={userInfo.phone}
                    onInput={(e) => handleInputChange('phone', e.detail.value)}
                    placeholder="请输入手机号"
                    type="number"
                    maxlength={11}
                />

                {/* 邮箱 */}
                <Input
                    label="邮箱"
                    value={userInfo.email}
                    onInput={(e) => handleInputChange('email', e.detail.value)}
                    placeholder="请输入邮箱地址"
                    maxlength={50}
                />

            </View>

            {/* 底部操作按钮 */}
            <View className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-6">
                <Button
                    fullWidth
                    onClick={handleSave}
                    disabled={!isEditing}
                >
                    保存
                </Button>
            </View>

            {/* 底部占位空间 */}
            <View className="h-24"></View>
        </AppContainer>
    )
}