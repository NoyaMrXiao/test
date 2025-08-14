import { Text, View, Image } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { Button } from "@/components";
import { AppContainer } from "@/components/layout";

export default function PaySuccess({ status }: { status: number }) {
    const wechat = 'https://odefonts.oss-cn-shanghai.aliyuncs.com/wechat.jpg'
    
    // 长按识别二维码
    const handleLongPress = () => {
        Taro.previewImage({
            urls: [wechat],
            current: wechat,
            success: () => {
                Taro.showToast({
                    title: '长按图片识别二维码',
                    icon: 'none',
                    duration: 2000
                })
            }
        })
    }
    return (
        <AppContainer
            showNavigation={true}
            showTabBar={false}
            navigationConfig={{
                title: "购买香水",
                showBack: true
            }}
        >
            <View className="flex flex-col items-center justify-start  py-8">
                {status === 1 && (
                    <View className="flex flex-col items-center justify-center px-8 py-6">
                        {/* 成功图标 */}
                        {/* <Image src={ok} className="w-16 h-16 mb-4" mode="scaleToFill" /> */}

                        {/* 支付成功标题 */}
                        <Text className="text-2xl font-bold text-black/80 mb-2">支付成功</Text>
                        <Text className="text-sm text-black/60 mb-6">您的香水订单已成功支付</Text>

                        {/* 温馨提示 */}
                        <View className="bg-blue-50 rounded-lg p-4 w-full mb-6">
                            <Text className="text-sm text-blue-600 font-medium mb-2">温馨提示</Text>
                            <Text className="text-xs text-blue-500 leading-relaxed">
                                • 您的专属香水正在精心调配中{'\n'}
                                • 我们将通过短信通知您发货进度{'\n'}
                                • 如有疑问，请联系客服{'\n'}
                                • 您可以添加微信联系客服，了解香水调配进度：
                            </Text>
                            <View className="flex justify-center items-center w-full mt-4">
                                <Image 
                                    src={wechat} 
                                    className="w-32 h-40" 
                                    mode="scaleToFill" 
                                    onLongPress={handleLongPress}
                                />
                            </View>
                            <Text className="text-xs text-blue-400 text-center mt-2">长按识别二维码</Text>
                        </View>

                        {/* 操作按钮 */}
                        <View className="flex flex-col w-full space-y-3">
                            <Button
                                variant="secondary"
                                className="w-full py-3"
                                onClick={() => Taro.switchTab({ url: '/pages/index/index' })}
                            >
                                返回首页
                            </Button>
                        </View>
                    </View>
                )}
                {status === 2 && (
                    <View className="flex flex-col items-center justify-center px-8 py-6">
                        {/* 失败图标 */}
                        <View className="w-16 h-16 mb-4 bg-red-100 rounded-full flex items-center justify-center">
                            <Text className="text-red-500 text-2xl">✕</Text>
                        </View>

                        {/* 支付失败标题 */}
                        <Text className="text-2xl font-bold text-black/80 mb-2">支付失败</Text>
                        <Text className="text-sm text-black/60 mb-6">很抱歉，您的支付未能成功完成</Text>

                        {/* 失败原因提示 */}
                        <View className="bg-red-50 rounded-lg p-4 w-full mb-6">
                            <Text className="text-sm text-red-600 font-medium mb-2">可能的原因</Text>
                            <Text className="text-xs text-red-500 leading-relaxed">
                                • 银行卡余额不足{'\n'}
                                • 网络连接异常{'\n'}
                                • 支付密码错误{'\n'}
                                • 银行系统维护中
                            </Text>
                        </View>

                        {/* 操作建议 */}
                        <View className="bg-yellow-50 rounded-lg p-4 w-full mb-6">
                            <Text className="text-sm text-yellow-600 font-medium mb-2">建议您</Text>
                            <Text className="text-xs text-yellow-600 leading-relaxed">
                                • 检查银行卡余额是否充足{'\n'}
                                • 确认网络连接正常{'\n'}
                                • 稍后重试支付
                            </Text>
                        </View>

                        {/* 操作按钮 */}
                        <View className="flex flex-col w-full space-y-3">
                            <Button
                                variant="primary"
                                className="w-full py-3"
                                onClick={() => Taro.navigateBack()}
                            >
                                重新支付
                            </Button>
                            <Button
                                variant="secondary"
                                className="w-full py-3"
                                onClick={() => Taro.switchTab({ url: '/pages/index/index' })}
                            >
                                返回首页
                            </Button>
                        </View>
                    </View>
                )}
            </View>
        </AppContainer>
    )
}