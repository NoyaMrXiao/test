import { View, Text, ScrollView } from "@tarojs/components";
import AppContainer from "@/components/layout/AppContainer";
import { CONTACT_INFO } from "@/data/config";

export default function PrivacyPolicy() {
    return <AppContainer
        showNavigation={true}
        navigationConfig={{
            showBack: true,
            title: '隐私政策',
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
                        ODE非常重视您的隐私保护。本隐私政策详细说明了我们如何收集、使用、存储和保护您的个人信息。请您仔细阅读并理解本政策的全部内容。
                    </Text>
                </View>

                {/* 1. 信息收集 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">1. 信息收集</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">1.1 账户信息：</Text>微信授权登录时获取的基本信息，包括昵称、头像等
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">1.2 偏好信息：</Text>您提供的香氛偏好、使用场景、个人喜好等
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">1.3 使用数据：</Text>使用服务时产生的数据，如配方选择、使用频率等
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">1.4 设备信息：</Text>设备型号、操作系统版本、网络状态等
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">1.5 位置信息：</Text>在您授权的情况下，获取位置信息用于附近设备查找
                        </Text>
                    </View>
                </View>

                {/* 2. 信息使用 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">2. 信息使用</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">2.1 服务提供：</Text>为您提供个性化的香氛定制服务
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">2.2 算法优化：</Text>改进AI算法，提供更精准的香氛推荐
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">2.3 用户体验：</Text>优化产品功能，提升用户体验
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">2.4 安全保障：</Text>检测和防止欺诈、滥用等行为
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">2.5 客户服务：</Text>响应您的咨询和反馈
                        </Text>
                    </View>
                </View>

                {/* 3. 信息共享 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">3. 信息共享</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">3.1 严格保护：</Text>我们不会向第三方出售、出租或交易您的个人信息
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">3.2 服务提供商：</Text>仅在必要时与可信的服务提供商共享信息
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">3.3 法律要求：</Text>在法律法规要求或政府机构合法请求时可能披露信息
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">3.4 安全保护：</Text>为保护用户、公众或ODE的安全和权益可能披露信息
                        </Text>
                    </View>
                </View>

                {/* 4. 信息存储 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">4. 信息存储</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">4.1 存储位置：</Text>信息存储在中国境内的安全服务器上
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">4.2 存储期限：</Text>在您使用服务期间及服务终止后合理期限内保存
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">4.3 安全措施：</Text>采用行业标准的安全技术保护您的信息
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">4.4 数据删除：</Text>您注销账户后，我们将删除您的个人信息
                        </Text>
                    </View>
                </View>

                {/* 5. 信息安全 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">5. 信息安全</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">5.1 技术保护：</Text>使用加密技术保护数据传输和存储
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">5.2 访问控制：</Text>严格限制员工对个人信息的访问权限
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">5.3 安全审计：</Text>定期进行安全评估和漏洞检测
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">5.4 应急响应：</Text>建立安全事件应急响应机制
                        </Text>
                    </View>
                </View>

                {/* 6. 您的权利 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">6. 您的权利</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">6.1 访问权：</Text>您有权查看我们收集的您的个人信息
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">6.2 更正权：</Text>您有权要求更正不准确的个人信息
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">6.3 删除权：</Text>您有权要求删除您的个人信息
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">6.4 撤回权：</Text>您有权撤回对信息收集和使用的同意
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">6.5 投诉权：</Text>您有权向监管部门投诉我们的隐私保护行为
                        </Text>
                    </View>
                </View>

                {/* 7. Cookie和追踪技术 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">7. Cookie和追踪技术</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">7.1 使用目的：</Text>用于改善用户体验和提供个性化服务
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">7.2 控制选项：</Text>您可以在设备设置中禁用Cookie
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">7.3 第三方追踪：</Text>我们不会使用第三方追踪技术
                        </Text>
                    </View>
                </View>

                {/* 8. 未成年人保护 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">8. 未成年人保护</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">8.1 年龄限制：</Text>我们的服务面向18岁以上的成年人
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">8.2 监护人同意：</Text>未成年人使用服务需要监护人同意
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">8.3 特殊保护：</Text>对未成年人的个人信息提供特殊保护
                        </Text>
                    </View>
                </View>

                {/* 9. 政策更新 */}
                <View className="mb-6">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">9. 政策更新</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">9.1 更新通知：</Text>政策更新时将通过应用内通知或邮件告知
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">9.2 继续使用：</Text>更新后继续使用服务视为接受新政策
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            <Text className="font-semibold">9.3 历史版本：</Text>可在应用内查看历史版本的政策
                        </Text>
                    </View>
                </View>

                {/* 10. 联系我们 */}
                <View className="mb-8">
                    <Text className="text-lg font-bold text-gray-800 mb-3 block">10. 联系我们</Text>
                    <View className="space-y-2">
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            如果您对本隐私政策有任何疑问或需要行使您的权利，请通过以下方式联系我们：
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 隐私保护邮箱：{CONTACT_INFO.EMAIL}
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 客服邮箱：{CONTACT_INFO.EMAIL}
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 客服电话：{CONTACT_INFO.PHONE}
                        </Text>
                        <Text className="text-sm text-gray-700 leading-relaxed block">
                            • 工作时间：周一至周五 9:00-18:00
                        </Text>
                    </View>
                </View>

                {/* 底部提示 */}
                <View className="pt-4 border-t border-gray-200">
                    <Text className="text-xs text-gray-500 text-center leading-relaxed block">
                        本隐私政策的解释权归ODE所有。如有争议，以最新版本为准。
                    </Text>
                </View>
            </View>
        </ScrollView>
    </AppContainer>
} 