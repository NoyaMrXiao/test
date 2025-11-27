import { useMemo, useState } from "react";
import { View, Text, Image, Input as TaroInput, Picker } from "@tarojs/components";
import Taro, { showToast, navigateBack } from "@tarojs/taro";
import { Button } from "../../components";
import { AppContainer } from "../../components/layout";
import { routes, BASE_URL_PROD } from "../../data/route";
import { basicRequest } from "@/actions/api_ll";
import { UpdateUserInfoRequest, UpdateUserInfoResponse } from "@/types/index_ll";

import { Input } from "@/components/ui";

interface UserEditInfo {
    nickName: string
    avatarUrl?: string
    phone?: string
    personalSignature?: string
}

interface FormRowConfig {
    label: string
    placeholder: string
    field?: keyof UserEditInfo
    inputType?: "text" | "number"
    maxLength?: number
    readOnly?: boolean
    value?: string
    isPicker?: boolean
    options?: string[]
}

const genderOptions = ["男", "女"]

// 性别字符串转数字：1=男，2=女，0=保密/未设置
function genderStringToNumber(genderStr: string | number | undefined): number | undefined {
    if (typeof genderStr === 'number') {
        return genderStr
    }
    if (typeof genderStr === 'string') {
        if (genderStr === "男") return 1
        if (genderStr === "女") return 2
        if (genderStr === "保密" || genderStr === "") return 0
    }
    return undefined
}

// 性别数字转字符串：1=男，2=女，0或其他=空字符串
function genderNumberToString(genderNum: number | string | undefined): string {
    if (typeof genderNum === 'number') {
        if (genderNum === 1) return "男"
        if (genderNum === 2) return "女"
        return ""
    }
    if (typeof genderNum === 'string') {
        if (genderNum === "1") return "男"
        if (genderNum === "2") return "女"
        if (genderNum === "男" || genderNum === "女") return genderNum
        return ""
    }
    return ""
}

