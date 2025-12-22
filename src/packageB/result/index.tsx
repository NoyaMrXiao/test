import {
  View, Text, Image, Swiper, SwiperItem, ScrollView, Button as TaroButton,
} from "@tarojs/components";
import Taro from "@tarojs/taro";
import { useEffect, useMemo, useState } from "react";
import { useNavBarInfo } from '@/hooks/useSystemInfo'
import { OnsiteTrialButton } from "../product/components/onsite-trial-button";
import { useScanQrcode } from "@/usehooks";
import { Button } from "@/components";
import { TabContain } from "@/components/layout";
import { trackEvent } from "@/actions/api";
import { GenerateAromaPersonaResponse, shareImage } from "@/actions/api_ll2";
import { GeneratePerfumeFormulaResponse, SharePosterRequest } from "@/types/index_ll";
import { downloadIcon, wechat2 } from "@/assets";

type AromaQuery = {
  name: string;
  avatarUrl: string;
  aroma: GenerateAromaPersonaResponse;
  perfume?: GeneratePerfumeFormulaResponse | null;
};

type FragranceCard = GeneratePerfumeFormulaResponse & {
  tagline?: string;
  tags?: string[];
  story?: string[];
  pyramid?: {
    top: string[];
    middle: string[];
    base: string[];
  };
};

