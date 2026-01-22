import { View } from '@tarojs/components'
import { useState } from 'react'
import { BottomSheet, CommonBottomSheet } from '@/components/ui/BottomSheet'
import { Card } from '@/components/ui/Card'
import { Typography } from '@/components/ui/Typography'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Switch } from '@/components/ui/Switch'
import { cn } from '@/business/actions/util'
import Taro from '@tarojs/taro'

export function BottomSheetShowcase() {
    const [authSheetVisible, setAuthSheetVisible] = useState(false)
    const [basicSheetVisible, setBasicSheetVisible] = useState(false)
    const [smallSheetVisible, setSmallSheetVisible] = useState(false)
    const [mediumSheetVisible, setMediumSheetVisible] = useState(false)
    const [fullSheetVisible, setFullSheetVisible] = useState(false)
    const [settingsSheetVisible, setSettingsSheetVisible] = useState(false)
    const [formSheetVisible, setFormSheetVisible] = useState(false)
    const [menuSheetVisible, setMenuSheetVisible] = useState(false)
    const [shareSheetVisible, setShareSheetVisible] = useState(false)

    // 设置状态
    const [settings, setSettings] = useState({
        notifications: true,
        darkMode: false,
        autoPlay: true
    })

    // 表单状态
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')

    const handleGetUserInfo = (userInfo: any) => {
        console.log('用户信息:', userInfo)
        Taro.showToast({ title: '授权成功', icon: 'success' })
        setAuthSheetVisible(false)
    }

    const handleFormSubmit = () => {
        if (!name || !email) {
            Taro.showToast({ title: '请填写完整信息', icon: 'none' })
            return
        }
        Taro.showToast({ title: '提交成功', icon: 'success' })
        setFormSheetVisible(false)
        setName('')
        setEmail('')
        setMessage('')
    }

    return (
        <View className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 pb-20">
            {/* Header */}
            <View className="mb-6">
                <Typography variant="h1" className="text-center mb-2">
                    BottomSheet 组件
                </Typography>
                <Typography variant="body2" color="secondary" className="text-center">
                    从底部弹出的抽屉式弹窗
                </Typography>
            </View>

            {/* 授权弹窗 */}
            <Typography variant="h3" className="mb-4">
                授权弹窗
            </Typography>

            <Typography variant="caption" color="secondary" className="mb-3 block">
                用于获取用户信息授权
            </Typography>

            <Button
                variant="primary"
                fullWidth
                onClick={() => setAuthSheetVisible(true)}
            >
                打开授权弹窗
            </Button>

            <BottomSheet
                visible={authSheetVisible}
                title="用户信息授权"
                onClose={() => setAuthSheetVisible(false)}
                onGetUserInfo={handleGetUserInfo}
                onCancel={() => {
                    Taro.showToast({ title: '取消授权', icon: 'none' })
                    setAuthSheetVisible(false)
                }}
            />


            {/* 全屏弹窗 */}
            <CommonBottomSheet
                visible={fullSheetVisible}
                title="全屏弹窗"
                height="100%"
                onClose={() => setFullSheetVisible(false)}
            >
                <View className="h-full flex flex-col">
                    <Typography variant="body1" className="mb-4">
                        这是一个全屏高度的弹窗
                    </Typography>
                    <Typography variant="body2" color="secondary" className="mb-4">
                        适合展示大量内容或复杂交互
                    </Typography>
                    <View className="flex-1 bg-gray-50 rounded-lg p-4 mb-4">
                        <Typography variant="caption" color="secondary">
                            内容区域...
                        </Typography>
                    </View>
                    <Button
                        variant="primary"
                        fullWidth
                        onClick={() => setFullSheetVisible(false)}
                    >
                        关闭
                    </Button>
                </View>
            </CommonBottomSheet>


            {/* 实际应用 - 表单 */}
            <Typography variant="h3" className="mb-4">
                实际应用 - 表单提交
            </Typography>

            <Button
                variant="success"
                fullWidth
                onClick={() => setFormSheetVisible(true)}
            >
                打开表单
            </Button>

            <CommonBottomSheet
                visible={formSheetVisible}
                title="联系我们"
                height="80%"
                onClose={() => setFormSheetVisible(false)}
            >
                <View className="space-y-4">
                    <Input
                        label="姓名"
                        placeholder="请输入您的姓名"
                        value={name}
                        onInput={(e) => setName(e.detail.value)}
                    />

                    <Input
                        label="邮箱"
                        placeholder="请输入您的邮箱"
                        value={email}
                        onInput={(e) => setEmail(e.detail.value)}
                    />

                    <Input
                        label="留言"
                        placeholder="请输入留言内容"
                        value={message}
                        onInput={(e) => setMessage(e.detail.value)}
                    />

                    <View className="pt-4">
                        <Button
                            variant="primary"
                            fullWidth
                            onClick={handleFormSubmit}
                        >
                            提交
                        </Button>
                    </View>
                </View>
            </CommonBottomSheet>

            {/* 实际应用 - 菜单 */}
            <Typography variant="h3" className="mb-4">
                实际应用 - 操作菜单
            </Typography>

            <Button
                variant="outline"
                fullWidth
                onClick={() => setMenuSheetVisible(true)}
            >
                打开菜单
            </Button>

            <CommonBottomSheet
                visible={menuSheetVisible}
                title="选择操作"
                height="50%"
                onClose={() => setMenuSheetVisible(false)}
            >
                <View className="space-y-2">
                    {[
                        { icon: '📷', label: '拍照', color: 'text-blue-500' },
                        { icon: '🖼️', label: '从相册选择', color: 'text-green-500' },
                        { icon: '📁', label: '从文件选择', color: 'text-orange-500' },
                        { icon: '🔗', label: '从链接导入', color: 'text-purple-500' }
                    ].map((item, index) => (
                        <View
                            key={index}
                            className="p-4 bg-white border-solid border border-gray-200 rounded-lg active:bg-gray-50 transition-colors"
                            onClick={() => {
                                Taro.showToast({ title: item.label, icon: 'none' })
                                setMenuSheetVisible(false)
                            }}
                        >
                            <View className="flex items-center gap-3">
                                <View className="text-2xl">{item.icon}</View>
                                <Typography variant="body1" className={item.color}>
                                    {item.label}
                                </Typography>
                            </View>
                        </View>
                    ))}
                </View>
            </CommonBottomSheet>

            {/* 实际应用 - 分享 */}
            <Typography variant="h3" className="mb-4">
                实际应用 - 分享面板
            </Typography>

            <Button
                variant="primary"
                fullWidth
                onClick={() => setShareSheetVisible(true)}
            >
                分享
            </Button>

            <CommonBottomSheet
                visible={shareSheetVisible}
                title="分享到"
                height="50%"
                onClose={() => setShareSheetVisible(false)}
            >
                <View className="space-y-6">
                    <View className="grid grid-cols-4 gap-4">
                        {[
                            { icon: '💬', label: '微信', color: 'bg-green-500' },
                            { icon: '👥', label: '朋友圈', color: 'bg-blue-500' },
                            { icon: '📱', label: 'QQ', color: 'bg-cyan-500' },
                            { icon: '📧', label: '邮件', color: 'bg-red-500' },
                            { icon: '🔗', label: '复制链接', color: 'bg-gray-500' },
                            { icon: '💾', label: '保存图片', color: 'bg-purple-500' },
                            { icon: '📤', label: '更多', color: 'bg-orange-500' }
                        ].map((item, index) => (
                            <View
                                key={index}
                                className="flex flex-col items-center gap-2"
                                onClick={() => {
                                    Taro.showToast({ title: `分享到${item.label}`, icon: 'none' })
                                    setShareSheetVisible(false)
                                }}
                            >
                                <View className={cn(
                                    "w-14 h-14 rounded-full flex items-center justify-center text-2xl active:scale-95 transition-transform",
                                    item.color
                                )}>
                                    {item.icon}
                                </View>
                                <Typography variant="caption" className="text-center">
                                    {item.label}
                                </Typography>
                            </View>
                        ))}
                    </View>

                    <Button
                        variant="outline"
                        fullWidth
                        onClick={() => setShareSheetVisible(false)}
                    >
                        取消
                    </Button>
                </View>
            </CommonBottomSheet>

            {/* API 说明 */}
            <Typography variant="h3" className="mb-4">
                组件 API
            </Typography>

            <View className="space-y-4">
                <View>
                    <Typography variant="caption" className="font-semibold block mb-2">
                        BottomSheet Props
                    </Typography>
                    <Typography variant="caption" color="secondary" className="block">
                        • visible: boolean - 是否显示
                    </Typography>
                    <Typography variant="caption" color="secondary" className="block">
                        • title?: string - 标题
                    </Typography>
                    <Typography variant="caption" color="secondary" className="block">
                        • onClose?: () =&gt; void - 关闭回调
                    </Typography>
                    <Typography variant="caption" color="secondary" className="block">
                        • onGetUserInfo?: (userInfo: any) =&gt; void - 授权回调
                    </Typography>
                    <Typography variant="caption" color="secondary" className="block">
                        • onCancel?: () =&gt; void - 取消回调
                    </Typography>
                    <Typography variant="caption" color="secondary" className="block">
                        • maskClosable?: boolean - 点击遮罩关闭
                    </Typography>
                </View>

                <View>
                    <Typography variant="caption" className="font-semibold block mb-2">
                        CommonBottomSheet Props
                    </Typography>
                    <Typography variant="caption" color="secondary" className="block">
                        • visible: boolean - 是否显示
                    </Typography>
                    <Typography variant="caption" color="secondary" className="block">
                        • title?: string - 标题
                    </Typography>
                    <Typography variant="caption" color="secondary" className="block">
                        • height?: string - 高度 (默认 90%)
                    </Typography>
                    <Typography variant="caption" color="secondary" className="block">
                        • onClose?: () =&gt; void - 关闭回调
                    </Typography>
                    <Typography variant="caption" color="secondary" className="block">
                        • maskClosable?: boolean - 点击遮罩关闭
                    </Typography>
                    <Typography variant="caption" color="secondary" className="block">
                        • children?: ReactNode - 自定义内容
                    </Typography>
                </View>
            </View>

            {/* 设计特点 */}
            <Typography variant="h3" className="mb-4">
                ✨ 设计特点
            </Typography>

            <View className="space-y-2">
                <Typography variant="body2">
                    • 📱 移动优化 - 从底部滑出的原生体验
                </Typography>
                <Typography variant="body2">
                    • 🎨 毛玻璃效果 - 优雅的背景模糊
                </Typography>
                <Typography variant="body2">
                    • 📏 高度可调 - 支持自定义高度
                </Typography>
                <Typography variant="body2">
                    • 🔒 防止穿透 - 内置滑动穿透处理
                </Typography>
                <Typography variant="body2">
                    • 🎭 动画流畅 - 滑入滑出动画自然
                </Typography>
                <Typography variant="body2">
                    • 🎯 灵活使用 - 支持授权、表单、菜单等场景
                </Typography>
                <Typography variant="body2">
                    • ✨ 双组件 - BottomSheet（授权）+ CommonBottomSheet（通用）
                </Typography>
            </View>
        </View>
    )
}

