import { View, Text } from "@tarojs/components";
import Taro, { useRouter } from "@tarojs/taro";
import { AppContainer } from "@/components/layout";
import { Button } from "@/components";

export default function PaySuccessPage() {
    const router = useRouter()
    const status = router.params?.status;
    const orderNumber = router.params?.orderNumber;
    const statusNumber = parseInt(status || '0');

    if (!statusNumber) {
        Taro.navigateBack();
        return null;
    }

    return (
        <AppContainer
            showNavigation={true}
            showTabBar={false}
            navigationConfig={{
                title: "支付成功",
                showHome: true
            }}
            className="h-screen bg-gray-50"
        >
            {/* 主要内容区域 */}
            <View className="flex flex-col px-4 py-6">
                {/* 成功状态区域 */}
                <View className="flex flex-col items-center justify-center mb-8">
                    {/* 成功图标 - 紧凑设计 */}
                    <View className="relative mb-6">
                        <View className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100">
                            <View className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
                                <Text className="text-xl text-green-600 font-light">✓</Text>
                            </View>
                        </View>
                        {/* 微妙的装饰圆环 */}
                        <View className="absolute inset-0 w-16 h-16 border border-green-100 rounded-full animate-pulse"></View>
                    </View>

                    {/* 标题文字 - 紧凑设计 */}
                    <View className="text-center mb-1">
                        <Text className="text-xl font-light text-gray-900 tracking-wide">支付成功</Text>
                    </View>
                    <Text className="text-xs text-gray-500 font-light tracking-wide">您的订单已确认</Text>
                </View>

                {/* 信息卡片区域 */}
                <View className="space-y-4 flex-1">
                    {/* 订单信息卡片 - 紧凑卡片设计 */}
                    <View className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                        <View className="flex items-center justify-between mb-3">
                            <Text className="text-base font-light text-gray-900 tracking-wide">订单信息</Text>
                            <Text className="text-xs text-gray-400 font-light tracking-wider">#{orderNumber || '未知订单号'}</Text>
                        </View>

                        <View className="space-y-3">
                            <View className="flex items-center justify-between py-1.5 border-b border-gray-50">
                                <Text className="text-xs text-gray-600 font-light">支付状态</Text>
                                <View className="flex items-center">
                                    <View className="w-1 h-1 bg-green-400 rounded-full mr-2"></View>
                                    <Text className="text-xs text-green-600 font-light">已支付</Text>
                                </View>
                            </View>

                            <View className="flex items-center justify-between py-1.5 border-b border-gray-50">
                                <Text className="text-xs text-gray-600 font-light">支付时间</Text>
                                <Text className="text-xs text-gray-900 font-light">{new Date().toLocaleString('zh-CN')}</Text>
                            </View>

                            <View className="flex items-center justify-between py-1.5">
                                <Text className="text-xs text-gray-600 font-light">支付方式</Text>
                                <Text className="text-xs text-gray-900 font-light">微信支付</Text>
                            </View>
                        </View>
                    </View>

                    {/* 温馨提示 - 紧凑提示设计 */}
                    <View className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                        <View className="flex items-start">
                            <View className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center mr-2 mt-0.5">
                                <Text className="text-xs text-blue-600">💡</Text>
                            </View>
                            <View className="flex-1">
                                <Text className="text-xs font-light text-blue-900 mb-1 block">温馨提示</Text>
                                <Text className="text-xs text-blue-700 font-light leading-relaxed tracking-wide">
                                    您的订单已提交成功，我们会尽快为您安排发货。您可以在"我的订单"中查看订单状态和物流信息。
                                </Text>
                            </View>
                        </View>
                    </View>

                    {/* 客服联系 - 紧凑设计 */}
                    <View className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                        <View className="flex items-center justify-between">
                            <View className="flex items-center flex-1">
                                <View className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center mr-2">
                                    <Text className="text-xs text-gray-600">💬</Text>
                                </View>
                                <View>
                                    <Text className="text-xs font-light text-gray-900 block">联系客服</Text>
                                    <Text className="text-xs text-gray-500 font-light">如有疑问，请联系客服</Text>
                                </View>
                            </View>
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => {
                                    Taro.openCustomerServiceChat({
                                        extInfo: { url: 'https://work.weixin.qq.com/kfid/kfc1b12e7fb6ffd5ee8' },
                                        corpId: 'ww2e4638e826d39495',
                                        success: function (res) {
                                            console.log('客服聊天打开成功:', res)
                                        },
                                        fail: function (err) {
                                            console.error('客服聊天打开失败:', err)
                                            Taro.showToast({
                                                title: '客服暂时不可用',
                                                icon: 'none'
                                            })
                                        }
                                    })
                                }}
                                className="px-3 py-1.5 bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100 rounded-lg text-xs font-light flex-shrink-0"
                            >
                                联系客服
                            </Button>
                        </View>
                    </View>
                </View>

                {/* 操作按钮区域 - 紧凑按钮设计 */}
                <View className="mt-6 space-y-2">
                    <Button
                        variant="primary"
                        className="w-full mb-2 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-sm font-light tracking-wide shadow-sm"
                        onClick={() => Taro.navigateTo({ url: `/packageA/my-orders/order-detail?id=${router.params.id}&type=purchase` })}
                    >
                        查看订单
                    </Button>

                    <Button
                        variant="secondary"
                        className="w-full py-3 bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 rounded-xl text-sm font-light tracking-wide"
                        onClick={() => Taro.switchTab({ url: '/pages/index/index' })}
                    >
                        返回首页
                    </Button>
                </View>
            </View>
        </AppContainer>
    )
}