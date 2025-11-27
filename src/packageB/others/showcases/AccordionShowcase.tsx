import { View } from '@tarojs/components'
import { useState } from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/Accordion'
import { Typography } from '@/components/ui/Typography'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { CONTACT_INFO } from '@/data/config'

export function AccordionShowcase() {
  const [controlledKeys, setControlledKeys] = useState<string[]>(['item1'])

  return (
    <View className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 pb-20">
      {/* Header */}
      <View className="mb-6">
        <Typography variant="h1" className="text-center mb-2">
          Accordion 组件
        </Typography>
        <Typography variant="body2" color="secondary" className="text-center">
          手风琴折叠面板，支持单选和多选模式
        </Typography>
      </View>

      {/* 基础用法 */}
      <Typography variant="h3" className="mb-4">
        基础用法
      </Typography>
      
      <Typography variant="caption" color="secondary" className="mb-3 block">
        点击标题展开/折叠内容
      </Typography>

      <Accordion defaultActiveKeys={['1']} className="mb-6">
        <AccordionItem itemKey="1">
          <AccordionTrigger itemKey="1">
            什么是 Taro？
          </AccordionTrigger>
          <AccordionContent itemKey="1">
            <Typography variant="body2" color="secondary">
              Taro 是一个开放式跨端跨框架解决方案，支持使用 React/Vue/Nerv 等框架来开发微信/京东/百度/支付宝/字节跳动/QQ 小程序/H5/React Native 等应用。
            </Typography>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem itemKey="2">
          <AccordionTrigger itemKey="2">
            为什么选择 Taro？
          </AccordionTrigger>
          <AccordionContent itemKey="2">
            <Typography variant="body2" color="secondary">
              • 多端统一开发，一套代码多端运行
            </Typography>
            <Typography variant="body2" color="secondary">
              • 支持主流前端框架
            </Typography>
            <Typography variant="body2" color="secondary">
              • 完善的组件库和开发工具
            </Typography>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem itemKey="3">
          <AccordionTrigger itemKey="3">
            如何开始使用？
          </AccordionTrigger>
          <AccordionContent itemKey="3">
            <Typography variant="body2" color="secondary" className="mb-2">
              1. 安装 Taro CLI: npm install -g @tarojs/cli
            </Typography>
            <Typography variant="body2" color="secondary" className="mb-2">
              2. 创建项目: taro init myApp
            </Typography>
            <Typography variant="body2" color="secondary">
              3. 开始开发: npm run dev:weapp
            </Typography>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* 多选模式 */}
      <Typography variant="h3" className="mb-4">
        多选模式
      </Typography>
      
      <Typography variant="caption" color="secondary" className="mb-3 block">
        设置 multiple={'{true}'} 允许同时展开多个
      </Typography>

      <Accordion multiple defaultActiveKeys={['react', 'vue']} className="mb-6">
        <AccordionItem itemKey="react">
          <AccordionTrigger itemKey="react">
            <View className="flex items-center gap-2">
              <View className="text-2xl">⚛️</View>
              <View>React</View>
            </View>
          </AccordionTrigger>
          <AccordionContent itemKey="react">
            <Typography variant="body2" color="secondary">
              React 是由 Facebook 开发的用于构建用户界面的 JavaScript 库。它采用组件化开发模式，使用虚拟 DOM 提高性能。
            </Typography>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem itemKey="vue">
          <AccordionTrigger itemKey="vue">
            <View className="flex items-center gap-2">
              <View className="text-2xl">💚</View>
              <View>Vue</View>
            </View>
          </AccordionTrigger>
          <AccordionContent itemKey="vue">
            <Typography variant="body2" color="secondary">
              Vue 是一套用于构建用户界面的渐进式框架。它易于上手，同时也能够为复杂的单页应用提供驱动。
            </Typography>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem itemKey="angular">
          <AccordionTrigger itemKey="angular">
            <View className="flex items-center gap-2">
              <View className="text-2xl">🅰️</View>
              <View>Angular</View>
            </View>
          </AccordionTrigger>
          <AccordionContent itemKey="angular">
            <Typography variant="body2" color="secondary">
              Angular 是由 Google 开发的完整的前端框架，提供了开发现代 Web 应用所需的一切。
            </Typography>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* 受控模式 */}
      <Typography variant="h3" className="mb-4">
        受控模式
      </Typography>
      
      <Typography variant="caption" color="secondary" className="mb-3 block">
        当前展开: {controlledKeys.join(', ') || '无'}
      </Typography>

      <Accordion 
        activeKeys={controlledKeys} 
        onChange={setControlledKeys}
        className="mb-6"
      >
        <AccordionItem itemKey="item1">
          <AccordionTrigger itemKey="item1">
            选项一
          </AccordionTrigger>
          <AccordionContent itemKey="item1">
            <Typography variant="body2" color="secondary">
              这是选项一的内容。状态由外部控制。
            </Typography>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem itemKey="item2">
          <AccordionTrigger itemKey="item2">
            选项二
          </AccordionTrigger>
          <AccordionContent itemKey="item2">
            <Typography variant="body2" color="secondary">
              这是选项二的内容。
            </Typography>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem itemKey="item3">
          <AccordionTrigger itemKey="item3">
            选项三
          </AccordionTrigger>
          <AccordionContent itemKey="item3">
            <Typography variant="body2" color="secondary">
              这是选项三的内容。
            </Typography>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* 禁用状态 */}
      <Typography variant="h3" className="mb-4">
        禁用状态
      </Typography>

      <Accordion defaultActiveKeys={['enabled']} className="mb-6">
        <AccordionItem itemKey="enabled">
          <AccordionTrigger itemKey="enabled">
            可用选项
          </AccordionTrigger>
          <AccordionContent itemKey="enabled">
            <Typography variant="body2" color="secondary">
              这个选项是可用的，可以正常展开和折叠。
            </Typography>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem itemKey="disabled" disabled>
          <AccordionTrigger itemKey="disabled" disabled>
            禁用选项
          </AccordionTrigger>
          <AccordionContent itemKey="disabled">
            <Typography variant="body2" color="secondary">
              这个内容不会显示，因为选项被禁用了。
            </Typography>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* 带图标 */}
      <Typography variant="h3" className="mb-4">
        带图标
      </Typography>

      <Accordion className="mb-6">
        <AccordionItem itemKey="settings">
          <AccordionTrigger itemKey="settings" icon={<View className="text-xl">⚙️</View>}>
            系统设置
          </AccordionTrigger>
          <AccordionContent itemKey="settings">
            <View className="space-y-2">
              <Typography variant="body2" color="secondary">
                • 语言设置
              </Typography>
              <Typography variant="body2" color="secondary">
                • 主题设置
              </Typography>
              <Typography variant="body2" color="secondary">
                • 通知设置
              </Typography>
            </View>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem itemKey="account">
          <AccordionTrigger itemKey="account" icon={<View className="text-xl">👤</View>}>
            账号信息
          </AccordionTrigger>
          <AccordionContent itemKey="account">
            <View className="space-y-2">
              <Typography variant="body2" color="secondary">
                • 个人资料
              </Typography>
              <Typography variant="body2" color="secondary">
                • 安全设置
              </Typography>
              <Typography variant="body2" color="secondary">
                • 隐私设置
              </Typography>
            </View>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem itemKey="help">
          <AccordionTrigger itemKey="help" icon={<View className="text-xl">❓</View>}>
            帮助中心
          </AccordionTrigger>
          <AccordionContent itemKey="help">
            <View className="space-y-2">
              <Typography variant="body2" color="secondary">
                • 使用指南
              </Typography>
              <Typography variant="body2" color="secondary">
                • 常见问题
              </Typography>
              <Typography variant="body2" color="secondary">
                • 联系客服
              </Typography>
            </View>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* 实际应用 - FAQ */}
      <Typography variant="h3" className="mb-4">
        实际应用 - FAQ
      </Typography>

      <Accordion className="mb-6">
        {[
          {
            key: 'faq1',
            question: '如何修改个人资料？',
            answer: '进入"我的"页面，点击头像区域，即可编辑个人资料，包括昵称、头像、签名等信息。'
          },
          {
            key: 'faq2',
            question: '忘记密码怎么办？',
            answer: '点击登录页面的"忘记密码"链接，通过手机号或邮箱验证后，即可重置密码。'
          },
          {
            key: 'faq3',
            question: '如何联系客服？',
            answer: `您可以通过以下方式联系我们：\n1. 在线客服：工作日 9:00-18:00\n2. 客服电话：${CONTACT_INFO.PHONE}\n3. 邮箱：${CONTACT_INFO.EMAIL}`
          },
          {
            key: 'faq4',
            question: '支持哪些支付方式？',
            answer: '我们支持微信支付、支付宝、银联卡等多种支付方式，确保您的支付安全便捷。'
          }
        ].map((faq) => (
          <AccordionItem key={faq.key} itemKey={faq.key}>
            <AccordionTrigger itemKey={faq.key}>
              {faq.question}
            </AccordionTrigger>
            <AccordionContent itemKey={faq.key}>
              <Typography variant="body2" color="secondary" className="whitespace-pre-line">
                {faq.answer}
              </Typography>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {/* 实际应用 - 产品特性 */}
      <Typography variant="h3" className="mb-4">
        实际应用 - 产品特性
      </Typography>

      <Accordion multiple className="mb-6">
        {[
          {
            key: 'feature1',
            title: '跨端开发',
            badge: '核心',
            badgeVariant: 'primary' as const,
            content: '一套代码多端运行，支持微信小程序、H5、React Native 等多个平台。'
          },
          {
            key: 'feature2',
            title: '组件化',
            badge: '重要',
            badgeVariant: 'success' as const,
            content: '基于组件化开发模式，提高代码复用性和可维护性。'
          },
          {
            key: 'feature3',
            title: '性能优化',
            badge: '推荐',
            badgeVariant: 'warning' as const,
            content: '内置性能优化方案，包括虚拟列表、懒加载、预加载等。'
          },
          {
            key: 'feature4',
            title: '开发工具',
            badge: '实用',
            badgeVariant: 'secondary' as const,
            content: '提供完善的开发工具链，包括 CLI、调试工具、UI 组件库等。'
          }
        ].map((feature) => (
          <AccordionItem key={feature.key} itemKey={feature.key}>
            <AccordionTrigger itemKey={feature.key}>
              <View className="flex items-center gap-2">
                <View>{feature.title}</View>
                <Badge variant={feature.badgeVariant} size="sm">
                  {feature.badge}
                </Badge>
              </View>
            </AccordionTrigger>
            <AccordionContent itemKey={feature.key}>
              <Typography variant="body2" color="secondary">
                {feature.content}
              </Typography>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {/* API 说明 */}
      <Card className="mb-4" padding="lg" variant="glass">
        <Typography variant="h3" className="mb-4">
          组件 API
        </Typography>
        
        <View className="space-y-4">
          <View>
            <Typography variant="caption" className="font-semibold block mb-2">
              Accordion Props
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • defaultActiveKeys?: string[] - 默认展开项
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • activeKeys?: string[] - 受控展开项
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • multiple?: boolean - 是否多选模式
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • onChange?: (keys: string[]) =&gt; void
            </Typography>
          </View>

          <View>
            <Typography variant="caption" className="font-semibold block mb-2">
              AccordionItem Props
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • itemKey: string - 唯一标识
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • disabled?: boolean - 禁用状态
            </Typography>
          </View>

          <View>
            <Typography variant="caption" className="font-semibold block mb-2">
              AccordionTrigger Props
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • itemKey: string - 对应的 itemKey
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • disabled?: boolean - 禁用状态
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • icon?: ReactNode - 图标
            </Typography>
          </View>

          <View>
            <Typography variant="caption" className="font-semibold block mb-2">
              AccordionContent Props
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • itemKey: string - 对应的 itemKey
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
            • 🧩 Composable 设计 - 灵活的组件组合
          </Typography>
          <Typography variant="body2">
            • 🎯 单选/多选模式 - 满足不同场景需求
          </Typography>
          <Typography variant="body2">
            • 🔄 受控/非受控 - 灵活的状态管理
          </Typography>
          <Typography variant="body2">
            • ✨ 流畅动画 - 优雅的展开/折叠效果
          </Typography>
          <Typography variant="body2">
            • 🎨 SVG 图标 - 清晰锐利的箭头图标
          </Typography>
          <Typography variant="body2">
            • 🌈 视觉反馈 - 展开时高亮边框和背景
          </Typography>
          <Typography variant="body2">
            • 🎭 渐入动画 - 内容平滑向下展开
          </Typography>
          <Typography variant="body2">
            • ♿ 禁用支持 - 可禁用单个选项
          </Typography>
          <Typography variant="body2">
            • 📱 移动优化 - 适配小程序环境
          </Typography>
        </View>
      </Card>
    </View>
  )
}

