import { View, Text, Image } from '@tarojs/components'
import { CommonBottomSheet } from '../ui/BottomSheet'
import { Button } from '../ui/Button'

interface ShareModalProps {
  visible: boolean
  onClose: () => void
  onGenerateImage: () => void
  onSaveToAlbum: () => void
  onShareToWechat: () => void
  shareImageUrl?: string
  isGeneratingImage?: boolean
  recipeName: string
}

export function ShareModal({
  visible,
  onClose,
  onGenerateImage,
  onSaveToAlbum,
  onShareToWechat,
  shareImageUrl,
  isGeneratingImage = false,
}: ShareModalProps) {
  return (
    <CommonBottomSheet
      visible={visible}
      title="📤 分享给好友"
      onClose={onClose}
      maskClosable={true}
    >
      {/* 分享说明 */}
      <Text className="text-sm text-gray-500 mb-6 text-center">生成精美分享图片</Text>

      {/* 分享奖励信息 */}
      <View className="bg-orange-50 rounded-2xl p-4 mb-6 border border-orange-100">
        <Text className="text-base font-medium text-orange-900 mb-2 text-center">🎁 分享奖励</Text>
        <View className="space-y-1">
          <Text className="text-sm text-orange-800">• 好友获得免费喷香体验一次</Text>
          <Text className="text-sm text-orange-800">• 你获得下次体验5折优惠券</Text>
        </View>
      </View>

      {/* 分享图片预览 */}
      {shareImageUrl && (
        <View className="mb-6">
          <Text className="text-sm text-gray-600 mb-3 text-center">分享图片预览</Text>
          <View className="flex justify-center">
            <View className="w-48 h-64 bg-gray-100 rounded-2xl overflow-hidden shadow-lg">
              <Image
                src={shareImageUrl}
                className="w-full h-full object-cover"
                mode="aspectFill"
              />
            </View>
          </View>
        </View>
      )}

      {/* 操作按钮 */}
      <View className="space-y-3 pb-4">
        {!shareImageUrl ? (
          <Button
            onClick={onGenerateImage}
            variant="primary"
            className="w-full"
            disabled={isGeneratingImage}
          >
            {isGeneratingImage ? '正在生成图片...' : '🎨 生成分享图片'}
          </Button>
        ) : (
          <View className="space-y-3">
            <View className="grid grid-cols-2 gap-3">
              <Button
                onClick={onSaveToAlbum}
                variant="outline"
                size="md"
              >
                📱 保存相册
              </Button>
              <Button
                onClick={onShareToWechat}
                variant="primary"
                size="md"
              >
                💬 微信分享
              </Button>
            </View>

            <Button
              onClick={onGenerateImage}
              variant="secondary"
              size="md"
              className="w-full"
              disabled={isGeneratingImage}
            >
              🔄 重新生成
            </Button>
          </View>
        )}

        <Button
          onClick={onClose}
          variant="outline"
          size="md"
          className="w-full"
        >
          取消
        </Button>
      </View>
    </CommonBottomSheet>
  )
} 