export default function Edit() {
    const user = Taro.getStorageSync('userInfo')

    const [userInfo, setUserInfo] = useState<UserEditInfo>({
        nickName: user?.nickName || "",
        avatarUrl: user?.avatar || user?.avatarUrl || "",
        phone: user?.phone || "",
        // 优先使用 personalSignature，兼容 signature 字段
        personalSignature: user?.personalSignature || user?.signature || "",
    })

    const [isEditing, setIsEditing] = useState(false)
    // 从用户信息中获取性别，优先使用 genderLabel，如果没有则使用 gender 数字转换
    const originalGenderValue = user?.genderLabel || genderNumberToString(user?.gender) || ""
    const sanitizedGender = originalGenderValue === "保密" ? "" : originalGenderValue
    const [gender, setGender] = useState(sanitizedGender)

    const formRows: FormRowConfig[] = useMemo(() => ([
        {
            label: "用户名",
            field: "nickName" as const,
            placeholder: "请输入用户名",
            inputType: "text",
            maxLength: 20,
        },
        {
            label: "性别",
            placeholder: "请选择",
            isPicker: true,
            value: gender,
            options: genderOptions,
        },
        {
            label: "手机号",
            field: "phone" as const,
            placeholder: "请输入手机号",
            inputType: "number",
            maxLength: 11,
        },
        {
            label: "个性签名",
            field: "personalSignature" as const,
            placeholder: "还未设置个性签名",
            inputType: "text",
            maxLength: 50,
        },
    ]), [gender])

    const handleInputChange = (field: keyof UserEditInfo, value: string) => {
        setUserInfo(prev => ({
            ...prev,
            [field]: value
        }))
        setIsEditing(true)
    }

    const handleGenderChange = (value: string) => {
        setGender(value)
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
            // 比较个性签名，兼容 personalSignature 和 signature 字段
            const originalSignature = user?.personalSignature || user?.signature || ""
            if (userInfo.personalSignature !== originalSignature) {
                updateData.personalSignature = userInfo.personalSignature
            }
            // 性别需要转换为数字：1=男，2=女
            if (gender && gender !== sanitizedGender) {
                const genderNum = genderStringToNumber(gender)
                if (genderNum !== undefined) {
                    updateData.gender = genderNum
                }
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
                const updatedGenderNum = updateData.gender !== undefined ? updateData.gender : user?.gender
                const updatedGenderLabel = updatedGenderNum !== undefined ? genderNumberToString(updatedGenderNum) : user?.genderLabel
                
                const updatedUserInfo = {
                    ...user,
                    ...updateData,
                    // 确保字段名称一致
                    avatar: updateData.avatar || user?.avatar,
                    // 保存个性签名，同时兼容两个字段名
                    personalSignature: updateData.personalSignature || user?.personalSignature || user?.signature,
                    signature: updateData.personalSignature || user?.personalSignature || user?.signature,
                    gender: updatedGenderNum,
                    genderLabel: updatedGenderLabel,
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
                title: "编辑资料",
                showBack: true,
                textColor: "#000000",
                onBack: handleCancel,
            }}
            className="min-h-screen bg-bg-primary px-0"
        >
            <View className="pb-32">
                {/* 头像区域 */}
                <View className="flex flex-col items-center pt-12 pb-10 ">
                    <View
                        className="relative w-32 h-32 rounded-full bg-gray-100 flex items-center justify-center shadow-md overflow-hidden"
                        onClick={handleAvatarClick}
                    >
                        {userInfo.avatarUrl && userInfo.avatarUrl.trim() ? (
                            <Image
                                src={userInfo.avatarUrl}
                                className="w-full h-full rounded-full"
                                mode="aspectFill"
                            />
                        ) : (
                            <Text className="text-gray-400 text-3xl font-medium">
                                {userInfo.nickName.charAt(0) || "U"}
                            </Text>
                        )}

                        <View className="absolute right-2 bottom-2 w-8 h-8 rounded-full bg-black flex items-center justify-center border-2 border-solid border-white">
                            <Text className="text-white text-sm">✎</Text>
                        </View>
                    </View>
                    <Text className="text-text-tertiary text-sm mt-4">点击更换头像</Text>
                </View>

                {/* 信息表单 */}
                <View className="mt-6 mx-8">
                    {formRows.map((row, index) => (
                        <View
                            key={row.label}
                            className={`py-4 mb-4 flex items-center ${index !== formRows.length - 1
                                    ? "border-b border-solid border-border-primary"
                                    : ""
                                }`}
                        >
                            <Text className="w-24 text-base text-text-primary">{row.label}</Text>
                            {row.isPicker ? (
                                <Picker
                                    mode="selector"
                                    range={row.options || []}
                                    onChange={(e) => {
                                        const idx = Number(e.detail.value)
                                        const next = row.options?.[idx]
                                        if (next) {
                                            handleGenderChange(next)
                                        }
                                    }}
                                >
                                    <View className="flex-1 flex items-center">
                                        <Text className="text-base text-text-primary text-left">
                                            {row.value || row.placeholder}
                                        </Text>
                                    </View>
                                </Picker>
                            ) : row.readOnly ? (
                                <Text className="flex-1 text-base text-text-secondary text-left">
                                    {row.value || row.placeholder}
                                </Text>
                            ) : (
                                <View className="flex-1">
                                    <TaroInput
                                        className="w-full text-base text-text-primary text-left font-sans"
                                        type={row.inputType ?? "text"}
                                        maxlength={row.maxLength}
                                        value={row.field ? userInfo[row.field] || "" : ""}
                                        placeholder={row.placeholder}
                                        placeholderClass="text-text-tertiary text-base font-sans"
                                        onInput={(e) =>
                                            row.field && handleInputChange(row.field, e.detail.value)
                                        }
                                    />
                                </View>
                            )}
                        </View>
                    ))}
                </View>
            </View>

            {/* 底部操作按钮 */}
            <View className="fixed bottom-0 left-0 right-0 px-6 py-5 ">
                <Button
                    fullWidth
                    size="lg"
                    onClick={handleSave}
                    disabled={!isEditing}
                    className="h-14 text-lg tracking-wider"
                >
                    保存
                </Button>
            </View>
        </AppContainer>
    )
}