import { View, Text, Image } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { useState } from "react";
import AppContainer from "@/components/layout/AppContainer";
import CustomCheckbox from "@/components/CustomCheckbox";
import { Button } from "@/components";
import { loginLogo, loginText } from "@/assets";
export default function Login() {
  const [isAgree, setIsAgree] = useState(false);
  const [loading, setLoading] = useState(false);

  const performLogin = async (userInfo?: any) => {
    if (loading) return;

    setLoading(true);

    try {
      const { code } = await Taro.login();
      if (!code) throw new Error('获取登录凭证失败');

      Taro.showLoading({ title: '登录中...' });
      const result = await Taro.request({
        url: 'https://app.leeloong.cn/applet-oude/wx/user/login',
        method: 'POST',
        data: { code },
      });

      const token = result.data?.data?.token;
      console.log('result', result)
      if (!token) throw new Error('登录失败，缺少 token');

      Taro.setStorageSync('token', token);
      Taro.setStorageSync('userInfo', JSON.stringify(result.data.data));
      if (Taro.getCurrentInstance()?.router?.params?.from === 'questions') {
        Taro.hideLoading();
        Taro.navigateBack()
      } else {
        Taro.hideLoading();
        Taro.switchTab({ url: '/pages/index/index' });
      }

    } catch (err) {
      console.error('登录/授权失败', err);
      Taro.showToast({ title: err.message || '登录失败', icon: 'none' });
    } finally {
      Taro.hideLoading();
      setLoading(false);
    }
  }

  const handleLogin = async () => {
    if (loading) return;

    if (!isAgree) {
      Taro.showModal({
        title: '用户协议和隐私政策',
        content: '请阅读并同意用户协议和隐私政策，以便继续使用ODE香氛定制服务。',
        showCancel: true,
        cancelText: '取消',
        confirmText: '同意',
        success: (res) => {
          if (res.confirm) {
            // 用户点击同意，自动勾选并直接执行登录
            setIsAgree(true);
            // 直接执行登录逻辑，不重新调用 handleLogin
            setTimeout(() => {
              performLoginDirectly();
            }, 100);
          }
        }
      });
      return;
    }

    // 如果已经同意，直接执行登录
    performLoginDirectly();
  }

  const performLoginDirectly = async () => {
    try {
      // 关键：在用户直接点击事件中同步触发授权弹窗
      const resProfile = await Taro.getUserProfile({ desc: '用于完善会员资料' });
      const userInfo = resProfile.userInfo;
      if (!userInfo) throw new Error('获取用户信息失败');
      console.log('userInfo', userInfo)

      // 获取用户信息成功后执行登录
      performLogin(userInfo);
    } catch (err) {
      console.error('获取用户信息失败', err);
      Taro.showToast({ title: '获取用户信息失败', icon: 'none' });
      setLoading(false);
    }
  }

  const handleAgreementClick = () => {
    Taro.navigateTo({ url: '/pages/others/user-agreement' });
  }

  const handlePrivacyClick = () => {
    Taro.navigateTo({ url: '/pages/others/privacy-policy' });
  }

  return (
    <AppContainer
      className="h-screen w-full bg-gradient-to-b from-gray-50 to-white flex flex-col relative overflow-hidden"
      showNavigation={true}
      navigationConfig={{
        showBack: true,
        title: '登录',
        backgroundColor: '#ffffff',
        textColor: 'text-black'
      }}>
      <View className="h-full w-full bg-gradient-to-b from-gray-50 to-white flex flex-col relative overflow-hidden">
        {/* 主要内容区域 */}
        <View className="flex-1 flex flex-col justify-around items-center px-8">
          <View className="w-full flex flex-col items-center">
            {/* 品牌标题 */}
            <Image src={loginText} className="w-full h-full" mode="widthFix" />

            {/* 插画区域 */}
            <Image src={loginLogo} className="w-2/3 h-full" mode="widthFix" />
          </View>

          <View className="w-full flex flex-col items-center">
            {/* 用户协议 */}
            <View className="w-full flex items-center justify-center mb-2">
              <CustomCheckbox
                checked={isAgree}
                onChange={setIsAgree}
                color="primary"
                size="md"
                label=""
              />
              <Text className="text-gray-700 text-sm leading-relaxed ml-2">
                已阅读并同意
                <Text className="text-gray-900 font-medium underline" onClick={handleAgreementClick}>用户协议</Text>
                和
                <Text className="text-gray-900 font-medium underline" onClick={handlePrivacyClick}>隐私政策</Text>
              </Text>
            </View>

            {/* 登录按钮 */}
            <Button
              disabled={loading}
              className="w-full mb-10"
              variant="primary"
              onClick={handleLogin}
            >
              {loading ? '登录中...' : '微信登录'}
            </Button>
          </View>
        </View>
      </View>
    </AppContainer>
  )
}