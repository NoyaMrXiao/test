import { FC, useEffect, useState } from "react";
import Taro from "@tarojs/taro";
import { View, Text } from "@tarojs/components";
import { Button } from "@/components";
import {
  changeLightEffect,
  experienceOrderCreate,
  getMachinePrice,
  getWechatPayParams,
} from "@/actions/api_ll";
import { trackEvent } from "@/actions/api";
import { IPrice } from "@/types/index_ll";
import { useScanQrcode } from "@/usehooks";

interface OnsiteTrialButtonProps {
  productId: string;
  productName: string;
  productSubtitleOrDescription: string;
  productImage: string;
  userResultRecordId?: string;
}

interface UseOnsiteTrialOptions {
  productId: string;
  productName: string;
  productSubtitleOrDescription: string;
  productImage: string;
  qrcodeId: string;
  userResultRecordId?: string;
}

interface UseOnsiteTrialResult {
  price: IPrice | null;
  handleTrial: () => Promise<void>;
}

export const OnsiteTrialButton: FC<OnsiteTrialButtonProps> = ({
  productId,
  productName,
  productSubtitleOrDescription,
  productImage,
  userResultRecordId,
}) => {
  const { qrcodeId, loadQrcodeFromCache } = useScanQrcode();

  const { price, handleTrial } = useOnsiteTrial({
    productId,
    productName,
    productSubtitleOrDescription,
    productImage,
    qrcodeId: qrcodeId || loadQrcodeFromCache() || "",
    userResultRecordId,
  });

  return (
    <Button
      className="flex-1 h-12 flex items-center justify-center"
      onClick={handleTrial}
      variant="outline"
    >
      <View className="flex flex-nowrap items-baseline gap-1 whitespace-nowrap">
        <Text className="text-base text-black font-bold whitespace-nowrap">
          现场试闻
        </Text>
        <Text className="text-base font-bold text-[#9B0000] whitespace-nowrap">
          ¥{price?.price ?? "--"}
        </Text>
      </View>
    </Button>
  );
};

function useOnsiteTrial({
  productId,
  productName,
  productSubtitleOrDescription,
  productImage,
  qrcodeId,
  userResultRecordId,
}: UseOnsiteTrialOptions): UseOnsiteTrialResult {
  const [price, setPrice] = useState<IPrice | null>(null);

  useEffect(() => {
    if (!qrcodeId) {
      return;
    }
    const loadPrice = async () => {
      try {
        const response = await getMachinePrice(qrcodeId, false);
        setPrice(response);
      } catch (error) {
        console.error("获取设备价格失败:", error);
      }
    };
    loadPrice();
  }, [qrcodeId]);

  async function handlePayment(orderId: string, orderType: "0" | "1" | "2") {
    if (!orderId) {
      return;
    }

    try {
      const wxPayParams = await getWechatPayParams(orderId, true);

      if (!wxPayParams) {
        throw new Error("获取支付参数失败");
      }

      const res = await Taro.requestPayment({
        timeStamp: wxPayParams.timeStamp,
        nonceStr: wxPayParams.nonceStr,
        package: wxPayParams.package,
        paySign: wxPayParams.paySign,
        signType: wxPayParams.signType as "RSA" | "MD5",
      });

      if (res.errMsg === "requestPayment:ok") {
        Taro.showToast({ title: "支付成功", icon: "success" });
        setTimeout(() => {
          if (orderType === "1") {
            Taro.navigateTo({
              url: `/packageB/order-detail/index?orderId=${orderId}`,
            });
          } else {
            const perfumeName = encodeURIComponent(productName || "");
            const description = encodeURIComponent(
              productSubtitleOrDescription || ""
            );
            const userResultRecordIdParam = encodeURIComponent(userResultRecordId || "");
            const imageUrl = encodeURIComponent(productImage || "");
            changeLightEffect(6);
            Taro.navigateTo({
              url: `/packageA/onsite-trial/index?orderId=${orderId}&perfumeName=${perfumeName}&description=${description}&imageUrl=${imageUrl}&productId=${productId}&userResultRecordId=${userResultRecordIdParam}`,
            });
          }
        }, 1000);
      }
    } catch (error: any) {
      console.error("支付失败:", error);

      if (
        error.errMsg?.includes("cancel") ||
        error.errMsg?.includes("requestPayment:fail cancel")
      ) {
        Taro.showToast({ title: "已取消支付", icon: "none" });
        setTimeout(() => {
          if (orderType === "1") {
            Taro.navigateTo({
              url: `/packageB/order-detail/index?orderId=${orderId}`,
            });
          }
        }, 100);
      }
    }
  }

  async function handleTrial() {
    trackEvent("点击现场试闻", {
      pagePath: "/packageB/product/index",
      eventProperties: {
        productId,
        productName,
        qrcodeId: qrcodeId || "",
        machinePrice: price?.price ?? "",
      },
    });

    try {
      const res = await experienceOrderCreate({
        productId,
      });
      if (res) {
        handlePayment(res.id, "0");
      }
    } catch (error) {
      console.error("创建订单失败:", error);
    }
  }

  return { price, handleTrial };
}

