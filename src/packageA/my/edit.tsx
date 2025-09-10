import { useState } from 'react'
import { View, Text, Image, } from '@tarojs/components'
import Taro, { showToast, navigateBack } from '@tarojs/taro'
import { Button, Input } from '../../components'
import { AppContainer } from '../../components/layout'
import { request } from '../../actions/api'
import { routes, BASE_URL_DEV } from '../../data/route'
import { UpdateUserInfoRequest, UpdateUserInfoResponse } from '../../types'

interface UserEditInfo {
    name: string
    avatarUrl?: string
    phone?: string
    signature?: string
}

export default function Edit() {
    const user = Taro.getStorageSync('userInfo')
    console.log('从存储获取的用户信息:', user)
    
    const [userInfo, setUserInfo] = useState<UserEditInfo>({
        name: user?.name || '',
        avatarUrl: user?.avatar || user?.avatarUrl || '',
        phone: user?.phone || '',
        signature: user?.signature || '',
    }) 


    const [isEditing, setIsEditing] = useState(false)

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
            success: async (res) => {
                const tempFilePath = res.tempFilePaths[0]
                
                try {
                    Taro.showLoading({ title: '上传中...' })
                    
                    // 使用新的上传图片接口
                    const uploadRes = await Taro.uploadFile({
                        url: BASE_URL_DEV + routes.launched.uploadImage.path,
                        filePath: tempFilePath,
                        name: 'image', // 使用新的字段名
                        header: {
                            'Authorization': `Bearer ${Taro.getStorageSync('token')}`
                        }
                    })
                    console.log('uploadRes', uploadRes)
                    
                    const uploadData = JSON.parse(uploadRes.data)
                    
                    if (uploadData.success && uploadData.data?.url) {
                        setUserInfo(prev => ({
                            ...prev,
                            avatarUrl: uploadData.data.url
                        }))
                        setIsEditing(true)
                        
                        Taro.showToast({
                            title: '头像上传成功',
                            icon: 'success'
                        })
                    } else {
                        throw new Error(uploadData.message || '上传失败')
                    }
                } catch (error) {
                    console.error('头像上传失败:', error)
                    Taro.showToast({
                        title: '头像上传失败',
                        icon: 'error'
                    })
                } finally {
                    Taro.hideLoading()
                }
            }
        })
    }

    const handleSave = async () => {
        try {
            Taro.showLoading({ title: '保存中...' })

            // 构建更新请求参数
            const updateData: UpdateUserInfoRequest = {}
            
            // 只包含有变化的字段
            if (userInfo.name !== user?.name) {
                updateData.name = userInfo.name
            }
            if (userInfo.avatarUrl !== user?.avatar) {
                updateData.avatar = userInfo.avatarUrl
            }
            if (userInfo.phone !== user?.phone) {
                // 验证手机号格式
                if (userInfo.phone && !/^1[3-9]\d{9}$/.test(userInfo.phone)) {
                    Taro.hideLoading()
                    showToast({
                        title: '请输入正确的手机号格式',
                        icon: 'none'
                    })
                    return
                }
                updateData.phone = userInfo.phone
            }
            if (userInfo.signature !== user?.signature) {
                updateData.signature = userInfo.signature
            }

            // 如果没有变化，直接返回
            if (Object.keys(updateData).length === 0) {
                showToast({
                    title: '没有需要保存的更改',
                    icon: 'none',
                    duration: 1000
                })
                return
            }

            console.log('提交的用户信息更新数据:', updateData)

            // 调用API保存用户信息
            const response = await request<UpdateUserInfoResponse>({
                url: routes.launched.updateUserInfo.path,
                isAuthRequired: true,
                options: {
                    method: routes.launched.updateUserInfo.method as any,
                    data: updateData
                }
            })
            console.log('response', response)

            if (response) {
                // 更新本地存储的用户信息
                const updatedUserInfo = {
                    ...user,
                    ...updateData,
                    // 确保字段名称一致
                    avatar: updateData.avatar || user?.avatar,
                    avatarUrl: updateData.avatar || user?.avatarUrl || user?.avatar
                }
                console.log('更新前的用户信息:', user)
                console.log('更新数据:', updateData)
                console.log('更新后的用户信息:', updatedUserInfo)
                Taro.setStorageSync('userInfo', updatedUserInfo)

                showToast({
                    title: '保存成功',
                    icon: 'success',
                    duration: 1000
                })

                setIsEditing(false)

                // 延迟返回上一页
                setTimeout(() => {
                    navigateBack()
                }, 1000)
            } else {
                throw new Error('保存失败')
            }

        } catch (error) {
            console.error('保存用户信息失败:', error)
            
            // 处理手机号重复错误
            if (error instanceof Error && error.message.includes('phone')) {
                showToast({
                    title: '该手机号已被其他用户使用',
                    icon: 'none',
                    duration: 2000
                })
            } else if (error instanceof Error && error.message.includes('Unique constraint')) {
                showToast({
                    title: '手机号已存在，请使用其他手机号',
                    icon: 'none',
                    duration: 2000
                })
            } else {
                showToast({
                    title: error instanceof Error ? error.message : '保存失败',
                    icon: 'error'
                })
            }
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
                            className="w-full h-full rounded-full"
                            mode="aspectFill"
                            style={{
                                objectFit: 'cover',
                                width: '100%',
                                height: '100%'
                            }}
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

                {/* 姓名 */}
                <Input
                    label="姓名"
                    value={userInfo.name}
                    onInput={(e) => handleInputChange('name', e.detail.value)}
                    placeholder="请输入姓名"
                    maxlength={20}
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

                {/* 个性签名 */}
                <Input
                    label="个性签名"
                    value={userInfo.signature}
                    onInput={(e) => handleInputChange('signature', e.detail.value)}
                    placeholder="写点什么介绍一下自己..."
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