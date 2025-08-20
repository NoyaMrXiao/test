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
            className="h-screen overflow-y-hidden"
        >
            <View className="flex flex-col items-center justify-start py-4">
                <View className="flex flex-col items-center justify-center px-6 py-4">
                    {/* 支付成功图标 */}
                    <View className="flex flex-col items-center mb-6">
                        <View className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-3">
                            <Text className="text-3xl text-green-600">✓</Text>
                        </View>
                        <Text className="text-xl font-bold text-gray-900 mb-1">支付成功</Text>
                        <Text className="text-gray-500 text-sm">您的订单已支付成功</Text>
                    </View>

                    {/* 订单信息卡片 */}
                    <View className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 w-full mb-4">
                        <View className="flex items-center justify-between mb-3">
                            <Text className="text-base font-semibold text-gray-900">订单信息</Text>
                            <Text className="text-sm text-gray-500">#{orderNumber || '未知订单号'}</Text>
                        </View>

                        <View className="space-y-2">
                            <View className="flex items-center justify-between">
                                <Text className="text-sm text-gray-600">支付状态</Text>
                                <View className="flex items-center">
                                    <View className="w-2 h-2 bg-green-500 rounded-full mr-2"></View>
                                    <Text className="text-sm text-green-600 font-medium">已支付</Text>
                                </View>
                            </View>

                            <View className="flex items-center justify-between">
                                <Text className="text-sm text-gray-600">支付时间</Text>
                                <Text className="text-sm text-gray-900">{new Date().toLocaleString('zh-CN')}</Text>
                            </View>

                            <View className="flex items-center justify-between">
                                <Text className="text-sm text-gray-600">支付方式</Text>
                                <Text className="text-sm text-gray-900">微信支付</Text>
                            </View>
                        </View>
                    </View>

                    {/* 温馨提示 */}
                    <View className="bg-blue-50 rounded-xl p-3 w-full mb-4">
                        <View className="flex items-start gap-2">
                            <Text className="text-blue-500 text-base">💡</Text>
                            <View className="flex-1">
                                <Text className="text-sm block font-medium text-blue-800 mb-1">温馨提示</Text>
                                <Text className="text-xs text-blue-700 leading-relaxed">
                                    您的订单已提交成功，我们会尽快为您安排发货。您可以在"我的订单"中查看订单状态和物流信息。
                                </Text>
                            </View>
                        </View>
                    </View>

                    {/* 客服联系 */}
                    <View className="bg-gray-50 rounded-xl p-3 w-full mb-4">
                        <View className="flex items-center justify-between">
                            <View className="flex items-center gap-2">
                                <Text className="text-gray-500 text-base">💬</Text>
                                <View>
                                    <Text className="text-sm block font-medium text-gray-800">联系客服</Text>
                                    <Text className="text-xs text-gray-600">如有疑问，请联系客服</Text>
                                </View>
                            </View>
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => {
                                    // 打开在线客服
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
                                className="px-3 py-1.5 bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100"
                            >
                                联系客服
                            </Button>
                        </View>
                    </View>

                    {/* 操作按钮 */}
                    <View className="flex flex-col w-full space-y-2">
                        <Button
                            variant="primary"
                            className="w-full mb-2 py-2.5 bg-green-600 hover:bg-green-700"
                            onClick={() => Taro.navigateTo({ url: '/packageA/my-orders/index' })}
                        >
                            查看订单
                        </Button>

                        <Button
                            variant="secondary"
                            className="w-full py-2.5"
                            onClick={() => Taro.switchTab({ url: '/pages/index/index' })}
                        >
                            返回首页
                        </Button>
                    </View>
                </View>
            </View>
        </AppContainer>
    )
}