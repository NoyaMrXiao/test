import { Swiper, View, SwiperItem, Text, Image } from "@tarojs/components";
import { useState } from "react";
import Footer from "./_components/footer";
import { TabContain } from "@/components/layout/TabContain";
import { useNavBarInfo } from '@/hooks'
import { navHome } from '@/assets'
import Taro from '@tarojs/taro'
import { trackEvent } from '@/business/actions/api'
import { request } from '@/business/actions/api'
import { routes } from '@/data'
import { getCache } from '@/business/actions/qrcode'

const products = [
  {
    id: 1,
    name: '404号房',
    nameEn: 'Room 404',
    shortDescription: '烟草与威士忌，禁忌房间的秘密故事',
    price: 599,
    originalPrice: 1599,
    image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/images/product1.png',
    description: '这是一款带着秘密气息的香水。开场是烟草与黑胡椒的辛烈，仿佛推开一扇未知的门；随之而来的威士忌与木质调带来微醺和深邃，像夜晚的低语；最后由琥珀与皮革收尾，沉稳而冷酷。',
    top: ['威士忌', '干燥木质'],
    topEn: ['Whiskey', 'Dry Wood'],
    middle: ['烟草', '辛辣'],
    middleEn: ['Tobacco', 'Spicy'],
    bottom: ['皮革', '木质'],
    bottomEn: ['Leather', 'Wood'],
  },
  {
    id: 2,
    name: '凌晨三点',
    nameEn: '3 a.m',
    shortDescription: '失眠人的过期爱情',
    price: 599,
    originalPrice: 1599,
    image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/images/product2.png',
    description: '像深夜的失眠，带着清醒与迷离的矛盾感。清新的柠檬与佛手柑先让心跳加速，随后玫瑰与茉莉的温柔涌入，像是过期的爱情里残留的温存。檀香与白麝香沉静收尾，宛如凌晨三点的空气，空旷又安静。',
    top: ['柠檬皮', '佛手柑'],
    topEn: ['Lemon Peel', 'Grapefruit'],
    middle: ['玫瑰花', '茉莉'],
    middleEn: ['Rose', 'Jasmine'],
    bottom: ['檀香', '白麝香'],
    bottomEn: ['Sandalwood', 'White Musk'],
  },
  {
    id: 3,
    name: '无人区',
    nameEn: 'No Man\'s Land',
    shortDescription: '退隐江湖的寂寞',
    price: 599,
    originalPrice: 1599,
    image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/images/product3.png',
    description: '它像是一段退场的序曲。冷杉与松木的清冷开篇，仿佛风掠过荒芜的无人之境；中调的岩兰草与广藿香带来厚重草木气息，回荡着往日江湖的余音；最后由雪松与琥珀收尾，温润而孤独，如旧时光里的背影。',
    top: ['冷杉叶', '松木'],
    topEn: ['Cedarwood', 'Pine Wood'],
    middle: ['岩兰草', '广藿香'],
    middleEn: ['Lavender', 'Patchouli'],
    bottom: ['雪松', '焦糖琥珀'],
    bottomEn: ['Cedarwood', 'Caramel Amber'],
  }
]

