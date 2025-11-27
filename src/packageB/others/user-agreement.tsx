import { View, Text, ScrollView } from "@tarojs/components";
import AppContainer from "@/components/layout/AppContainer";
import { CONTACT_INFO, CUSTOMER_SERVICE_PHONE } from "@/data/config";

export default function UserAgreement() {
    return <AppContainer
        showNavigation={true}
        navigationConfig={{
            showBack: true,
            title: '用户协议',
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
                        欢迎使用ODE香氛定制服务。本用户协议是您与ODE之间就使用我们的香氛定制服务所达成的协议。请您仔细阅读并理解本协议的全部内容。
                    </Text>
                </View>

                {/* 1. 协议范围 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">1. 协议范围</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 本协议适用于ODE香氛定制小程序的所有用户
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 包括但不限于香氛定制、设备使用、在线服务等
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 使用我们的服务即表示您同意接受本协议的约束
                        </Text>
                    </View>
                </View>

                {/* 2. 账户注册 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">2. 账户注册</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 您需要注册账户才能使用我们的服务
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 注册时请提供真实、准确的个人信息
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 您有责任保护账户安全，不得将账户信息泄露给他人
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 如发现账户异常，请立即联系我们
                        </Text>
                    </View>
                </View>

                {/* 3. 服务内容 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">3. 服务内容</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • AI智能香氛定制：根据您的偏好推荐个性化香氛配方
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 香氛喷洒服务：提供专业的香氛喷洒体验
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 配方管理：保存和管理您的专属香氛配方
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 社区分享：与其他用户分享香氛体验
                        </Text>
                    </View>
                </View>

                {/* 4. 用户行为规范 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">4. 用户行为规范</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 遵守国家法律法规，不得从事违法活动
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 尊重他人，不得发布侮辱、诽谤或骚扰性内容
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 不得恶意破坏服务系统或干扰其他用户使用
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 不得利用我们的服务进行商业推广或营销活动
                        </Text>
                    </View>
                </View>

                {/* 5. 知识产权 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">5. 知识产权</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • ODE拥有小程序及其内容的全部知识产权
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 香氛配方和AI算法受知识产权法保护
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 用户不得复制、传播或商业化使用我们的技术
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 用户上传的内容仍归用户所有，但授权我们使用
                        </Text>
                    </View>
                </View>

                {/* 6. 费用和支付 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">6. 费用和支付</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 基础服务免费提供，高级功能需要付费
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 价格以实际购买页面显示为准，可能随时调整
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 支持微信支付等多种安全支付方式
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 付费后如无质量问题，不支持退款
                        </Text>
                    </View>
                </View>

                {/* 7. 服务变更和终止 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">7. 服务变更和终止</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 我们保留随时修改或终止服务的权利
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 重大变更将提前30天通知用户
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 用户可随时注销账户，停止使用服务
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 账户注销后，相关数据将被删除
                        </Text>
                    </View>
                </View>

                {/* 8. 免责声明 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">8. 免责声明</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 香氛效果因个人体质和环境因素可能有所差异
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 我们不对香氛的主观感受承担绝对责任
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 对于因不可抗力造成的服务中断不承担责任
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 建议过敏体质用户谨慎使用香氛产品
                        </Text>
                    </View>
                </View>

                {/* 9. 争议解决 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">9. 争议解决</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 本协议适用中华人民共和国法律
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 争议优先通过友好协商解决
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 协商不成的，可向有管辖权的人民法院起诉
                        </Text>
                    </View>
                </View>

                {/* 10. 联系我们 */}
                <View className="mb-8">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">10. 联系我们</Text>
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
                        本协议的解释权归ODE所有。如有争议，以最新版本为准。
                    </Text>
                </View>
            </View>
        </ScrollView>
    </AppContainer>
}