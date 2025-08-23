import { View, Text } from "@tarojs/components";
import { useEffect } from "react";
import Taro, { useRouter } from "@tarojs/taro";
import { AppContainer } from "@/components/layout";
import { Button } from "@/components";
import { request } from "@/actions/api";
import { routes } from "@/data/route";
import { RequestMethod } from "@/types";

// 订单信息接口
interface OrderInfo {
    recipeId: string
    type: string
    perfumeName: string
    price: number
    imageUrl: string
    description: string
    quantity: number
    volume: string
    sizeId: string
    sizeType: string
    blessing?: string
}

export default function PayFailedPage() {
    const router = useRouter()
    const orderNumber = router.params?.orderNumber;
    const errorMsg = router.params?.errorMsg || '支付失败';

    // 页面加载时的基本处理
    useEffect(() => {
        // 记录支付失败信息，用于日志或分析
        if (orderNumber) {
            console.log('支付失败:', { orderNumber, errorMsg });
        }
    }, [orderNumber, errorMsg]);

    // 重新支付
    const handleRetryOrder = async () => {
        if (!orderNumber) {
            Taro.showToast({
                title: '订单号不存在',
                icon: 'none'
            });
            return;
        }

        try {
            Taro.showLoading({ title: '获取订单信息中...' });
            
            // 调用接口获取订单基本信息
            const orderInfo = await request<any>({
                url: routes.launched.getOrderDetail.path.replace(':id', orderNumber),
                isAuthRequired: true,
                options: {
                    method: routes.launched.getOrderDetail.method as RequestMethod,
                }
            });

            if (orderInfo) {
                // 构建重新下单所需的订单信息
                const retryOrderInfo = {
                    recipeId: orderInfo.recipeId,
                    type: orderInfo.type || 'PURCHASE_PERFUME',
                    perfumeName: orderInfo.perfumeName,
                    price: orderInfo.price,
                    imageUrl: orderInfo.imageUrl,
                    description: orderInfo.description,
                    quantity: orderInfo.quantity || 1,
                    volume: orderInfo.volume,
                    sizeId: orderInfo.sizeId,
                    sizeType: orderInfo.sizeType,
                    blessing: orderInfo.blessing || ''
                };

                // 跳转到确认订单页面，通过URL参数传递订单信息
                const encodedOrderInfo = encodeURIComponent(JSON.stringify(retryOrderInfo));
                Taro.navigateTo({
                    url: `/packageB/buyPerfume/confimeOrder?orderInfo=${encodedOrderInfo}`
                });
            } else {
                throw new Error('获取订单信息失败');
            }
        } catch (error) {
            console.error('获取订单信息失败:', error);
            
            // 显示错误提示，提供联系客服选项
            Taro.showModal({
                title: '获取订单信息失败',
                content: '无法获取订单信息，建议联系客服处理或重新下单',
                confirmText: '联系客服',
                cancelText: '返回首页',
                success: (res) => {
                    if (res.confirm) {
                        // 打开客服聊天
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
                    } else {
                        Taro.switchTab({ 
                            url: '/pages/index/index' 
                        });
                    }
                }
            });
        } finally {
            Taro.hideLoading();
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
            className="h-screen bg-gray-50"
        >
            {/* 主要内容区域 */}
            <View className="flex flex-col px-4 py-6">
                {/* 失败状态区域 */}
                <View className="flex flex-col items-center justify-center mb-8">
                    {/* 失败图标 - 紧凑设计 */}
                    <View className="relative mb-6">
                        <View className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100">
                            <View className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center">
                                <Text className="text-xl text-red-600 font-light">✕</Text>
                            </View>
                        </View>
                        {/* 微妙的装饰圆环 */}
                        <View className="absolute inset-0 w-16 h-16 border border-red-100 rounded-full animate-pulse"></View>
                    </View>

                    {/* 标题文字 - 紧凑设计 */}
                    <View className="text-center mb-1">
                        <Text className="text-xl font-light text-gray-900 tracking-wide">支付失败</Text>
                    </View>
                </View>

                {/* 信息卡片区域 */}
                <View className="space-y-4 flex-1">
                
                    {/* 订单信息提示 */}
                    {orderNumber && (
                        <View className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                            <View className="flex items-center justify-between mb-3">
                                <Text className="text-base font-light text-gray-900 tracking-wide">订单信息</Text>
                                <Text className="text-xs text-gray-400 font-light tracking-wider">#{orderNumber}</Text>
                            </View>
                            <Text className="text-xs text-gray-600 font-light leading-relaxed">
                                您可以点击下方"重新支付"按钮，我们将为您重新获取订单信息并完成支付。
                            </Text>
                        </View>
                    )}

                    {/* 快速解决方案 - 紧凑提示设计 */}
                    <View className="bg-red-50 rounded-xl p-4 border border-red-100">
                        <View className="flex items-start">
                            <View className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center mr-2 mt-0.5">
                                <Text className="text-xs text-red-600">💡</Text>
                            </View>
                            <View className="flex-1">
                                <Text className="text-xs font-light text-red-900 mb-1 block">快速解决</Text>
                                <Text className="text-xs text-red-700 font-light leading-relaxed tracking-wide">
                                    网络问题或余额不足是常见原因，建议检查网络连接和微信支付余额后重新尝试。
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
                        className="w-full mb-2 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-light tracking-wide shadow-sm"
                        onClick={handleRetryOrder}
                    >
                        重新支付
                    </Button>

                    <Button
                        variant="secondary"
                        className="w-full py-3 bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 rounded-xl text-sm font-light tracking-wide"
                        onClick={handleViewOrders}
                    >
                        查看订单
                    </Button>

                    <Button
                        variant="outline"
                        className="w-full py-3 border-gray-300 text-gray-600 hover:bg-gray-50 rounded-xl text-sm font-light tracking-wide"
                        onClick={handleGoHome}
                    >
                        返回首页
                    </Button>
                </View>
            </View>
        </AppContainer>
    )
}
