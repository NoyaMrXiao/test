import { useState } from 'react'
import { View, Text, Image, } from '@tarojs/components'
import Taro, { showToast, navigateBack } from '@tarojs/taro'
import { Button, Input } from '../../components'
import { AppContainer } from '../../components/layout'
import { routes, BASE_URL_PROD } from '../../data/route'
import { basicRequest } from '@/actions/api_ll'
import { UpdateUserInfoRequest, UpdateUserInfoResponse } from '@/types/index_ll'

interface UserEditInfo {
    nickName: string
    avatarUrl?: string
    phone?: string
    personalSignature?: string
}

export default function Edit() {
    const user = Taro.getStorageSync('userInfo')
    
    const [userInfo, setUserInfo] = useState<UserEditInfo>({
        nickName: user?.nickName || '',
        avatarUrl: user?.avatar || user?.avatarUrl || '',
        phone: user?.phone || '',
        personalSignature: user?.personalSignature || '',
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
                        url: BASE_URL_PROD + routes.ll.uploadImage.path,
                        filePath: tempFilePath,
                        name: 'file', // 使用新的字段名
                        header: {
                            'Wx-Token': `${Taro.getStorageSync('token')}`
                        }
                    })

                    console.log('uploadRes', uploadRes)
                //   \{"msg":"æä½æå","code":200,"data":{"fileName":"NUalIyEQGLWM052ac8ec24f6f9d1c42e5d046f583ded.png","avatarUrl":"http://www.ode.asia/ode_mini_new/profile/upload/2025/10/31/NUalIyEQGLWM052ac8ec24f6f9d1c42e5d046f583ded_20251031161736A005.png","fileSize":110686,"attachmentId":142,"uploadTime":"2025-10-31T16:17:36.282+08:00"}}
                    const uploadData = JSON.parse(uploadRes.data)
                    
                    if (uploadData.code === 200 && uploadData.data?.avatarUrl) {
                        setUserInfo(prev => ({
                            ...prev,
                            avatarUrl: uploadData.data.avatarUrl
                        }))
                        setIsEditing(true)
                        
                        Taro.showToast({
                            title: '头像上传成功',
                            icon: 'success'
                        })
                    } else {
                        throw new Error(uploadData.msg || '上传失败')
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
            if (userInfo.nickName !== user?.nickName) {
                updateData.name = userInfo.nickName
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
            if (userInfo.personalSignature !== user?.personalSignature) {
                updateData.signature = userInfo.personalSignature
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
            const response = await basicRequest<UpdateUserInfoResponse>({
                url: routes.ll.updateUserInfo.path,
                isAuthRequired: true,
                options: {
                    method: routes.ll.updateUserInfo.method as any,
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
                textColor: '#000000',
                onBack: handleCancel
            }}
            className="h-screen bg-gray-50"
        >
            {/* 头像区域 */}
            <View className="flex flex-col items-center pt-8 pb-6 bg-white">
                <View
                    className="relative w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center shadow-sm"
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
                        <Text className="text-gray-400 text-2xl font-medium">
                            {userInfo.nickName.charAt(0)}
                        </Text>
                    )}
                    
                    {/* 编辑图标 */}
                    <View className="absolute right-0 bottom-0 w-7 h-7 rounded-full bg-gray-800 flex items-center justify-center border-2 border-solid border-white">
                        <Text className="text-white text-xs">✎</Text>
                    </View>
                </View>
                <Text className="text-gray-500 text-xs mt-3">点击更换头像</Text>
            </View>

            {/* 表单区域 */}
            <View className="px-4 mt-4">
                {/* 基本信息卡片 */}
                <View className="bg-white rounded-2xl overflow-hidden mb-4">
                    <View className="px-4 py-3 border-b border-solid border-gray-100">
                        <Text className="text-gray-900 text-base font-semibold">基本信息</Text>
                    </View>
                    
                    <View className="px-4 py-2">
                        {/* 姓名 */}
                        <Input
                            variant="underline"
                            label="姓名"
                            value={userInfo.nickName}
                            onInput={(e) => handleInputChange('nickName', e.detail.value)}
                            placeholder="请输入姓名"
                            maxlength={20}
                        />
                    </View>
                    
                    <View className="px-4 py-2">
                        {/* 手机号 */}
                        <Input
                            variant="underline"
                            label="手机号"
                            value={userInfo.phone}
                            onInput={(e) => handleInputChange('phone', e.detail.value)}
                            placeholder="请输入手机号"
                            type="number"
                            maxlength={11}
                        />
                    </View>
                </View>

                {/* 个人介绍卡片 */}
                <View className="bg-white rounded-2xl overflow-hidden">
                    <View className="px-4 py-3 border-b border-solid border-gray-100">
                        <Text className="text-gray-900 text-base font-semibold">个人介绍</Text>
                    </View>
                    
                    <View className="px-4 py-2">
                        {/* 个性签名 */}
                        <Input
                            variant="underline"
                            label="个性签名"
                            value={userInfo.personalSignature}
                            onInput={(e) => handleInputChange('personalSignature', e.detail.value)}
                            placeholder="写点什么介绍一下自己..."
                            maxlength={50}
                        />
                    </View>
                </View>
            </View>

            {/* 底部操作按钮 */}
            <View className="fixed bottom-0 left-0 right-0 bg-white border-t border-solid border-gray-100 px-4 py-4 shadow-lg">
                <Button
                    fullWidth
                    onClick={handleSave}
                    disabled={!isEditing}
                >
                    保存修改
                </Button>
            </View>

            {/* 底部占位空间 */}
            <View className="h-24"></View>
        </AppContainer>
    )
}