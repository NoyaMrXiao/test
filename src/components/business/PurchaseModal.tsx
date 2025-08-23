import { View, Text, Image } from '@tarojs/components'
import { CommonBottomSheet } from '../ui/BottomSheet'
import { Button } from '../ui/Button'
import { imgUrl } from '@/data'

interface SprayInfo {
  recipeName: string
  orderId: string
}

interface PurchaseModalProps {
  visible: boolean
  sprayInfo: SprayInfo
  onClose: () => void
  onConfirmPurchase: () => void
}

export function   PurchaseModal({
  visible,
  sprayInfo,
  onClose,
  onConfirmPurchase
}: PurchaseModalProps) {
  return (
    <CommonBottomSheet
      visible={visible}
      title="购买同款香水"
      onClose={onClose}
      maskClosable={true}
    >
      {/* 产品名称 */}
      <View className="bg-blue-50 rounded-2xl w-auto px-4 py-3 mb-6">
        <Text className="text-blue-600 font-bold text-lg text-center">{sprayInfo.recipeName}</Text>
      </View>

      {/* 产品信息左右布局 */}
      <View className="flex items-start gap-4 mb-6">
        {/* 左侧产品图片 */}
        <View className="flex-shrink-0">
          <View className="w-24 h-24 rounded-2xl shadow-sm flex items-center justify-center">
            <Image
              src={imgUrl.buy}
              className="w-24 h-24 object-contain"
              mode="aspectFit"
            />
          </View>
        </View>

        {/* 右侧产品特色 */}
        <View className="flex-1">
          <View className="space-y-3">
            <View className="flex items-center gap-2">
              <Text className="text-blue-500">✨</Text>
              <Text className="text-sm text-gray-700">专属定制配方，独一无二</Text>
            </View>
            <View className="flex items-center gap-2">
              <Text className="text-pink-500">🌸</Text>
              <Text className="text-sm text-gray-700">持久留香8-12小时</Text>
            </View>
            <View className="flex items-center gap-2">
              <Text className="text-amber-500">📦</Text>
              <Text className="text-sm text-gray-700">50ml 精装瓶，随身携带</Text>
            </View>
          </View>
        </View>
      </View>

      {/* 操作按钮 */}
      <View className="pb-4">
        <Button
          onClick={onConfirmPurchase}
          variant="fragrance"
          size="md"
          className="w-full mb-1"
        >
          去购买
        </Button>

        <Button
          onClick={onClose}
          variant="secondary"
          size="md"
          className="w-full"
        >
          稍后再说
        </Button>
      </View>
    </CommonBottomSheet>
  )
} 