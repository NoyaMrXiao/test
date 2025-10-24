import { View } from '@tarojs/components'
import { useState } from 'react'
import { Checkbox } from '@/components/ui/Checkbox'
import { Card } from '@/components/ui/Card'
import { Typography } from '@/components/ui/Typography'
import { Button } from '@/components/ui/Button'

export function CheckboxShowcase() {
  const [basicChecked, setBasicChecked] = useState(false)
  const [sizes, setSizes] = useState({
    sm: false,
    md: true,
    lg: false
  })
  const [colors, setColors] = useState({
    primary: true,
    success: false,
    warning: false,
    premium: false
  })
  const [variants, setVariants] = useState({
    default: true,
    rounded: false,
    circle: false
  })
  const [features, setFeatures] = useState(['dark-mode', 'notifications'])
  const [agreement, setAgreement] = useState(false)

  return (
    <View className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 pb-20">
      {/* Header */}
      <View className="mb-6">
        <Typography variant="h1" className="text-center mb-2">
          Checkbox 组件
        </Typography>
        <Typography variant="body2" color="secondary" className="text-center">
          基于 Composable 设计模式的通用复选框组件
        </Typography>
      </View>

      {/* 基础用法 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          基础用法
        </Typography>
        
        <View className="space-y-4">
          <Checkbox
            checked={basicChecked}
            onCheckedChange={setBasicChecked}
          >
            <Checkbox.Indicator />
            <Checkbox.Label>基础复选框</Checkbox.Label>
          </Checkbox>

          <Checkbox defaultChecked>
            <Checkbox.Indicator />
            <Checkbox.Label>默认选中</Checkbox.Label>
          </Checkbox>

          <Checkbox disabled>
            <Checkbox.Indicator />
            <Checkbox.Label>禁用状态</Checkbox.Label>
          </Checkbox>

          <Checkbox defaultChecked disabled>
            <Checkbox.Indicator />
            <Checkbox.Label>禁用且选中</Checkbox.Label>
          </Checkbox>
        </View>
      </Card>

      {/* 尺寸变体 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          尺寸变体
        </Typography>
        
        <View className="space-y-4">
          <Checkbox
            checked={sizes.sm}
            onCheckedChange={(checked) => setSizes({ ...sizes, sm: checked })}
          >
            <Checkbox.Indicator size="sm" />
            <Checkbox.Label size="sm">小尺寸 (sm)</Checkbox.Label>
          </Checkbox>

          <Checkbox
            checked={sizes.md}
            onCheckedChange={(checked) => setSizes({ ...sizes, md: checked })}
          >
            <Checkbox.Indicator size="md" />
            <Checkbox.Label size="md">中尺寸 (md)</Checkbox.Label>
          </Checkbox>

          <Checkbox
            checked={sizes.lg}
            onCheckedChange={(checked) => setSizes({ ...sizes, lg: checked })}
          >
            <Checkbox.Indicator size="lg" />
            <Checkbox.Label size="lg">大尺寸 (lg)</Checkbox.Label>
          </Checkbox>
        </View>
      </Card>

      {/* 颜色主题 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          颜色主题
        </Typography>
        
        <View className="space-y-4">
          <Checkbox
            checked={colors.primary}
            onCheckedChange={(checked) => setColors({ ...colors, primary: checked })}
          >
            <Checkbox.Indicator color="primary" />
            <Checkbox.Label>主色调 (Primary)</Checkbox.Label>
          </Checkbox>

          <Checkbox
            checked={colors.success}
            onCheckedChange={(checked) => setColors({ ...colors, success: checked })}
          >
            <Checkbox.Indicator color="success" />
            <Checkbox.Label>成功色 (Success)</Checkbox.Label>
          </Checkbox>

          <Checkbox
            checked={colors.warning}
            onCheckedChange={(checked) => setColors({ ...colors, warning: checked })}
          >
            <Checkbox.Indicator color="warning" />
            <Checkbox.Label>警告色 (Warning)</Checkbox.Label>
          </Checkbox>

          <Checkbox
            checked={colors.premium}
            onCheckedChange={(checked) => setColors({ ...colors, premium: checked })}
          >
            <Checkbox.Indicator color="premium" />
            <Checkbox.Label>高级渐变 (Premium)</Checkbox.Label>
          </Checkbox>
        </View>
      </Card>

      {/* 形状变体 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          形状变体
        </Typography>
        
        <View className="space-y-4">
          <Checkbox
            checked={variants.default}
            onCheckedChange={(checked) => setVariants({ ...variants, default: checked })}
          >
            <Checkbox.Indicator variant="default" color="primary" />
            <Checkbox.Label>默认圆角</Checkbox.Label>
          </Checkbox>

          <Checkbox
            checked={variants.rounded}
            onCheckedChange={(checked) => setVariants({ ...variants, rounded: checked })}
          >
            <Checkbox.Indicator variant="rounded" color="success" />
            <Checkbox.Label>中等圆角</Checkbox.Label>
          </Checkbox>

          <Checkbox
            checked={variants.circle}
            onCheckedChange={(checked) => setVariants({ ...variants, circle: checked })}
          >
            <Checkbox.Indicator variant="circle" color="premium" />
            <Checkbox.Label>圆形</Checkbox.Label>
          </Checkbox>
        </View>
      </Card>

      {/* 带描述文本 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          带描述文本
        </Typography>
        
        <View className="space-y-4">
          <Checkbox defaultChecked>
            <Checkbox.Indicator color="primary" />
            <View className="flex-1">
              <Checkbox.Label>接收邮件通知</Checkbox.Label>
              <Checkbox.Description>
                我们将向您发送产品更新、优惠信息和其他营销内容
              </Checkbox.Description>
            </View>
          </Checkbox>

          <Checkbox defaultChecked>
            <Checkbox.Indicator color="success" />
            <View className="flex-1">
              <Checkbox.Label>启用双重认证</Checkbox.Label>
              <Checkbox.Description>
                为您的账户添加额外的安全保护层
              </Checkbox.Description>
            </View>
          </Checkbox>

          <Checkbox>
            <Checkbox.Indicator color="warning" />
            <View className="flex-1">
              <Checkbox.Label>自动备份</Checkbox.Label>
              <Checkbox.Description>
                每天自动备份您的数据到云端（需要额外存储空间）
              </Checkbox.Description>
            </View>
          </Checkbox>
        </View>
      </Card>

      {/* 实际应用场景 - 功能选择 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          功能设置面板
        </Typography>
        
        <View className="space-y-4">
          {[
            { id: 'dark-mode', label: '深色模式', desc: '自动切换到深色主题以减少眼睛疲劳' },
            { id: 'notifications', label: '推送通知', desc: '接收实时消息和更新提醒' },
            { id: 'analytics', label: '数据分析', desc: '帮助我们改进产品体验' },
            { id: 'offline-mode', label: '离线模式', desc: '允许在无网络时访问已下载的内容' }
          ].map((feature) => (
            <Checkbox
              key={feature.id}
              checked={features.includes(feature.id)}
              onCheckedChange={(checked) => {
                setFeatures(
                  checked
                    ? [...features, feature.id]
                    : features.filter((f) => f !== feature.id)
                )
              }}
            >
              <Checkbox.Indicator color="primary" size="md" />
              <View className="flex-1">
                <Checkbox.Label>{feature.label}</Checkbox.Label>
                <Checkbox.Description>{feature.desc}</Checkbox.Description>
              </View>
            </Checkbox>
          ))}
        </View>

        <View className="mt-4 pt-4 border-solid border-t border-gray-200">
          <Typography variant="caption" color="secondary">
            已选择 {features.length} 项功能
          </Typography>
        </View>
      </Card>

      {/* 协议同意场景 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          用户协议
        </Typography>
        
        <View className="bg-gray-50 p-4 rounded-lg mb-4">
          <Typography variant="body2" color="secondary">
            这是一段用户协议示例文本。通过勾选下方复选框，您同意我们的服务条款和隐私政策。
            我们承诺保护您的隐私并提供优质的服务体验...
          </Typography>
        </View>

        <Checkbox
          checked={agreement}
          onCheckedChange={setAgreement}
        >
          <Checkbox.Indicator color="premium" variant="rounded" />
          <View className="flex-1">
            <Checkbox.Label>
              我已阅读并同意《用户协议》和《隐私政策》
            </Checkbox.Label>
          </View>
        </Checkbox>

        <View className="mt-4">
          <Button
            variant={agreement ? 'primary' : 'outline'}
            fullWidth
            disabled={!agreement}
          >
            {agreement ? '继续注册' : '请先同意协议'}
          </Button>
        </View>
      </Card>

      {/* 组合示例 - 多列布局 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          多选标签组
        </Typography>
        
        <View className="grid grid-cols-2 gap-3">
          {['React', 'Vue', 'Angular', 'Svelte', 'Next.js', 'Nuxt.js'].map((tech) => (
            <Checkbox key={tech} defaultChecked={tech === 'React'}>
              <Checkbox.Indicator size="sm" color="primary" variant="rounded" />
              <Checkbox.Label size="sm">{tech}</Checkbox.Label>
            </Checkbox>
          ))}
        </View>
      </Card>

      {/* API 说明 */}
      <Card className="mb-4" padding="lg" variant="glass">
        <Typography variant="h3" className="mb-4">
          组件 API
        </Typography>
        
        <View className="space-y-3">
          <View>
            <Typography variant="caption" className="font-semibold block mb-1">
              Checkbox (Root)
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • checked?: boolean - 受控状态
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • defaultChecked?: boolean - 默认选中状态
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • disabled?: boolean - 禁用状态
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • onCheckedChange?: (checked: boolean) =&gt; void
            </Typography>
          </View>

          <View>
            <Typography variant="caption" className="font-semibold block mb-1">
              Checkbox.Indicator
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • variant?: 'default' | 'rounded' | 'circle'
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • size?: 'sm' | 'md' | 'lg'
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • color?: 'primary' | 'success' | 'warning' | 'premium'
            </Typography>
          </View>

          <View>
            <Typography variant="caption" className="font-semibold block mb-1">
              Checkbox.Label
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • size?: 'sm' | 'md' | 'lg'
            </Typography>
          </View>

          <View>
            <Typography variant="caption" className="font-semibold block mb-1">
              Checkbox.Description
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              用于显示辅助说明文本
            </Typography>
          </View>
        </View>
      </Card>

      {/* 设计特点 */}
      <Card padding="lg" variant="premium">
        <Typography variant="h3" className="mb-4">
          ✨ Composable 设计模式特点
        </Typography>
        
        <View className="space-y-2">
          <Typography variant="body2">
            • 🧩 组合式架构 - 通过子组件自由组合
          </Typography>
          <Typography variant="body2">
            • 🎨 高度可定制 - 支持多种尺寸、颜色和形状
          </Typography>
          <Typography variant="body2">
            • ♿ 无障碍友好 - 遵循最佳实践
          </Typography>
          <Typography variant="body2">
            • 📱 移动端优化 - 触摸友好的交互体验
          </Typography>
          <Typography variant="body2">
            • 🔄 受控/非受控 - 灵活的状态管理方式
          </Typography>
          <Typography variant="body2">
            • 💎 参考 shadcn/ui - 遵循现代设计规范
          </Typography>
        </View>
      </Card>
    </View>
  )
}