export default function Products() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { statusBarHeight, navBarHeight, menuButtonTop, totalHeight, menuButtonBottom } = useNavBarInfo()

  const handleSwiperChange = (e: any) => {
    setCurrentIndex(e.detail.current);
  };

	const onPurchase = () => {
		trackEvent('推荐页购买按钮点击', {
			pagePath: '/pages/dev/components/PromotionPage',
			elementId: 'click_purchase_experience_spray',
			eventProperties: {
				customName: products[currentIndex].name,
			},
		})	
		const orderBody = {
			recipeId: 1,
			perfumeName: products[currentIndex].name,
			price: products[currentIndex].price,
			qrCodeId: getCache('qrCodeId'),
			imageUrl: products[currentIndex].image,
		}

		console.log('orderBody', orderBody)
		request<any>({
			url: routes.launched.createOrder.path,
			options: {
				method: 'POST',
				data: orderBody,
			},
			dev: true,
			isAuthRequired: true,
		}).then((res) => {
			console.log('res', res)
			if (res) {
				Taro.navigateTo({
					url: '/packageA/order-confirm/index?orderId=' + res.id + '&recipeId=' + '1',
				})
			}
		})
	}	
  
  return (
    <View>
      <>
        <View
          className="fixed top-0 left-0 right-0 z-50"
          style={{ backgroundColor: 'transparent' }}
        >
          {/* 状态栏占位 - 使用真实的状态栏高度 */}
          <View style={{ height: `${statusBarHeight}px` }}></View>

          {/* 导航栏内容 - 使用计算出的导航栏高度 */}
          <View
            className="relative flex items-center px-4"
            style={{ height: `${navBarHeight}px` }}
          >
            <View className="absolute left-4 z-10 flex items-center">
              <View
                className="w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-sm"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.5)',
                  border: '1px solid rgba(255, 255, 255, 0.3)'
                }}
                onClick={() => {
                  Taro.vibrateShort()
                  Taro.switchTab({ url: '/pages/index/index' })
                }}
              >
                <Image src={navHome} className="w-6 h-6" />
              </View>
            </View>
          </View>
        </View>
      </>
      <Swiper
        className="w-full"
        style={{ height: '100vh' }}
        autoplay={true}
        interval={5000}
        circular={true}
        onChange={handleSwiperChange}
      >
        {products.map((product) => (
          <SwiperItem key={product.id}>
            <View
              className="relative -z-10 w-full h-full"
              style={{
                backgroundImage: `url(${product.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            />
            {/* 背景遮罩层，增强文字可读性 */}
            <View
              className="absolute inset-0 -z-10"
              style={{
                background: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.6) 100%)'
              }}
            />

            <View className="px-8 absolute inset-0 w-full h-full pb-32">
              <View
                style={{ height: `${totalHeight}px` }}
                className=""
              />
              <View className="flex  mt-16 items-center w-full flex-col">
                <Text className="text-white block text-3xl font-bold">
                  {product.name}
                </Text>
                <Text className="text-white/40 text-lg font-normal">
                  {product.nameEn}
                </Text>
              </View>
              <View className="mt-16  flex justify-center items-center">
                <Text className="text-white text-sm font-normal leading-[22px] tracking-[0.4px] text-center">
                  {"“" + product.shortDescription + "”"}
                </Text>
              </View>
              <View className="mt-16 grid grid-cols-3">
                <View className="flex  gap-1  text-white text-sm text-center flex-col">
                  <View className="text-sm  text-white/70 font-medium ">
                    <Text>Top</Text>
                  </View>
                  <View className="text-sm border-r border-white text-white flex flex-col font-bold ">
                    {product.top.map((item, index) => (
                      <Text key={index}>
                        {item}
                      </Text>
                    ))}
                  </View>
                  <View className=" text-white  flex flex-col font-bold ">
                    {product.topEn.map((item, index) => (
                      <Text style={{ fontSize: '10px', lineHeight: '12px' }} key={index}>
                        {item}
                      </Text>
                    ))}
                  </View>
                </View>
                <View className="flex  gap-1  text-white text-sm text-center flex-col">
                  <View className="text-sm text-white/70 font-medium ">
                    <Text>Middle</Text>
                  </View>
                  <View className="text-sm border-r border-white text-white flex flex-col font-bold ">
                    {product.middle.map((item, index) => (
                      <Text key={index}>
                        {item}
                      </Text>
                    ))}
                  </View>
                  <View className=" text-white  flex flex-col font-bold ">
                    {product.middleEn.map((item, index) => (
                      <Text style={{ fontSize: '10px', lineHeight: '12px' }} key={index}>
                        {item}
                      </Text>
                    ))}
                  </View>
                </View>
                <View className="flex  gap-1  text-white text-sm text-center flex-col">
                  <View className="text-sm text-white/70 font-medium ">
                    <Text>Bottom</Text>
                  </View>
                  <View className="text-sm text-white flex flex-col font-bold ">
                    {product.bottom.map((item, index) => (
                      <Text key={index}>
                        {item}
                      </Text>
                    ))}
                  </View>
                  <View className=" text-white  flex flex-col font-bold ">
                    {product.bottomEn.map((item, index) => (
                      <Text style={{ fontSize: '10px', lineHeight: '12px' }} key={index}>
                        {item}
                      </Text>
                    ))}
                  </View>
                </View>
              </View>
            </View>
          </SwiperItem>
        ))}
      </Swiper>

      {/* 固定在底部的 Footer */}
      <View className="absolute bottom-0 left-0 right-0 z-20">
        <TabContain className="px-8 bg-gradient-to-t from-black via-black/70 to-transparent backdrop-blur-sm">
          <Footer
          onPurchase={onPurchase}
          currentProductIndex={currentIndex as 0 | 1 | 2} description={products[currentIndex].description} price={products[currentIndex].price} originalPrice={products[currentIndex].originalPrice} />
        </TabContain>
      </View>
    </View>
  )
}
