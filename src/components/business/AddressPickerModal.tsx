import { View, Text, ScrollView } from '@tarojs/components'
import { CommonBottomSheet } from '../ui/BottomSheet'
import { Button } from '../ui/Button'

interface AddressOption {
  name: string
  address: string
  distance?: string
  type?: string
}

interface AddressPickerModalProps {
  visible: boolean
  addressOptions: AddressOption[]
  onClose: () => void
  onSelectAddress: (option: AddressOption) => void
}

export function AddressPickerModal({
  visible,
  addressOptions,
  onClose,
  onSelectAddress
}: AddressPickerModalProps) {
  return (
    <CommonBottomSheet
      visible={visible}
      title="选择地址"
      onClose={onClose}
      maskClosable={true}
    >
      {/* 地址列表 */}
      <ScrollView scrollY className="max-h-80">
        {addressOptions.map((option, index) => (
          <View
            key={index}
            className="py-4 border-b border-gray-100 active:bg-gray-50"
            onClick={() => onSelectAddress(option)}
          >
            <View className="flex items-start justify-between">
              <View className="flex-1">
                <Text className="text-sm block font-medium text-gray-900 mb-1">
                  {option.name}
                </Text>
                <Text className="text-xs text-gray-600 leading-relaxed">
                  {option.address}
                </Text>
              </View>
              {option.distance && (
                <Text className="text-xs text-gray-400 ml-2">
                  {option.distance}
                </Text>
              )}
            </View>
            {option.type === 'current' && (
              <View className="mt-2">
                <Text className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">
                  当前位置
                </Text>
              </View>
            )}
          </View>
        ))}
      </ScrollView>

      {/* 底部按钮 */}
      <View className="pt-4 border-t border-gray-200 mt-4">
        <Button
          size="lg"
          className="w-full"
          onClick={onClose}
        >
          取消
        </Button>
      </View>
    </CommonBottomSheet>
  )
}
