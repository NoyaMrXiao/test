import { memo, useState, useEffect } from "react";
import {
  View,
  Text,
  Swiper,
  SwiperItem,
  Image,
  Button as TaroButton,
} from "@tarojs/components";
import { Button } from "@/components";
import Taro, { useShareAppMessage, useRouter } from "@tarojs/taro";
import { trackEvent } from "@/actions/api";
import { share } from "@/assets";
import { TabContain } from "@/components/layout/TabContain";
import { useScanQrcode } from "@/usehooks";
import { ProductDetailModal } from "@/components/business/ProductDetailModal";
import {
  getAddressList,
  getProductList,
  freeSpray,
  getFreePerfumeCount,
} from "@/actions/api_ll";
import { AddressInfo, ProductInfo, FreePerfumeCountSummary } from "@/types/index_ll";
import { promptIcon } from "@/assets";
import { OnsiteTrialButton } from "@/packageB/product/components/onsite-trial-button";

// 单个礼花片组件
const ConfettiPiece = memo(
  ({ color, left, delay }: { color: string; left: number; delay: number }) => {
    const [position, setPosition] = useState({
      top: -20,
      opacity: 1,
      rotation: 0,
    });

    useEffect(() => {
      // 获取屏幕高度
      const { windowHeight } = Taro.getWindowInfo();
      const screenHeight = windowHeight || 667; // 默认高度

      const timer = setTimeout(() => {
        let frame = 0;
        const totalFrames = 60; // 2秒动画，30fps

        const animate = () => {
          frame++;
          const progress = frame / totalFrames;

          setPosition({
            top: -20 + (screenHeight + 40) * progress,
            opacity: 1 - progress,
            rotation: progress * 720,
          });

          if (frame < totalFrames) {
            setTimeout(() => animate(), 1000 / 30); // 30fps
          }
        };

        animate();
      }, delay * 1000);

      return () => clearTimeout(timer);
    }, [delay]);

    return (
      <View
        className="absolute"
        style={{
          left: `${left}%`,
          top: `${position.top}px`,
          width: "8px",
          height: "12px",
          backgroundColor: color,
          opacity: position.opacity,
          transform: `rotate(${position.rotation}deg)`,
          pointerEvents: "none",
          transition: "none",
          borderRadius: "2px",
          boxShadow: `0 0 4px ${color}`,
        }}
      />
    );
  }
);

// 礼花组件
const Confetti = memo(({ show }: { show: boolean }) => {
  const [pieces, setPieces] = useState<
    Array<{
      id: number;
      color: string;
      left: number;
      delay: number;
    }>
  >([]);

  useEffect(() => {
    if (show) {
      // 生成随机礼花片 - 增加数量到50个，让效果更明显
      const newPieces = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        color: [
          "#FF1493",
          "#FF69B4",
          "#FFC312",
          "#00CED1",
          "#FF6347",
          "#9370DB",
          "#32CD32",
          "#FF4500",
        ][i % 8],
        left: 10 + Math.random() * 80, // 集中在中间区域
        delay: Math.random() * 0.8,
      }));
      setPieces(newPieces);
    } else {
      setPieces([]);
    }
  }, [show]);

  if (!show || pieces.length === 0) return null;

  return (
    <View
      className="fixed top-0 left-0 right-0 bottom-0 overflow-hidden"
      style={{
        zIndex: 9999,
        pointerEvents: "none",
      }}
    >
      {pieces.map((piece) => (
        <ConfettiPiece
          key={piece.id}
          color={piece.color}
          left={piece.left}
          delay={piece.delay}
        />
      ))}
    </View>
  );
});

// 产品ID到喷口ID的映射关系（根据实际机器配置调整）
const PRODUCT_NOZZLE_MAP: Record<number, number> = {
  0: 1, // 甜腐 -> 喷口1
  1: 2, // 霓虹 -> 喷口2
  2: 3, // 茶雾 -> 喷口3
  3: 4, // 烟后 -> 喷口4
  4: 5, // 花刃 -> 喷口5
  5: 6, // 黑天鹅绒 -> 喷口6
  6: 7, // 冻水 -> 喷口7
  7: 8, // 生苹果 -> 喷口8
  8: 9, // 热灰 -> 喷口9
  9: 10, // 深蓝 -> 喷口10
  10: 11, // 淡雾 -> 喷口11
  11: 12, // 鲜果肉 -> 喷口12
};

