import { View, Text, ScrollView } from "@tarojs/components";
import AppContainer from "@/components/layout/AppContainer";
import { CONTACT_INFO, CUSTOMER_SERVICE_PHONE } from "@/data/config";

export default function ServiceTerms() {
    return <AppContainer
        showNavigation={true}
        navigationConfig={{
            showBack: true,
            title: '服务条款',
            backgroundColor: '#ffffff',
            textColor: '#000000',
        }}
    >
        <ScrollView className="flex-1 bg-white" scrollY>
            <View className="p-4">
                {/* 更新时间 */}
                <View className="mb-6 text-center">
                    <Text className="text-xs text-gray-500 block">最后更新：2025年1月20日</Text>
                </View>

                {/* 欢迎词 */}
                <View className="mb-6">
                    <Text className="text-sm text-gray-700 leading-relaxed block">
                        欢迎使用ODE香氛定制服务。在使用我们的服务前，请仔细阅读并理解以下服务条款。使用我们的服务即表示您同意接受这些条款的约束。
                    </Text>
                </View>

                {/* 1. 服务说明 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">1. 服务说明</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • DIODE提供基于AI技术的个性化香氛定制服务
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 通过分析您的偏好和需求，为您推荐专属香氛配方
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 提供香氛喷洒设备及相关技术服务
                        </Text>
                    </View>
                </View>

                {/* 2. 用户责任 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">2. 用户责任</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 提供真实准确的个人信息和偏好数据
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 合理使用服务，不得进行任何违法或损害他人利益的行为
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 妥善保管账户信息，对账户安全承担责任
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 如有过敏史或特殊体质，请提前告知
                        </Text>
                    </View>
                </View>

                {/* 3. 隐私保护 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">3. 隐私保护</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 我们严格保护您的个人信息和隐私数据
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 收集的信息仅用于提供更好的香氛定制服务
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 不会向第三方泄露您的个人信息
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 您有权查看、修改或删除个人信息
                        </Text>
                    </View>
                </View>

                {/* 4. 付费服务 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">4. 付费服务</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 部分高级功能和定制服务需要付费
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 价格以实际购买页面显示为准
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 付费后如无质量问题，不支持退款
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 支持多种安全的支付方式
                        </Text>
                    </View>
                </View>

                {/* 5. 服务限制 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">5. 服务限制</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 香氛效果因个人体质和环境因素可能有所差异
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 我们不对香氛的主观感受承担绝对责任
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 设备故障或维护期间服务可能暂时中断
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 服务范围限于指定地区和设备
                        </Text>
                    </View>
                </View>

                {/* 6. 知识产权 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">6. 知识产权</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 所有香氛配方和AI算法归DIODE所有
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 用户不得复制、传播或商业化使用我们的技术
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 应用程序和相关内容受知识产权法保护
                        </Text>
                    </View>
                </View>

                {/* 7. 服务变更 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">7. 服务变更</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 我们保留随时修改或终止服务的权利
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 重大变更将提前通知用户
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 条款更新后继续使用服务视为接受新条款
                        </Text>
                    </View>
                </View>

                {/* 8. 免责声明 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">8. 免责声明</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 对于因不可抗力造成的服务中断不承担责任
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 不对用户的间接损失或特殊损失承担责任
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 建议过敏体质用户谨慎使用香氛产品
                        </Text>
                    </View>
                </View>

                {/* 9. 联系我们 */}
                <View className="mb-8">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">9. 联系我们</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            如有任何问题或建议，请通过以下方式联系我们：
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 客服邮箱：{CONTACT_INFO.EMAIL}
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 客服电话：{CUSTOMER_SERVICE_PHONE}
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 工作时间：周一至周五 9:00-18:00
                        </Text>
                    </View>
                </View>

                {/* 底部提示 */}
                <View className="pt-4 border-t border-gray-200">
                    <Text className="text-xs text-gray-500 text-center leading-relaxed block">
                        本条款的解释权归DIODE所有。如有争议，以最新版本为准。
                    </Text>
                </View>
            </View>
        </ScrollView>
    </AppContainer>
}