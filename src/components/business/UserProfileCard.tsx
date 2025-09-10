import { View, Text, Image } from '@tarojs/components'
import { navigateTo } from '@tarojs/taro'
import { edit } from '@/assets'

export interface UserInfo {
  name: string
  signature: string
  avatarUrl?: string
  level: number
}

export interface UserProfileCardProps {
  userInfo: UserInfo
  className?: string
}

export function UserProfileCard({ userInfo, className = '' }: UserProfileCardProps) {
  const handleSettingsClick = () => {
    navigateTo({ url: '/packageA/my/edit' })
  }

  return (
    <View className={`bg-bg-secondary rounded-xl p-6 border border-gray-200 shadow-sm ${className}`}>
      <View className="flex items-center gap-4">
        {/* 头像 */}
        <View className="relative">
          <View className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
            {userInfo.avatarUrl ? (
              <Image
                src={userInfo.avatarUrl}
                className="w-full h-full rounded-full"
                mode="aspectFill"
                style={{
                  objectFit: 'cover',
                  width: '100%',
                  height: '100%'
                }}
              />
            ) : (
              <Text className="text-white text-lg font-medium">
                {userInfo.name.charAt(0)}
              </Text>
            )}
          </View>
          {/* 等级徽章 */}
          <View className="absolute -bottom-1 -right-1 bg-amber-400 rounded-full px-2 py-0.5 min-w-6 h-6 flex items-center justify-center">
            <Text className="text-white text-xs font-bold">L{userInfo.level}</Text>
          </View>
        </View>

        {/* 用户信息 */}
        <View className="flex-1">
          <View className="flex items-center gap-2 mb-1">
            <Text className="text-xl font-semibold text-gray-900">{userInfo.name}</Text>
          </View>
          <Text className="text-gray-600 text-sm mb-2">{userInfo.signature}</Text>

          {/* 成就标签 */}
          <View className="flex gap-2">
            <View className="px-2 py-1 bg-gray-100 rounded-full">
              <Text className="text-gray-600 text-xs">香氛达人</Text>
            </View>
            <View className="px-2 py-1 bg-gray-100 rounded-full">
              <Text className="text-gray-600 text-xs">品味专家</Text>
            </View>
          </View>
        </View>

        {/* 编辑按钮 */}
        <View
          className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center active:bg-gray-200"
          onClick={handleSettingsClick}
        >
          <Image src={edit} className="w-4 h-4" mode="scaleToFill" />
        </View>
      </View>

    </View>
  )
} 