// 适配后的产品数据结构（用于组件内部使用）
interface AdaptedProduct {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  price: string;
  description?: string;
  tags: string[];
  notes: Array<{
    name: string;
    notes: string[];
  }>;
}

// 将 API 返回的 ProductInfo 转换为组件使用的格式
function adaptProductInfo(product: ProductInfo): AdaptedProduct {
  return {
    id: product.productId.toString(),
    name: product.productName || product.scentName || "",
    subtitle: product.subtitle || "",
    image: product.mainImage?.[0] || product.images?.[0] || "",
    price: `¥${product.price || 0}`,
    description: product.description || "",
    tags: product.scentTags || [],
    notes: [
      {
        name: "Top",
        notes: Array.isArray(product.scentNotes?.topNotes)
          ? product.scentNotes.topNotes
          : product.scentNotes?.topNotes
            ? [product.scentNotes.topNotes]
            : [],
      },
      {
        name: "Middle",
        notes: Array.isArray(product.scentNotes?.middleNotes)
          ? product.scentNotes.middleNotes
          : product.scentNotes?.middleNotes
            ? [product.scentNotes.middleNotes]
            : [],
      },
      {
        name: "Base",
        notes: Array.isArray(product.scentNotes?.baseNotes)
          ? product.scentNotes.baseNotes
          : product.scentNotes?.baseNotes
            ? [product.scentNotes.baseNotes]
            : [],
      },
    ],
  };
}

interface ProductItemProps {
  product: AdaptedProduct;
  index: number;
  selectedAddress: AddressInfo | null;
  onSelectAddress: () => void;
  showConfetti: boolean;
  onConfettiComplete: () => void;
}

