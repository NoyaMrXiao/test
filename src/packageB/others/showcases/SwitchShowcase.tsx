import { View } from '@tarojs/components'
import { useState } from 'react'
import { Switch } from '@/components/ui/Switch'
import { Card } from '@/components/ui/Card'
import { Typography } from '@/components/ui/Typography'

export function SwitchShowcase() {
  const [basicSwitch, setBasicSwitch] = useState(false)
  const [sizes, setSizes] = useState({
    sm: false,
    md: true,
    lg: false
  })
  const [variants, setVariants] = useState({
    default: true,
    primary: false,
    success: false,
    warning: false,
    danger: false
  })
  const [settings, setSettings] = useState({
    darkMode: true,
    notifications: false,
    autoSave: true,
    soundEffects: false
  })
  const [labelPositions, setLabelPositions] = useState({
    left: true,
    right: false
  })

  return (
    <View className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 pb-20">
      {/* Header */}
      <View className="mb-6">
        <Typography variant="h1" className="text-center mb-2">
          Switch 组件
        </Typography>
        <Typography variant="body2" color="secondary" className="text-center">
          优雅的开关切换组件，支持多种风格和尺寸
        </Typography>
      </View>

      {/* 基础用法 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          基础用法
        </Typography>
        
        <View className="space-y-4">
          <View className="flex items-center justify-between">
            <Typography variant="body1">基础开关</Typography>
            <Switch
              checked={basicSwitch}
              onChange={setBasicSwitch}
            />
          </View>

          <View className="flex items-center justify-between">
            <Typography variant="body1">默认开启</Typography>
            <Switch defaultChecked />
          </View>

          <View className="flex items-center justify-between">
            <Typography variant="body1">禁用状态</Typography>
            <Switch disabled />
          </View>

          <View className="flex items-center justify-between">
            <Typography variant="body1">禁用且开启</Typography>
            <Switch checked disabled />
          </View>
        </View>
      </Card>

      {/* 尺寸变体 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          尺寸变体
        </Typography>
        
        <View className="space-y-4">
          <View className="flex items-center justify-between">
            <Typography variant="body2">小尺寸 (sm)</Typography>
            <Switch
              size="sm"
              checked={sizes.sm}
              onChange={(checked) => setSizes({ ...sizes, sm: checked })}
            />
          </View>

          <View className="flex items-center justify-between">
            <Typography variant="body1">中尺寸 (md)</Typography>
            <Switch
              size="md"
              checked={sizes.md}
              onChange={(checked) => setSizes({ ...sizes, md: checked })}
            />
          </View>

          <View className="flex items-center justify-between">
            <Typography variant="h4">大尺寸 (lg)</Typography>
            <Switch
              size="lg"
              checked={sizes.lg}
              onChange={(checked) => setSizes({ ...sizes, lg: checked })}
            />
          </View>
        </View>
      </Card>

      {/* 颜色主题 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          颜色主题
        </Typography>
        
        <View className="space-y-4">
          <View className="flex items-center justify-between">
            <View>
              <Typography variant="body1" className="mb-1">默认 (Default)</Typography>
              <Typography variant="caption" color="secondary">微信默认绿色</Typography>
            </View>
            <Switch
              variant="default"
              checked={variants.default}
              onChange={(checked) => setVariants({ ...variants, default: checked })}
            />
          </View>

          <View className="flex items-center justify-between">
            <View>
              <Typography variant="body1" className="mb-1">主色调 (Primary)</Typography>
              <Typography variant="caption" color="secondary">蓝色主题</Typography>
            </View>
            <Switch
              variant="primary"
              checked={variants.primary}
              onChange={(checked) => setVariants({ ...variants, primary: checked })}
            />
          </View>

          <View className="flex items-center justify-between">
            <View>
              <Typography variant="body1" className="mb-1">成功 (Success)</Typography>
              <Typography variant="caption" color="secondary">翠绿色主题</Typography>
            </View>
            <Switch
              variant="success"
              checked={variants.success}
              onChange={(checked) => setVariants({ ...variants, success: checked })}
            />
          </View>

          <View className="flex items-center justify-between">
            <View>
              <Typography variant="body1" className="mb-1">警告 (Warning)</Typography>
              <Typography variant="caption" color="secondary">橙色主题</Typography>
            </View>
            <Switch
              variant="warning"
              checked={variants.warning}
              onChange={(checked) => setVariants({ ...variants, warning: checked })}
            />
          </View>

          <View className="flex items-center justify-between">
            <View>
              <Typography variant="body1" className="mb-1">危险 (Danger)</Typography>
              <Typography variant="caption" color="secondary">红色主题</Typography>
            </View>
            <Switch
              variant="danger"
              checked={variants.danger}
              onChange={(checked) => setVariants({ ...variants, danger: checked })}
            />
          </View>
        </View>
      </Card>

      {/* 带标签和描述 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          带标签和描述
        </Typography>
        
        <View className="space-y-4">
          <Switch
            label="标签在右侧"
            description="这是一段描述文字"
            checked={labelPositions.right}
            onChange={(checked) => setLabelPositions({ ...labelPositions, right: checked })}
            labelPosition="right"
            variant="primary"
          />

          <Switch
            label="标签在左侧"
            description="描述文字支持换行显示更多信息"
            checked={labelPositions.left}
            onChange={(checked) => setLabelPositions({ ...labelPositions, left: checked })}
            labelPosition="left"
            variant="success"
          />
        </View>
      </Card>

      {/* 自定义内容 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          自定义标签内容
        </Typography>
        
        <View className="space-y-4">
          <Switch checked variant="success" labelPosition="left">
            <View>
              <Typography variant="body1" className="font-semibold mb-1">
                深色模式
              </Typography>
              <Typography variant="caption" color="secondary">
                保护您的眼睛，在低光环境下更舒适
              </Typography>
            </View>
          </Switch>

          <Switch checked={false} variant="primary" labelPosition="left">
            <View>
              <Typography variant="body1" className="font-semibold mb-1">
                接收通知
              </Typography>
              <Typography variant="caption" color="secondary">
                及时获取重要消息和更新提醒
              </Typography>
            </View>
          </Switch>
        </View>
      </Card>

      {/* 实际应用场景 - 设置面板 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          设置面板
        </Typography>
        
        <View className="space-y-3">
          <Switch
            label="深色模式"
            description="开启后界面将使用深色主题"
            variant="primary"
            checked={settings.darkMode}
            onChange={(checked) => setSettings({ ...settings, darkMode: checked })}
            labelPosition="left"
          />

          <Switch
            label="推送通知"
            description="允许应用向您推送消息通知"
            variant="success"
            checked={settings.notifications}
            onChange={(checked) => setSettings({ ...settings, notifications: checked })}
            labelPosition="left"
          />

          <Switch
            label="自动保存"
            description="编辑内容时自动保存草稿"
            variant="warning"
            checked={settings.autoSave}
            onChange={(checked) => setSettings({ ...settings, autoSave: checked })}
            labelPosition="left"
          />

          <Switch
            label="音效"
            description="开启应用交互音效"
            variant="default"
            checked={settings.soundEffects}
            onChange={(checked) => setSettings({ ...settings, soundEffects: checked })}
            labelPosition="left"
          />
        </View>

        <View className="mt-4 pt-4 border-solid border-t border-gray-200">
          <Typography variant="caption" color="secondary">
            已启用 {Object.values(settings).filter(Boolean).length} 项功能
          </Typography>
        </View>
      </Card>

      {/* 自定义颜色 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          自定义颜色
        </Typography>
        
        <View className="space-y-4">
          <View className="flex items-center justify-between">
            <Typography variant="body1">紫色主题</Typography>
            <Switch checked color="#8b5cf6" />
          </View>
          
          <View className="flex items-center justify-between">
            <Typography variant="body1">粉色主题</Typography>
            <Switch checked color="#ec4899" />
          </View>
          
          <View className="flex items-center justify-between">
            <Typography variant="body1">青色主题</Typography>
            <Switch checked color="#06b6d4" />
          </View>
        </View>
      </Card>

      {/* 组合使用 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          多尺寸组合
        </Typography>
        
        <View className="flex items-center justify-between gap-4">
          <Switch size="sm" checked variant="primary" />
          <Switch size="sm" checked variant="success" />
          <Switch size="md" checked variant="warning" />
          <Switch size="md" checked variant="danger" />
          <Switch size="lg" checked variant="primary" />
          <Switch size="lg" checked variant="default" />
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
              Switch Props
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • checked?: boolean - 受控状态
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • defaultChecked?: boolean - 默认选中
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • onChange?: (checked: boolean) =&gt; void
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger'
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • size?: 'sm' | 'md' | 'lg'
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • disabled?: boolean
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • label?: string
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • description?: string
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • labelPosition?: 'left' | 'right'
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • color?: string - 自定义颜色
            </Typography>
          </View>
        </View>
      </Card>

      {/* 设计特点 */}
      <Card padding="lg" variant="premium">
        <Typography variant="h3" className="mb-4">
          ✨ 设计特点
        </Typography>
        
        <View className="space-y-2">
          <Typography variant="body2">
            • 🎨 5种颜色主题 - default/primary/success/warning/danger
          </Typography>
          <Typography variant="body2">
            • 📏 3种尺寸 - sm/md/lg
          </Typography>
          <Typography variant="body2">
            • 🔧 基于原生 - 使用 Taro Switch 组件，性能更优
          </Typography>
          <Typography variant="body2">
            • 🎯 灵活布局 - 支持左右标签位置
          </Typography>
          <Typography variant="body2">
            • 📝 描述文本 - 支持 description 属性
          </Typography>
          <Typography variant="body2">
            • 🔄 受控/非受控 - 灵活的状态管理
          </Typography>
          <Typography variant="body2">
            • 🎨 自定义颜色 - 支持任意颜色值
          </Typography>
        </View>
      </Card>
    </View>
  )
}

