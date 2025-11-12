import { View, Text, Image, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { trackEvent } from '@/actions/api'
import { fullIcon, onboardIcon, checkRight } from '@/assets'
import { edit } from '@/assets'
import { useUserInfo } from '@/usehooks/useUser'
import { CustomTabBar } from '@/components/layout'
import { CONTACT_INFO } from '@/data/config'


export default function My() {
  const { user } = useUserInfo()


  // 获取用户信息，如果不存在则使用默认值
  const displayName = user?.nickName || '未设置昵称'
  const displaySignature = user?.personalSignature || '未设置签名'
  const displayAvatar = user?.avatar || ''


  const handleEditProfile = () => {
    Taro.vibrateShort()
    trackEvent('点击编辑个人信息')
    Taro.navigateTo({
      url: '/pages/my/edit'
    })
  }

  const handleOrderTypeClick = (type: 'purchase' | 'experience', label: string) => {
    Taro.vibrateShort()
    trackEvent('点击订单类型', {
      eventProperties: { type: label }
    })
    Taro.navigateTo({
      url: `/packageA/my-orders/index?tab=${type}`
    })
  }


  return (
    <
      >
        {/* 顶部用户信息区域 */}
        <View className="relative flex flex-col justify-end z-10 h-56 bg-bg-primary px-6 pt-16 pb-8">
          {/* 用户头像和信息 */}
          <View className="flex pb-4 flex-row items-center">
            <Image
              src={displayAvatar}
              className="w-16 h-16 rounded-full border-2 border-solid border-white/30"
              mode="aspectFill"
            />
            <View className="ml-4 flex-1">
              <Text className="text-text-primary text-xl block mb-1">{displayName}</Text>
              <View className="flex flex-row items-center gap-2">
                <Text className="text-text-primary text-base">{displaySignature}</Text>
                <View onClick={handleEditProfile}>
                  <Image src={edit} className="w-4 h-4" mode="scaleToFill" />
                </View>
              </View>
            </View>
          </View>
        </View>
        {/* 订单卡片区域 */}
        <View className="-mt-6">
          <View className="relative px-4 z-50 bg-white rounded-t-2xl py-4">
            {/* 订单状态快捷入口 */}
            <View className="flex flex-col items-start">
              <Text className='text-lg font-bold mb-3'>
                订单
              </Text>

              <View
                className="flex flex-row items-center justify-between w-full py-2 active:opacity-80 transition-opacity"
                onClick={() => handleOrderTypeClick('purchase', '整瓶购买订单')}
              >
                <View className="flex items-center gap-2">
                  <Image src={fullIcon} className="w-6 h-6" mode="scaleToFill" />
                  <Text className="text-text-secondary text-sm">整瓶购买订单</Text>
                </View>
                <Image src={checkRight} className="w-6 h-6" mode="scaleToFill" />
              </View>
              <View
                className="flex flex-row items-center justify-between w-full py-2 active:opacity-80 transition-opacity"
                onClick={() => handleOrderTypeClick('experience', '现场体验订单')}
              >
                <View className="flex items-center gap-2">
                  <Image src={onboardIcon} className="w-6 h-6" mode="scaleToFill" />
                  <Text className="text-text-secondary text-sm">现场体验订单</Text>
                </View>
                <Image src={checkRight} className="w-6 h-6" mode="scaleToFill" />
              </View>
            </View>
          </View>
        </View>
        <View className='px-4 pb-8'>
          <View className='text-lg font-bold mb-3 border-b border-border-secondary border-solid pb-2'>
            用户须知
          </View>
          <ScrollView scrollY className='max-h-96'>
            <View className='text-sm text-text-secondary leading-relaxed space-y-4'>
              {/* 购买须知标题 */}
              <Text className='block font-bold text-base mb-2'>【购买须知】</Text>
              
              {/* 一、现场试闻体验服务 */}
              <View className='mb-4'>
                <Text className='block font-semibold mb-2'>一、现场试闻体验服务</Text>
                <Text className='block mb-2'>
                  本服务为现场智能试闻体验，付款成功后您将获得一次试闻机会，试闻时间限制为3分钟，期间最多可试闻5次，超过3分钟或试闻次数达到5次后系统将自动结束本次服务。
                </Text>
                <Text className='block mb-2'>
                  本服务为即时体验类消费，付款成功即视为服务开始交付，因此一经付款概不退款。如需继续体验或超时/超次后仍需试闻，需重新扫码付款购买新的试闻服务。
                </Text>
                <Text className='block mb-2'>
                  试闻时请按照机器屏幕提示操作，可将试香纸放置于出香口处，点击喷香按钮进行体验，建议您在付款前确认已做好试闻准备，合理规划试闻次数和时间以获得最佳体验效果。
                </Text>
                <Text className='block'>
                  如遇机器故障导致无法正常出香或其他技术问题影响您的正常使用，请立即联系现场工作人员或拨打客服电话<Text className='font-semibold'>{CONTACT_INFO.PHONE}</Text>处理，我们将在核实情况后为您重新提供服务或退款。
                </Text>
              </View>

              {/* 二、定制香水产品 */}
              <View className='mb-4'>
                <Text className='block font-semibold mb-2'>二、定制香水产品</Text>
                <Text className='block mb-2'>
                  本商品为基于用户气味档案的个人定制香水产品，每瓶香水均根据您在平台上的对话记录、偏好数据及AI算法生成的专属配方进行调配，具有唯一性。
                </Text>
                <Text className='block mb-2'>
                  下单后将在1-2个工作日内开始调配，调配及质检周期为5-8个工作日，发货后物流配送时效通常为2-3个工作日。
                </Text>
                <Text className='block mb-2'>
                  由于定制香水为个性化商品，一经调配完成即无法二次销售，因此除产品质量问题外，不支持七天无理由退货。如收到的商品存在瓶身破损、漏液、香水变质、异味或与订单规格不符等质量问题，请在签收后48小时内联系客服申请售后，我们将在确认问题后为您重新调配或全额退款。
                </Text>
                <Text className='block mb-2'>
                  因个人主观感受（如不喜欢味道、和想象中不一样等）不属于质量问题，不支持退换货。
                </Text>
                <Text className='block mb-2'>
                  收到香水后，建议在阴凉干燥处静置24小时后再使用，香水应存放于避光、阴凉、干燥的环境中，避免阳光直射和高温，建议存放温度为15-25℃，开封后请在6-12个月内使用完毕。
                </Text>
                <Text className='block mb-2'>
                  首次使用建议先在手腕内侧少量试喷，观察是否有过敏反应，如有不适请立即停用。香水为化妆品类产品，请勿口服，避免接触眼睛及伤口，孕妇、哺乳期妇女、过敏体质者使用前请咨询医生，请放置于儿童接触不到的地方。
                </Text>
                <Text className='block mb-2'>
                  您的气味档案及定制配方属于个人隐私信息，我们承诺严格保密，不会向第三方泄露，配方数据仅用于为您调配香水及优化服务体验。
                </Text>
              </View>

              {/* 联系方式 */}
              <View className='mb-4'>
                <Text className='block mb-2'>
                  如对商品有任何问题，可通过在线客服（工作日9:00-18:00）、客服邮箱<Text className='font-semibold'>{CONTACT_INFO.EMAIL}</Text>或客服电话<Text className='font-semibold'>{CONTACT_INFO.PHONE}</Text>联系我们，我们承诺在收到您的咨询后24小时内回复。
                </Text>
                <Text className='block mb-2'>
                  下单即视为您已阅读并同意本购买须知的全部内容。
                </Text>
                <Text className='block'>
                  本须知最终解释权归"ode偶的"品牌所有。
                </Text>
              </View>
            </View>
          </ScrollView>
        </View>
      <CustomTabBar />
    </>
  )
}