export default function ResultPage() {
  const { statusBarHeight, navBarHeight, menuButtonTop, totalHeight, menuButtonBottom } = useNavBarInfo()
  const { qrcodeId, scanQrcode, loadQrcodeFromCache } = useScanQrcode();
  const [persona, setPersona] = useState({
    title: "你的气味人格是",
    name: "",
    tagline: "",
    tags: [] as string[],
    story: [] as string[],
    image: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/bg-card.png"
  });

  const [avatarUrl, setAvatarUrl] = useState<string>("https://odefonts.oss-cn-shanghai.aliyuncs.com/static/avatar.webp");
  const defaultFragranceCard: FragranceCard = {
    id: "19",
    name: "柔光纪",
    englishName: "Tender Light",
    productId: "8",
    subtitle: "每一朵花都在以自己的方式等待春天",
    image: "",
    description: "",
    notes: {
      top: ["佛手柑 柠檬叶"],
      middle: ["千叶玫瑰 白茶"],
      base: ["香根草"]
    },
    personalityDesc: "",
    features: [],
    review: { author: "", date: "", title: "", content: "" },
    bgImageUrl: "",
    fontsColor: "",
    bgColor: "",
    tagline: "竹下忘言对紫茶,\n全胜羽客醉流霞",
    tags: ["澄澈", "留白", "雨后山径", "清晨茶室"],
    story: [
      "竹影疏疏，风从檐下穿过。案上一盏白瓷茶，氤氲的热气携着淡淡柑香，在阳光与尘埃之间慢慢升起。",
      "没有惊艳的甜，也没有轰烈的花，只是一种介于清醒与梦境之间的气味，像尘世中轻轻漂浮的一息。",
      "白茶的气息最先醒来，如清晨的露，带着微微的苦涩。那不是拒人千里的冷，而是一种“只可意会”的距离感，让人愿意靠近，又不敢打扰。",
      "柚子的香气随后来入，轻盈而透亮，如竹影摇曳间的一道光，把清冷化成温柔的流动；银针白毫的柔香与茉莉的幽香相融，仿佛思绪在阳光下渐渐舒展，连呼吸都变得从容。",
      "尾调的岩兰草（亚麻、琥珀）静静托住全局，如尘埃落定后的大地气息。它让人想到“心若止水”的境界：风仍在吹，世事仍纷扰，但你已不再被它裹挟。",
      "这支香像是一场内在的冥想——不为惊人，只为让心静下来，暂时不做任何决定。"
    ]
  };
  const [fragranceCard, setFragranceCard] = useState<FragranceCard>(defaultFragranceCard);
  const displayFragranceCard = useMemo(() => fragranceCard || defaultFragranceCard, [fragranceCard]);
  const [posterPath, setPosterPath] = useState<string>('');
  const [previewVisible, setPreviewVisible] = useState(false);

  const normalizeFragranceCard = (res?: GeneratePerfumeFormulaResponse | null): FragranceCard => {
    if (!res) return defaultFragranceCard;
    return {
      ...defaultFragranceCard,
      ...res,
      pyramid: res.pyramid || res.notes || defaultFragranceCard.pyramid,
      tags: (res as any)?.tags || defaultFragranceCard.tags,
      story: res.description ? res.description.split("\n").filter(Boolean) : defaultFragranceCard.story,
      tagline: (res as any)?.tagline || defaultFragranceCard.tagline,
    };
  };

  useEffect(() => {
    Taro.setNavigationBarTitle({ title: "气味人格" });
    trackEvent('进入result_page');
    try {
      const params = Taro.getCurrentInstance()?.router?.params || {};
      if (params.aroma) {
        const decoded = decodeURIComponent(params.aroma);
        const parsed: AromaQuery = JSON.parse(decoded);
        setPersona((prev) => ({
          ...prev,
          name: parsed.name || prev.name,
          tagline: parsed.aroma?.persona_line || prev.tagline,
          tags: parsed.aroma?.tags || [],
          story: parsed.aroma?.description ? parsed.aroma.description.split("\n").filter(Boolean) : [],
        }));
        if (parsed.avatarUrl) {
          setAvatarUrl(parsed.avatarUrl);
        } else {
          const localAvatar = Taro.getStorageSync('customAvatar');
          if (localAvatar) setAvatarUrl(localAvatar);
        }
        if (parsed.perfume) {
          setFragranceCard(normalizeFragranceCard(parsed.perfume));
        }
      }
    } catch (error) {
      console.error('解析 aroma 参数失败:', error);
    }
  }, []);

  const posterCacheKey = 'sharePosterLocalPath'
  const posterCacheMetaKey = 'sharePosterMeta'

  const buildShareParams = (): SharePosterRequest => ({
    hero: fragranceCard.bgImageUrl?.split(',')[0] || undefined,
    footer: fragranceCard.bgImageUrl?.split(',')[1] || undefined,
    avatar: avatarUrl || fragranceCard.image,
    qr: fragranceCard.qrCode,
    title: fragranceCard.name,
    englishTitle: fragranceCard.englishName,
    bgColor: fragranceCard.bgColor,
    textColor: fragranceCard.fontsColor,
    desc: fragranceCard.personalityDesc
  })

  const ensurePosterFile = async (): Promise<string> => {
    const fs = Taro.getFileSystemManager()
    const meta = JSON.stringify(buildShareParams())
    const cachedPath = Taro.getStorageSync(posterCacheKey)
    const cachedMeta = Taro.getStorageSync(posterCacheMetaKey)

    if (cachedPath && cachedMeta === meta) {
      try {
        fs.accessSync(cachedPath)
        return cachedPath
      } catch {
        Taro.removeStorageSync(posterCacheKey)
      }
    }

    const res = await shareImage(buildShareParams())
    if (!res?.url && !res?.base64) {
      throw new Error('未获取到分享海报')
    }

    let tempFilePath = ''
    if (res.url) {
      const downloadRes = await Taro.downloadFile({ url: res.url })
      if (downloadRes.statusCode === 200 && downloadRes.tempFilePath) {
        tempFilePath = downloadRes.tempFilePath
      }
    }

    if (!tempFilePath && res.base64) {
      const base64Data = res.base64.replace(/^data:image\/\w+;base64,/, '')
      const filePath = `${Taro.env.USER_DATA_PATH}/share-poster-${Date.now()}.png`
      await new Promise<void>((resolve, reject) => {
        fs.writeFile({
          filePath,
          data: base64Data,
          encoding: 'base64',
          success: () => resolve(),
          fail: (err) => reject(err)
        })
      })
      tempFilePath = filePath
    }

    if (!tempFilePath) {
      throw new Error('生成分享海报失败')
    }

    const saved = await Taro.saveFile({ tempFilePath })
    Taro.setStorageSync(posterCacheKey, saved.savedFilePath)
    Taro.setStorageSync(posterCacheMetaKey, meta)
    return saved.savedFilePath
  }

  const handleShareResult = async () => {
    trackEvent('result_点击分享结果');
    Taro.showLoading({ title: '准备海报中...' })
    try {
      const posterPath = await ensurePosterFile()
      setPosterPath(posterPath)
      setPreviewVisible(true)
      Taro.hideLoading()
    } catch (error) {
      console.error('分享海报失败:', error)
      Taro.hideLoading()
      Taro.showToast({ title: '分享失败，请重试', icon: 'none' })
    }
  };

  const handleSavePoster = async () => {
    if (!posterPath) return
    try {
      await Taro.saveImageToPhotosAlbum({ filePath: posterPath })
      Taro.showToast({ title: '已保存到相册', icon: 'success' })
    } catch (err) {
      console.error('保存海报失败', err)
      Taro.showToast({ title: '保存失败', icon: 'none' })
    }
  }

  const handleSharePoster = async () => {
    if (!posterPath) return
    try {
      if (typeof (Taro as any).shareFileMessage === 'function') {
        await (Taro as any).shareFileMessage({ filePath: posterPath })
      } else if (typeof (Taro as any).showShareImageMenu === 'function') {
        await (Taro as any).showShareImageMenu({ path: posterPath })
      } else {
        await Taro.previewImage({ urls: [posterPath] })
      }
    } catch (err) {
      console.error('分享海报失败', err)
      Taro.showToast({ title: '分享失败', icon: 'none' })
    }
  }


  return (
    <View className="h-screen bg-gradient-to-b from-[#f6f8fb] via-[#f8fbff] to-[#f0f4ff] text-black relative overflow-hidden pb-16">
      <Swiper className="h-screen" vertical indicatorDots={false} >
        {/* 人格页 */}
        <SwiperItem>
          <View className="absolute inset-0 pointer-events-none">
            <View className="absolute -left-16 top-16 w-72 h-72 rounded-full bg-[#d4af37]/15 blur-3xl" />
            <View className="absolute right-0 top-10 w-60 h-60 rounded-full bg-[#8fe6d3]/14 blur-3xl" />
          </View>

          <View className="relative h-screen px-5 flex flex-col items-center pb-20">
            <View style={{ height: `${statusBarHeight}px` }}></View>
            <View className="w-full flex items-center justify-between">
              <TaroButton
                onClick={() => trackEvent('result_点击分享')}
                className="px-4 py-2 rounded-full bg-white shadow-sm border border-black/5 flex items-center gap-2 active:scale-95"
                openType='share'
              >
                <Text className="text-lg">↗</Text>
                <Text className="text-sm text-gray-800">分享我的气味人格</Text>
              </TaroButton>
            </View>

            <View className="text-center mt-7 space-y-2">
              <Text className="block text-2xl font-bold">{persona.title}</Text>
              <Image src={avatarUrl || persona.image} mode="aspectFill" className="w-40 mt-8 h-40 mx-auto rounded-full border border-black/10 " />
              <Text className="block text-2xl font-semibold mt-2">{persona.name}</Text>
              <Text className="block text-lg mt-1" style={{ color: "#333" }}>
                “{persona.tagline}”
              </Text>
            </View>

            <View className="flex my-8 flex-wrap justify-center gap-2 px-4">
              {persona.tags.map((tag) => (
                <View key={tag} className="px-3 py-1 rounded-full bg-white shadow-sm border border-black/5">
                  <Text className="text-xs text-gray-700">{tag}</Text>
                </View>
              ))}
            </View>

            <View className="w-full text-center px-6 space-y-3 leading-relaxed mt-2">
              {persona.story.map((line, idx) => (
                <Text key={idx} className="block text-sm text-gray-800">
                  {line}
                </Text>
              ))}
            </View>

            <View className="flex absolute bottom-8 justify-center items-center py-4 animate-fade-in-delay-8">
              <View className="flex flex-col items-center">
                <Text className="text-xs text-gray-400 tracking-wide animate-bounce-subtle">
                  向上滑动体验你的专属香水
                </Text>
                <View className="flex flex-col items-center space-y-1 animate-bounce">
                  <Text className="text-2xl text-black">↑</Text>
                </View>
              </View>
            </View>
          </View>
        </SwiperItem>

        {/* 香味卡页 */}
        <SwiperItem>
          <View className="h-full flex flex-col bg-white">
            <ScrollView scrollY className="flex-1 relative h-screen">
              <View style={{ height: `${totalHeight}px` }}></View>
              <View className="px-5 py-8 flex flex-col items-center gap-2">
                <Text className="block text-2xl font-semibold">{persona.name},</Text>
                <Text className="block text-base  font-bold">你的气味香卡是</Text>
                <Text className="block pt-1 text-3xl font-semibold">「{displayFragranceCard.name}」</Text>
                <Text style={{ fontFamily: "SnellRoundhand" }} className="block text-sm text-gray-600">
                  {displayFragranceCard.englishName}
                </Text>
                <View className="w-full flex justify-center">
                  <Image
                    src={displayFragranceCard.image}
                    mode="widthFix"
                    className="w-2/3 "
                  />
                </View>

                <Text className="block text-2xl text-center text-black mt-1">{displayFragranceCard.subtitle}</Text>

                <View className="w-full max-w-lg my-4">
                  <View className="grid grid-cols-3 text-center gap-3">
                    <View className="space-y-2">
                      <Text className="text-xs text-gray-500">Top</Text>
                      {displayFragranceCard.pyramid?.top?.map((item) => (
                        <Text key={item} className="block text-sm text-gray-800">
                          {item}
                        </Text>
                      ))}
                    </View>
                    <View className="space-y-2 border-l border-r border-gray-200">
                      <Text className="text-xs text-gray-500">Middle</Text>
                      {displayFragranceCard.pyramid?.middle?.map((item) => (
                        <Text key={item} className="block text-sm text-gray-800">
                          {item}
                        </Text>
                      ))}
                    </View>
                    <View className="space-y-2">
                      <Text className="text-xs text-gray-500">Base</Text>
                      {displayFragranceCard.pyramid?.base?.map((item) => (
                        <Text key={item} className="block text-sm text-gray-800">
                          {item}
                        </Text>
                      ))}
                    </View>
                  </View>
                </View>

                <View className="flex flex-wrap justify-center gap-2 mt-2">
                  {displayFragranceCard.tags?.map((tag) => (
                    <View key={tag} className="px-3 py-1 rounded-full bg-gray-100 border border-gray-200">
                      <Text className="text-xs text-gray-700">{tag}</Text>
                    </View>
                  ))}
                </View>

                <View
                  style={{ lineHeight: '32px' }}
                  className="w-full  text-center space-y-2 leading-relaxed text-sm text-gray-800 mt-4">
                  {displayFragranceCard.story?.map((line, idx) => (
                    <Text key={idx} className="block">
                      {line}
                    </Text>
                  ))}
                </View>
              </View>
              <View className="h-32" />
              <View className="px-5 py-2 w-full fixed bottom-0 flex items-center justify-between gap-3 bg-white">
                <TabContain >
                  <View className="w-full gap-2 flex justify-between">
                    <Button
                      onClick={handleShareResult}
                      size="lg"
                    >
                      分享结果
                    </Button>
                    {
                      qrcodeId ?
                        <OnsiteTrialButton
                          userResultRecordId={fragranceCard.userResultRecordId}
                          productId={fragranceCard.productId}
                          productName={fragranceCard.name}
                          productSubtitleOrDescription={
                            fragranceCard.subtitle
                          }
                          productImage={fragranceCard.productMainImage}
                        />
                        :
                        <Button
                          size="lg"
                          className="flex-1 flex items-center justify-center"
                          onClick={() => {
                            trackEvent('result_点击扫码绑定');
                            scanQrcode({
                              pagePath: "/packageB/product/index",
                              elementId: "click_scan_qrcode",
                              eventProperties: {
                                // productName: product?.name || "",
                              },
                            });
                          }}
                          variant="outline"
                        >
                          扫码绑定设备
                        </Button>
                    }
                  </View>
                </TabContain>
              </View>
            </ScrollView>
          </View>
        </SwiperItem>
      </Swiper>

      {previewVisible && (
        <View
          className="fixed inset-0 bg-black/70 z-50 flex flex-col items-center justify-center px-20"
          catchMove
          onTouchMove={(e) => e.stopPropagation()}
        >
          <View style={{ height: `${statusBarHeight}px` }}></View>
          <ScrollView
            scrollY
            enhanced
            showScrollbar={false}
            className="w-full max-h-[80vh] flex-1"
          >
            <View className="w-full flex justify-center pb-4">
              {posterPath ? (
                <Image src={posterPath} mode="widthFix" className="w-full rounded-lg shadow-xl" />
              ) : null}
            </View>
          </ScrollView>
          <TabContain  >
            <View className="w-full flex justify-around gap-1 mt-4">
              <View className="flex flex-col items-center gap-2" onClick={handleSavePoster}>
                <View className="w-12 h-12 rounded-full bg-white border border-border-secondary flex justify-center items-center">
                  <Image src={downloadIcon} className="w-4 h-4" />
                </View>
                <Text className="text-sm text-white font-semibold">存到手机</Text>
              </View>
              <View className="flex flex-col items-center gap-2" onClick={handleSharePoster}>
                <View className="w-12 h-12 rounded-full bg-white border border-border-secondary flex justify-center items-center">
                  <Image src={wechat2} className="w-4 h-4" />
                </View>
                <Text className="text-sm text-white font-semibold">微信好友</Text>
              </View>
              <View className="flex flex-col items-center gap-2" onClick={() => setPreviewVisible(false)}>
                <View className="w-12 h-12 rounded-full bg-white border border-border-secondary flex justify-center items-center">
                  <Text style={{ fontFamily: "monospace" }} className="text-lg text-black font-semibold">X</Text>
                </View>
                <Text className="text-sm text-white font-semibold">关闭预览</Text>
              </View>
            </View>
          </TabContain >
        </View>
      )}
    </View>
  );
}