// 单个产品展示组件
const ProductItem = memo(
  ({ product, showConfetti, onConfettiComplete }: ProductItemProps) => {
    // 监听 showConfetti 变化，自动触发完成回调
    useEffect(() => {
      if (showConfetti) {
        const timer = setTimeout(() => {
          onConfettiComplete();
        }, 3000);
        return () => clearTimeout(timer);
      }
    }, [showConfetti, onConfettiComplete]);

    return (
      <View className="w-full h-screen bg-white overflow-hidden relative">
        {/* 礼花效果 - 只在当前产品显示 */}
        <Confetti show={showConfetti} />

        {/* 内容区域 */}
        <View
          className="w-full overflow-hidden"
          style={{
            height: "calc(100vh - 80px)",
            paddingTop: "80px",
            paddingBottom: "80px",
          }}
        >
          {/* 产品名称 */}
          <View className="text-center pt-2 px-8">
            <Text className="text-3xl font-bold text-black block">
              {product.name}
            </Text>
          </View>
          {/* 商品副标题 */}
          <View className="text-center pt-4">
            <Text className="text-sm mx-8 text-text-secondary block">
              {product.subtitle}
            </Text>
          </View>
          {/* 商品图片 */}
          <View className="w-full px-8 py-6">
            <View className="w-full aspect-square">
              <Image
                src={product.image}
                className="w-full h-full"
                mode="aspectFit"
                showMenuByLongpress={false}
              />
            </View>
          </View>

          {/* 香调信息 */}
          <View className="px-8 py-4">
            <View className="grid grid-cols-3 text-center">
              {/* Top */}
              <View className="flex flex-col items-center border-r border-solid border-gray-300">
                <Text className="text-xs text-gray-500 mb-3 block">Top</Text>
                <View className="flex flex-col items-center gap-1 px-2">
                  {product.notes[0].notes.map((note, noteIdx) => (
                    <Text
                      key={noteIdx}
                      className="text-sm text-black font-medium block"
                    >
                      {note}
                    </Text>
                  ))}
                </View>
              </View>

              {/* Middle */}
              <View className="flex flex-col items-center border-r border-solid border-gray-300">
                <Text className="text-xs text-gray-500 mb-3 block">Middle</Text>
                <View className="flex flex-col items-center gap-1 px-2">
                  {product.notes[1].notes.map((note, noteIdx) => (
                    <Text
                      key={noteIdx}
                      className="text-sm text-black font-medium block"
                    >
                      {note}
                    </Text>
                  ))}
                </View>
              </View>

              {/* Base */}
              <View className="flex flex-col items-center">
                <Text className="text-xs text-gray-500 mb-3 block">Base</Text>
                <View className="flex flex-col items-center gap-1 px-2">
                  {product.notes[2].notes.map((note, noteIdx) => (
                    <Text
                      key={noteIdx}
                      className="text-sm text-black font-medium block"
                    >
                      {note}
                    </Text>
                  ))}
                </View>
              </View>
            </View>
          </View>

          {/* 商品描述 */}
          <View className="px-8 py-4">
            <Text className="text-sm text-black leading-relaxed text-center block">
              {product.description}
            </Text>
          </View>

          {/* 标签 */}
          <View className="px-8 py-3 flex justify-center mb-6">
            <View className="flex flex-row flex-wrap gap-2 justify-center">
              {product.tags.map((tag, tagIdx) => (
                <View
                  key={tagIdx}
                  className="bg-gray-100 px-3 py-1 rounded-lg border border-solid border-gray-200"
                >
                  <Text className="text-gray-700 text-xs">{tag}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </View>
    );
  }
);

const FreeTrialPage = () => {
  const router = useRouter();
  const productIdParam = router.params?.productId;
  const isProductLocked = Boolean(productIdParam);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [products, setProducts] = useState<AdaptedProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [addressList, setAddressList] = useState<AddressInfo[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<AddressInfo | null>(
    null
  );
  const [showConfetti, setShowConfetti] = useState(false);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const { loadQrcodeFromCache, qrcodeId, scanQrcode } = useScanQrcode();
  const [showSwipeHint, setShowSwipeHint] = useState(false);
  const [freePerfumeInfo, setFreePerfumeInfo] =
    useState<FreePerfumeCountSummary | null>(null);

  const remainingFreeCount = freePerfumeInfo?.remainingCount ?? 0;
  const canUseFreeTrial =
    freePerfumeInfo == null
      ? true
      : freePerfumeInfo.canUse && freePerfumeInfo.remainingCount > 0;

  // 获取地址列表的函数
  const fetchAddressList = async () => {
    try {
      const addresses = await getAddressList(false);
      setAddressList(addresses || []);

      // 优先选择默认地址
      const defaultAddress = addresses?.find((addr) => addr.isDefault === "1");
      if (defaultAddress) {
        setSelectedAddress(defaultAddress);
      } else if (addresses && addresses.length > 0) {
        setSelectedAddress(addresses[0]);
      }
    } catch (error) {
      console.error("获取地址列表失败:", error);
    }
  };

  // 获取免费试香次数
  const fetchFreePerfumeCount = async () => {
    try {
      const summary = await getFreePerfumeCount(false);
      console.log("freePerfumeCount", summary);
      setFreePerfumeInfo(summary);
    } catch (error) {
      console.error("获取免费试香次数失败:", error);
    }
  };

  // 组件加载时从缓存加载二维码ID并获取地址列表
  useEffect(() => {
    loadQrcodeFromCache();
    fetchAddressList();
    fetchProducts();
    fetchFreePerfumeCount();
  }, []);

  // 首次进入页面时显示“上滑查看更多香水”提示（本地记录）
  useEffect(() => {
    if (isProductLocked) {
      setShowSwipeHint(false);
      return;
    }
    const STORAGE_KEY = "free_trial_swipe_hint_shown";
    try {
      const hasShown = Taro.getStorageSync(STORAGE_KEY);
      if (!hasShown) {
        setShowSwipeHint(true);
        Taro.setStorageSync(STORAGE_KEY, true);
      }
    } catch (error) {
      console.warn("读取/写入本地提示状态失败:", error);
      // 本地存储失败时，不影响正常使用，仅不记录展示状态
      setShowSwipeHint(true);
    }
  }, [isProductLocked]);

  // 选择地址
  const handleSelectAddress = () => {
    if (addressList.length === 0) {
      // 如果没有地址，跳转到添加地址页面
      Taro.navigateTo({
        url: "/packageB/address/addAddress?from=freeTrial",
      });
    } else {
      // 如果有地址，跳转到地址列表页面选择
      Taro.navigateTo({
        url: "/packageB/address/addressList?from=freeTrial",
      });
    }
  };

  async function fetchProducts() {
    try {
      setIsLoading(true);
      const productList = await getProductList(true);
      console.log("productList", productList);

      if (productList && productList.length > 0) {
        // 将 API 返回的数据转换为组件使用的格式
        const adaptedProducts = productList.map(adaptProductInfo);
        console.log("adaptedProducts", adaptedProducts);
        setProducts(adaptedProducts);
      } else {
        Taro.showToast({
          title: "暂无产品数据",
          icon: "none",
        });
      }
    } catch (error) {
      console.error("获取产品列表失败:", error);
      Taro.showToast({
        title: "加载产品失败",
        icon: "none",
      });
    } finally {
      setIsLoading(false);
    }
  }
  // 监听地址相关事件
  useEffect(() => {
    // 监听地址选择事件
    const handleAddressSelected = (address: AddressInfo) => {
      console.log("免费试香页：收到地址选择事件，地址:", address);
      setSelectedAddress(address);
    };

    // 监听地址添加事件
    const handleAddressAdded = () => {
      console.log("免费试香页：监听到地址添加事件");
      fetchAddressList();
    };

    // 监听地址编辑事件
    const handleAddressEdited = (updatedAddress: AddressInfo) => {
      console.log("免费试香页：监听到地址编辑事件");
      fetchAddressList();
      // 如果当前选中的地址被编辑了，更新选中状态
      if (selectedAddress && selectedAddress.id === updatedAddress.id) {
        setSelectedAddress(updatedAddress);
      }
    };

    // 监听地址删除事件
    const handleAddressDeleted = (deletedAddressId: string) => {
      console.log(
        "免费试香页：监听到地址删除事件，删除地址ID:",
        deletedAddressId
      );
      fetchAddressList();
      // 如果当前选中的地址被删除了，清空选择
      if (
        selectedAddress &&
        selectedAddress.id?.toString() === deletedAddressId
      ) {
        setSelectedAddress(null);
      }
    };

    // 添加事件监听
    Taro.eventCenter.on("addressSelected", handleAddressSelected);
    Taro.eventCenter.on("addressAdded", handleAddressAdded);
    Taro.eventCenter.on("addressEdited", handleAddressEdited);
    Taro.eventCenter.on("addressDeleted", handleAddressDeleted);

    return () => {
      // 清理事件监听
      Taro.eventCenter.off("addressSelected", handleAddressSelected);
      Taro.eventCenter.off("addressAdded", handleAddressAdded);
      Taro.eventCenter.off("addressEdited", handleAddressEdited);
      Taro.eventCenter.off("addressDeleted", handleAddressDeleted);
    };
  }, [selectedAddress]);

  // 页面加载时根据 URL 参数中的 productId 定位产品
  useEffect(() => {
    if (!isReady && products.length > 0) {
      // 从 URL 参数中获取 productId
      const productId = productIdParam;

      // 延迟一小段时间确保 Swiper 初始化完成
      const timer = setTimeout(() => {
        if (productId) {
          // 根据 productId 查找对应的产品索引
          const targetIndex = products.findIndex(
            (product) => product.id === productId || product.id?.toString() === productId
          );

          // 如果找到了对应的产品
          if (targetIndex !== -1) {
            setCurrentIndex(targetIndex);

            trackEvent("通过分享链接进入", {
              pagePath: "/packageA/free-trial/index",
              eventProperties: {
                product_id: productId,
                target_index: targetIndex,
                product_name: products[targetIndex]?.name,
              },
            });
          } else {
            console.warn("未找到对应的产品，productId:", productId);
          }
        }
        setIsReady(true);
      }, 300); // 延迟 300ms

      return () => clearTimeout(timer);
    }
  }, [productIdParam, products, isReady]);

  useShareAppMessage(() => {
    const currentProduct = products[currentIndex];
    return {
      title: `${currentProduct?.name} - ODE免费试香`,
      path: "/packageA/free-trial/index?productId=" + currentProduct?.id,
      imageUrl:
        currentProduct?.image ||
        "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/%E5%88%86%E4%BA%AB%E5%B0%81%E9%9D%A2/%E6%88%AA%E5%B1%8F2025-08-19%2011.51.06.png",
    };
  });

  const handleSwiperChange = (e) => {
    if (isProductLocked) {
      return;
    }
    console.log("正在滑动的",e.detail.current)
    const newIndex = e.detail.current;
    setCurrentIndex(newIndex);

    trackEvent("滑动产品", {
      pagePath: "/packageA/free-trial/index",
      eventProperties: {
        to_index: newIndex,
        from_index: currentIndex,
        from_product_name: products[currentIndex]?.name,
        product_name: products[newIndex]?.name,
        product_id: products[newIndex]?.id,
        // 以下字段会自动由 trackEvent 添加：
        // device_id, qrcode_id, app_session_id, activity_session_id, 
        // has_scanned_qrcode, device_info_complete
      },
    });
  };

  // 处理试香
  const handleTryIt = async () => {
    const currentProduct = products[currentIndex];
    if (!currentProduct) return;

    if (!canUseFreeTrial) {
      Taro.showToast({
        title: "今日免费次数已用完，请购买体验",
        icon: "none",
      });
      handleBuyNow();
      return;
    }

    Taro.vibrateShort();

    // 检查是否已扫码绑定设备
    if (!qrcodeId) {
      Taro.showToast({
        title: "请先扫码绑定设备",
        icon: "none",
      });

      // 唤起扫码
      scanQrcode(
        {
          pagePath: "/packageA/free-trial/index",
          elementId: "click_free_trial",
          eventProperties: {
            product_name: currentProduct.name,
            product_index: currentIndex,
          },
        },
        undefined,
        // 扫码成功回调 - 扫码成功后自动执行试香
        async () => {
          // 执行试香逻辑
          await executeTryIt();
        }
      );
      return;
    }

    // 如果有二维码ID，直接执行试香
    await executeTryIt();
  };

  // 执行试香的逻辑
  const executeTryIt = async () => {
    const currentProduct = products[currentIndex];
    if (!currentProduct) return;

    // 获取对应的喷口ID
    const nozzleId = PRODUCT_NOZZLE_MAP[currentIndex];

    if (!nozzleId) {
      Taro.showToast({
        title: "该产品暂不支持试香",
        icon: "none",
      });
      return;
    }

    try {
      await freeSpray(currentProduct.id);
      // 触发礼花效果
      setShowConfetti(true);

      // 追踪成功事件
      trackEvent("免费试香成功", {
        pagePath: "/packageA/free-trial/index",
        eventProperties: {
          product_name: currentProduct.name,
          product_index: currentIndex,
          nozzle_id: nozzleId,
          machine_id: qrcodeId,
        },
      });

      // 显示成功提示
      Taro.showToast({
        title: `试香成功`,
        icon: "success",
        duration: 2000,
      });

      setFreePerfumeInfo((prev) => {
        if (!prev) {
          return prev;
        }
        const nextRemaining = Math.max(prev.remainingCount - 1, 0);
        return {
          ...prev,
          usedCount: prev.usedCount + 1,
          remainingCount: nextRemaining,
          canUse: nextRemaining > 0 && prev.canUse,
        };
      });
    } catch (error) {
      console.error("免费试香失败:", error);

      // 追踪失败事件
      trackEvent("免费试香失败", {
        pagePath: "/packageA/free-trial/index",
        eventProperties: {
          product_name: currentProduct.name,
          product_index: currentIndex,
          nozzle_id: nozzleId,
          machine_id: qrcodeId,
          error: error instanceof Error ? error.message : "未知错误",
        },
      });

      Taro.showToast({
        title: error instanceof Error ? error.message : "试香失败",
        icon: "none",
        duration: 2000,
      });
    }
  };

  // 处理购买
  const handleBuyNow = () => {
    const currentProduct = products[currentIndex];
    if (!currentProduct) return;

    Taro.vibrateShort();
    trackEvent("点击购买", {
      pagePath: "/packageA/free-trial/index",
      eventProperties: {
        product_name: currentProduct.name,
        product_index: currentIndex,
      },
    });

    // 直接打开购买弹窗，不需要检查扫码
    setShowPurchaseModal(true);
  };

  // 礼花效果完成回调
  const handleConfettiComplete = () => {
    setShowConfetti(false);
  };

  function dismissSwipeHint() {
    setShowSwipeHint(false);
  }

  // 如果正在加载或没有产品数据，显示加载状态
  if (isLoading || products.length === 0) {
    return (
      <View className="w-full h-screen bg-white flex items-center justify-center">
        <Text className="text-gray-500 text-sm">加载中...</Text>
      </View>
    );
  }

  const currentProduct = products[currentIndex];

  return (
    <View className="w-full h-screen relative">
      {/* 加载状态 */}
      {!isReady && (
        <View className="absolute inset-0 z-50 bg-white flex items-center justify-center">
          <Text className="text-gray-500 text-sm">加载中...</Text>
        </View>
      )}

      {/* 垂直滑动的 Swiper */}
      <Swiper
        disableTouchmove={isProductLocked ? 'true' : 'false'}
        className="w-full"
        style={{ height: "calc(100vh - 80px)" }}
        vertical
        circular={!isProductLocked}
        current={currentIndex}
        onChange={handleSwiperChange}
        skipHiddenItemLayout
        disableTouch={isProductLocked}
      >
        {products.map((product, index) => (
          <SwiperItem key={product.id || index}>
            <ProductItem
              product={product}
              index={index}
              selectedAddress={selectedAddress}
              onSelectAddress={handleSelectAddress}
              showConfetti={showConfetti && index === currentIndex}
              onConfettiComplete={handleConfettiComplete}
            />
          </SwiperItem>
        ))}
      </Swiper>

      {/* 底部固定操作栏 - 固定在页面底部 */}
      <View
        className="absolute bottom-0 left-0 right-0 bg-white border-t border-solid border-gray-200 px-4 py-3 z-50"
        style={{ height: "80px" }}
      >
        <TabContain>
          <View className="flex flex-row gap-3 items-center">
            {/* 分享按钮 */}
            <TaroButton
              className="flex items-center justify-center w-12 h-12 rounded-full bg-white border border-solid border-gray-300 active:bg-gray-50"
              openType="share"
            >
              <Image src={share} className="w-5 h-5" mode="aspectFit" />
            </TaroButton>

            {/* 操作按钮 */}
            <View className="flex-1 flex flex-row gap-2">
              <View className="flex-1 flex flex-col gap-1">
                {
                  remainingFreeCount > 0 ? (
                    <Button
                      onClick={handleTryIt}
                      variant="outline"
                      size="md"
                      className={`w-full whitespace-nowrap h-12 rounded-full ${!canUseFreeTrial ? "opacity-60" : ""
                        }`}
                      disabled={!canUseFreeTrial}
                    >
                      免费试香 · <Text className="text-xs text-gray-500">剩{remainingFreeCount}次</Text>
                    </Button>
                  ) : (
                    <OnsiteTrialButton
                      productId={currentProduct.id}
                      productName={currentProduct.name}
                      productSubtitleOrDescription={
                        currentProduct.subtitle || currentProduct.description || ""
                      }
                      productImage={currentProduct.image}
                    />
                  )
                }
              </View>

              <Button
                variant="primary"
                className="flex-1 h-12 bg-black shadow-md rounded-full active:scale-95 transition-transform"
                onClick={handleBuyNow}
              >
                立即购买
              </Button>
            </View>
          </View>
        </TabContain>
      </View>

      {/* 购买弹窗 */}
      {currentProduct && (
        <ProductDetailModal
          productId={currentProduct.id}
          visible={showPurchaseModal}
          onClose={() => setShowPurchaseModal(false)}
          product={{
            id: currentProduct.id,
            name: currentProduct.name,
            price: parseFloat(currentProduct.price.replace("¥", "")) || 68,
            imageUrl: currentProduct.image,
            description: currentProduct.description,
          }}
          selectedAddress={selectedAddress}
          onSelectAddress={handleSelectAddress}
        />
      )}

      {/* 首次进入提示：上滑查看更多香水 */}
      {showSwipeHint && !isProductLocked && (
        <View
          className="absolute inset-0 z-50 bg-black/40 flex items-center justify-center"
          onClick={dismissSwipeHint}
          onTouchStart={dismissSwipeHint}
          onTouchMove={dismissSwipeHint}
          onTouchEnd={dismissSwipeHint}
        >
          <View className="px-6 py-4 rounded-2xl flex flex-col items-center gap-2">
            <Image
              style={{
                animation: "floatUpDown 1.5s ease-in-out infinite"
              }}
              src={promptIcon} className="w-20 animate-ping h-20 mb-1" mode="aspectFit" />
            <Text className="text-sm text-white block">上滑查看更多香水</Text>
            <Text className="text-xs text-gray-200 block">轻触任意位置关闭</Text>
          </View>
        </View>
      )}
    </View>
  );
};

export default memo(FreeTrialPage);
