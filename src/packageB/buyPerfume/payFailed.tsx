import { View, Text, Image } from "@tarojs/components";
import { useEffect } from "react";
import Taro from "@tarojs/taro";
import { AppContainer } from "@/components/layout";
import { Button } from "@/components";

export default function PayFailedPage() {
    const status = Taro.getCurrentInstance()?.router?.params?.status;
    const orderNumber = Taro.getCurrentInstance()?.router?.params?.orderNumber;
    const errorMsg = Taro.getCurrentInstance()?.router?.params?.errorMsg || '支付失败';

    // 页面加载时保存订单信息，用于重新下单
    useEffect(() => {
        // 如果当前页面有订单信息，保存到本地存储
        const currentOrderInfo = Taro.getStorageSync('currentOrderInfo');
        if (currentOrderInfo) {
            // 保存失败订单信息，用于重新下单
            Taro.setStorageSync('failedOrderInfo', {
                ...currentOrderInfo,
                orderNumber: orderNumber,
                errorMsg: errorMsg,
                failedTime: new Date().toISOString()
            });
        }
    }, [orderNumber, errorMsg]);

    // 重新下单
    const handleRetryOrder = () => {
        // 获取失败订单信息
        const failedOrderInfo = Taro.getStorageSync('failedOrderInfo');
        
        if (failedOrderInfo) {
            // 恢复订单信息到当前订单
            Taro.setStorageSync('currentOrderInfo', {
                recipeId: failedOrderInfo.recipeId,
                perfumeName: failedOrderInfo.perfumeName,
                price: failedOrderInfo.price,
                imageUrl: failedOrderInfo.imageUrl,
                description: failedOrderInfo.description,
                quantity: failedOrderInfo.quantity,
                volume: failedOrderInfo.volume,
                sizeId: failedOrderInfo.sizeId,
                sizeType: failedOrderInfo.sizeType
            });
            
            // 清除失败订单信息
            Taro.removeStorageSync('failedOrderInfo');
            
            // 跳转到确认订单页面
            Taro.navigateTo({
                url: '/packageB/buyPerfume/confimeOrder'
            });
        } else {
            // 如果没有失败订单信息，返回首页
            Taro.showToast({
                title: '订单信息已丢失',
                icon: 'none'
            });
            Taro.switchTab({ 
                url: '/pages/index/index' 
            });
        }
    }

    // 返回首页
    const handleGoHome = () => {
        Taro.switchTab({ 
            url: '/pages/index/index' 
        });
    }

    // 查看订单
    const handleViewOrders = () => {
        Taro.switchTab({ 
            url: '/packageA/my-orders/index' 
        });
    }

    return (
        <AppContainer
            showNavigation={true}
            showTabBar={false}
            navigationConfig={{
                title: "支付失败",
                showBack: true
            }}
        >
            <View className="flex flex-col items-center justify-start py-8 px-6">
                
                {/* 支付失败图标和标题 */}
                <View className="flex flex-col items-center justify-center mb-8">
                    <View className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-4">
                        <Text className="text-4xl">❌</Text>
                    </View>
                    <Text className="text-2xl font-bold text-gray-900 mb-2">支付失败</Text>
                    <Text className="text-gray-500 text-center leading-relaxed">
                        {errorMsg}
                    </Text>
                </View>

                {/* 订单信息 */}
                {orderNumber && (
                    <View className="bg-gray-50 rounded-2xl p-4 w-full mb-6">
                        <View className="flex items-center justify-between mb-2">
                            <Text className="text-sm text-gray-600">订单号</Text>
                            <Text className="text-sm text-gray-900 font-medium">{orderNumber}</Text>
                        </View>
                        <Text className="text-xs text-gray-500">
                            请记录此订单号，如有疑问请联系客服
                        </Text>
                    </View>
                )}

                {/* 失败原因分析 */}
                <View className="bg-blue-50 rounded-2xl p-4 w-full mb-6">
                    <View className="flex items-center mb-3">
                        <Text className="text-lg font-semibold text-blue-700">💡 可能的原因</Text>
                    </View>
                    <View className="space-y-2">
                        <View className="flex items-start gap-2">
                            <Text className="text-blue-500 text-sm">•</Text>
                            <Text className="text-sm text-blue-700">网络连接不稳定</Text>
                        </View>
                        <View className="flex items-start gap-2">
                            <Text className="text-blue-500 text-sm">•</Text>
                            <Text className="text-sm text-blue-700">微信支付余额不足</Text>
                        </View>
                        <View className="flex items-start gap-2">
                            <Text className="text-blue-500 text-sm">•</Text>
                            <Text className="text-sm text-blue-700">支付超时</Text>
                        </View>
                        <View className="flex items-start gap-2">
                            <Text className="text-blue-500 text-sm">•</Text>
                            <Text className="text-sm text-blue-700">系统临时故障</Text>
                        </View>
                    </View>
                </View>

                {/* 解决方案 */}
                <View className="bg-green-50 rounded-2xl p-4 w-full mb-8">
                    <View className="flex items-center mb-3">
                        <Text className="text-lg font-semibold text-green-700">🔧 解决方案</Text>
                    </View>
                    <View className="space-y-2">
                        <View className="flex items-start gap-2">
                            <Text className="text-green-500 text-sm">•</Text>
                            <Text className="text-sm text-green-700">检查网络连接</Text>
                        </View>
                        <View className="flex items-start gap-2">
                            <Text className="text-green-500 text-sm">•</Text>
                            <Text className="text-sm text-green-700">确认微信支付余额充足</Text>
                        </View>
                        <View className="flex items-start gap-2">
                            <Text className="text-green-500 text-sm">•</Text>
                            <Text className="text-sm text-green-700">重新尝试支付</Text>
                        </View>
                        <View className="flex items-start gap-2">
                            <Text className="text-green-500 text-sm">•</Text>
                            <Text className="text-sm text-green-700">联系客服获取帮助</Text>
                        </View>
                    </View>
                </View>

                {/* 操作按钮 */}
                <View className="flex flex-col w-full space-y-3">
                    <Button
                        variant="primary"
                        className="w-full py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
                        onClick={handleRetryOrder}
                    >
                        重新下单
                    </Button>
                    
                    <Button
                        variant="secondary"
                        className="w-full py-3"
                        onClick={handleViewOrders}
                    >
                        查看订单
                    </Button>
                    
                    <Button
                        variant="outline"
                        className="w-full py-3 border-gray-300 text-gray-600"
                        onClick={handleGoHome}
                    >
                        返回首页
                    </Button>
                </View>

                {/* 客服信息 */}
                <View className="mt-8 text-center">
                    <Text className="text-xs text-gray-400">
                        如需帮助，请联系客服
                    </Text>
                    <Text className="text-xs text-blue-500 block mt-1">
                        客服热线：400-xxx-xxxx
                    </Text>
                </View>
            </View>
        </AppContainer>
    )
}
