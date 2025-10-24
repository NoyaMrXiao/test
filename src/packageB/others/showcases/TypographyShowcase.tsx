import { View, Text } from "@tarojs/components";
import { Typography } from "@/components/ui/Typography";

interface TypographyShowcaseProps {
  onBack: () => void;
}

export function TypographyShowcase({ onBack }: TypographyShowcaseProps) {
  return (
    <View className="min-h-screen bg-gray-50">
      {/* 返回按钮 */}
      <View className="px-6 pt-4 pb-2 bg-white">
        <View 
          className="inline-flex flex-row items-center gap-2 px-3 py-2 rounded-full bg-gray-50 active:bg-gray-100 transition-all"
          onClick={onBack}
        >
          <Text className="text-lg text-gray-700">‹</Text>
          <Text className="text-sm text-gray-700 font-medium">返回</Text>
        </View>
      </View>

      <View className="px-6 py-6 space-y-6">
        {/* 不同变体 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">📦 标题层级</Text>
          <View className="space-y-4">
            <View>
              <Typography variant="h1">H1 超大标题</Typography>
              <Text className="text-xs text-gray-400 mt-1 block">4xl / Bold</Text>
            </View>
            <View>
              <Typography variant="h2">H2 大标题</Typography>
              <Text className="text-xs text-gray-400 mt-1 block">3xl / Bold</Text>
            </View>
            <View>
              <Typography variant="h3">H3 中标题</Typography>
              <Text className="text-xs text-gray-400 mt-1 block">2xl / Bold</Text>
            </View>
            <View>
              <Typography variant="h4">H4 小标题</Typography>
              <Text className="text-xs text-gray-400 mt-1 block">xl / Bold</Text>
            </View>
          </View>
        </View>

        {/* 正文样式 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">📄 正文样式</Text>
          <View className="space-y-4">
            <View>
              <Typography variant="body1">Body1 - 这是标准正文，适合大多数内容展示场景</Typography>
              <Text className="text-xs text-gray-400 mt-1 block">base / Normal</Text>
            </View>
            <View>
              <Typography variant="body2">Body2 - 这是较小的正文，适合次要信息展示</Typography>
              <Text className="text-xs text-gray-400 mt-1 block">sm / Relaxed</Text>
            </View>
            <View>
              <Typography variant="caption">Caption - 这是说明文字，适合标注和备注</Typography>
              <Text className="text-xs text-gray-400 mt-1 block">xs / Normal</Text>
            </View>
          </View>
        </View>

        {/* 不同颜色 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">🎨 不同颜色</Text>
          <View className="space-y-3">
            <Typography variant="h4" color="primary">Primary 主要颜色</Typography>
            <Typography variant="h4" color="secondary">Secondary 次要颜色</Typography>
            <Typography variant="h4" color="neon">Neon 霓虹色</Typography>
            <Typography variant="h4" color="pink">Pink 粉色</Typography>
            <Typography variant="h4" color="green">Green 绿色</Typography>
            <View className="bg-gray-900 p-4 rounded-2xl">
              <Typography variant="h4" color="white">White 白色（深色背景）</Typography>
            </View>
          </View>
        </View>

        {/* 发光效果 */}
        <View className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-white block">✨ 发光效果</Text>
          <View className="space-y-4">
            <Typography variant="h3" color="neon" glow>霓虹发光文字</Typography>
            <Typography variant="h3" color="pink" glow>粉色发光文字</Typography>
            <Typography variant="h3" color="green" glow>绿色发光文字</Typography>
            <Typography variant="h3" color="white" glow>白色发光文字</Typography>
          </View>
        </View>

        {/* 组合使用 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">🎯 实际应用示例</Text>
          <View className="space-y-5">
            {/* 文章标题 */}
            <View>
              <Typography variant="h2" color="primary">香水的艺术</Typography>
              <Typography variant="caption" color="secondary">发布于 2025-10-24</Typography>
            </View>

            {/* 内容段落 */}
            <View className="space-y-3">
              <Typography variant="body1" color="primary">
                香水是一门精致的艺术，它能够唤起记忆、营造氛围，甚至改变心情。
              </Typography>
              <Typography variant="body2" color="secondary">
                每一瓶香水都蕴含着调香师的匠心独运，从前调到基调的层次变化，展现出独特的魅力。
              </Typography>
            </View>

            {/* 强调文字 */}
            <View className="bg-gradient-to-r from-purple-50 to-pink-50 p-5 rounded-2xl">
              <Typography variant="h4" color="neon" glow>限时优惠</Typography>
              <Typography variant="body2" color="primary" className="mt-2">
                全场香水8折起，立即选购您心仪的香氛
              </Typography>
            </View>
          </View>
        </View>

        {/* 响应式示例 */}
        <View className="bg-white rounded-3xl p-7 shadow-md">
          <Text className="text-xl font-bold mb-5 text-gray-900">📱 层级对比</Text>
          <View className="space-y-2">
            <Typography variant="h1">超大标题</Typography>
            <Typography variant="h2">大标题</Typography>
            <Typography variant="h3">中标题</Typography>
            <Typography variant="h4">小标题</Typography>
            <Typography variant="body1">标准正文</Typography>
            <Typography variant="body2">较小正文</Typography>
            <Typography variant="caption">说明文字</Typography>
          </View>
        </View>

        <View className="h-20" />
      </View>
    </View>
  );
}

