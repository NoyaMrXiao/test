import { View, Text, Image } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { AppContainer } from "@/components/layout";
import { Button } from "@/components";

const wechat = 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/weChatOde.jpg'

export default function PaySuccessPage() {
    const status = Taro.getCurrentInstance()?.router?.params?.status;
    const statusNumber = parseInt(status || '0');
    if (!statusNumber) {
        Taro.navigateBack();
        return null;
    }

    const handleLongPress = () => {
        Taro.previewImage({
            urls: [wechat],
            current: wechat,
            showmenu: true,
            success: () => {
                console.log('previewImage success');
            },
            fail: () => {
                console.log('previewImage fail');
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
                <View className="flex flex-col items-center justify-center px-8 py-6">
                    {/* VIP天使用户感谢信 */}
                    <View className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 w-full mb-6 border border-amber-200">
                        <View className="flex items-center justify-center mb-3">
                            <Text className="text-lg font-bold text-amber-600">🎉 VIP天使用户感谢信</Text>
                        </View>
                        <Text className="text-sm text-gray-700 leading-relaxed mb-3">
                            致亲爱的偶的留香机体验用户：
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed mb-3">
                            您已经是我司的VIP天使用户，感谢您的使用，并且选择购买我司香水！
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed mb-3">
                            由于我司还处于市场投放测试阶段，暂时没有办法为您提供香水送货服务。
                        </Text>
                        <View className="bg-amber-100 rounded-lg p-3 mb-3">
                            <Text className="text-sm text-amber-800 font-medium leading-relaxed">
                                💝 特别承诺：我们会在送货服务上线第一时间为您免费赠送今日定制的香水！
                            </Text>
                        </View>
                        <Text className="text-xs text-gray-600 text-center">
                            请加入我们的留香计划交流群或多多关注小程序获取最新动态
                        </Text>
                    </View>

                    {/* 温馨提示 */}
                    <View className="bg-blue-50 rounded-lg p-4 w-full mb-6">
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
            </View>
        </AppContainer>
    )
}