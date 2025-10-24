import { View } from '@tarojs/components'
import { useState } from 'react'
import { SwipeAction, SwipeActionButton } from '@/components/ui/SwipeAction'
import { Card } from '@/components/ui/Card'
import { Typography } from '@/components/ui/Typography'
import Taro from '@tarojs/taro'

export function SwipeActionShowcase() {
  const [message, setMessage] = useState('')

  // 基础操作
  const basicActions: SwipeActionButton[] = [
    {
      text: '删除',
      color: 'danger',
      onClick: () => {
        setMessage('点击了删除')
        Taro.showToast({ title: '删除', icon: 'none' })
      }
    }
  ]

  // 多个操作
  const multipleActions: SwipeActionButton[] = [
    {
      text: '收藏',
      color: 'warning',
      onClick: () => {
        setMessage('点击了收藏')
        Taro.showToast({ title: '已收藏', icon: 'success' })
      }
    },
    {
      text: '删除',
      color: 'danger',
      onClick: () => {
        setMessage('点击了删除')
        Taro.showToast({ title: '已删除', icon: 'success' })
      }
    }
  ]

  // 三个操作
  const threeActions: SwipeActionButton[] = [
    {
      text: '标记',
      color: 'primary',
      onClick: () => {
        setMessage('点击了标记')
        Taro.showToast({ title: '已标记', icon: 'none' })
      }
    },
    {
      text: '置顶',
      color: 'success',
      onClick: () => {
        setMessage('点击了置顶')
        Taro.showToast({ title: '已置顶', icon: 'none' })
      }
    },
    {
      text: '删除',
      color: 'danger',
      onClick: () => {
        setMessage('点击了删除')
        Taro.showToast({ title: '已删除', icon: 'none' })
      }
    }
  ]

  // 自定义颜色
  const customColorActions: SwipeActionButton[] = [
    {
      text: '编辑',
      backgroundColor: '#8b5cf6',
      onClick: () => {
        setMessage('点击了编辑')
        Taro.showToast({ title: '编辑', icon: 'none' })
      }
    },
    {
      text: '分享',
      backgroundColor: '#06b6d4',
      onClick: () => {
        setMessage('点击了分享')
        Taro.showToast({ title: '分享', icon: 'none' })
      }
    },
    {
      text: '删除',
      backgroundColor: '#ef4444',
      onClick: () => {
        setMessage('点击了删除')
        Taro.showToast({ title: '删除', icon: 'none' })
      }
    }
  ]

  // 聊天列表场景
  const chatActions: SwipeActionButton[] = [
    {
      text: '置顶',
      color: 'warning',
      onClick: () => Taro.showToast({ title: '已置顶', icon: 'none' })
    },
    {
      text: '删除',
      color: 'danger',
      onClick: () => Taro.showToast({ title: '已删除', icon: 'success' })
    }
  ]

  const [conversations] = useState([
    { id: 1, name: '张三', message: '晚上一起吃饭吗？', time: '18:30', unread: 2 },
    { id: 2, name: '李四', message: '周末去爬山', time: '17:20', unread: 0 },
    { id: 3, name: '王五', message: '文件已发送', time: '16:45', unread: 1 }
  ])

  // 购物车场景
  const cartActions: SwipeActionButton[] = [
    {
      text: '移入收藏',
      color: 'warning',
      onClick: () => Taro.showToast({ title: '已移入收藏', icon: 'success' })
    },
    {
      text: '删除',
      color: 'danger',
      onClick: () => Taro.showToast({ title: '已删除', icon: 'success' })
    }
  ]

  const [cartItems] = useState([
    { id: 1, name: '无线蓝牙耳机', price: 299, count: 1 },
    { id: 2, name: '机械键盘', price: 499, count: 1 },
    { id: 3, name: '鼠标垫', price: 59, count: 2 }
  ])

  return (
    <View className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 pb-20">
      {/* Header */}
      <View className="mb-6">
        <Typography variant="h1" className="text-center mb-2">
          SwipeAction 组件
        </Typography>
        <Typography variant="body2" color="secondary" className="text-center">
          向左滑动显示操作按钮
        </Typography>
      </View>

      {/* 操作提示 */}
      {message && (
        <View className="mb-4 p-3 bg-blue-50 rounded-lg border-solid border border-blue-200">
          <Typography variant="body2" className="text-blue-600">
            {message}
          </Typography>
        </View>
      )}

      {/* 基础用法 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          基础用法
        </Typography>
        
        <Typography variant="caption" color="secondary" className="mb-3 block">
          向左滑动查看操作
        </Typography>

        <SwipeAction actions={basicActions}>
          <View className="bg-white p-4 border-solid border border-gray-200 rounded-lg">
            <Typography variant="body1" className="font-semibold mb-1">
              向左滑动我
            </Typography>
            <Typography variant="caption" color="secondary">
              这是一个简单的滑动操作示例
            </Typography>
          </View>
        </SwipeAction>
      </Card>

      {/* 多个操作 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          多个操作按钮
        </Typography>

        <View className="space-y-3">
          <SwipeAction actions={multipleActions}>
            <View className="bg-white p-4 border-solid border border-gray-200 rounded-lg">
              <Typography variant="body1" className="font-semibold mb-1">
                两个操作按钮
              </Typography>
              <Typography variant="caption" color="secondary">
                收藏 + 删除
              </Typography>
            </View>
          </SwipeAction>

          <SwipeAction actions={threeActions}>
            <View className="bg-white p-4 border-solid border border-gray-200 rounded-lg">
              <Typography variant="body1" className="font-semibold mb-1">
                三个操作按钮
              </Typography>
              <Typography variant="caption" color="secondary">
                标记 + 置顶 + 删除
              </Typography>
            </View>
          </SwipeAction>
        </View>
      </Card>

      {/* 自定义颜色 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          自定义颜色
        </Typography>

        <SwipeAction actions={customColorActions}>
          <View className="bg-white p-4 border-solid border border-gray-200 rounded-lg">
            <Typography variant="body1" className="font-semibold mb-1">
              自定义按钮颜色
            </Typography>
            <Typography variant="caption" color="secondary">
              使用 backgroundColor 属性自定义颜色
            </Typography>
          </View>
        </SwipeAction>
      </Card>

      {/* 禁用状态 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          禁用状态
        </Typography>

        <SwipeAction actions={basicActions} disabled>
          <View className="bg-gray-100 p-4 border-solid border border-gray-200 rounded-lg">
            <Typography variant="body1" className="font-semibold mb-1 text-gray-400">
              禁用滑动
            </Typography>
            <Typography variant="caption" color="secondary">
              设置 disabled 禁用滑动操作
            </Typography>
          </View>
        </SwipeAction>
      </Card>

      {/* 实际应用 - 聊天列表 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          实际应用 - 聊天列表
        </Typography>

        <View className="space-y-2">
          {conversations.map((conv) => (
            <SwipeAction key={conv.id} actions={chatActions}>
              <View className="bg-white p-4 border-solid border border-gray-200 rounded-lg">
                <View className="flex items-start justify-between mb-2">
                  <View className="flex items-center gap-3">
                    <View className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                      <Typography variant="body1" className="text-white font-bold">
                        {conv.name.charAt(0)}
                      </Typography>
                    </View>
                    <View className="flex-1">
                      <Typography variant="body1" className="font-semibold mb-1">
                        {conv.name}
                      </Typography>
                      <Typography variant="caption" color="secondary">
                        {conv.message}
                      </Typography>
                    </View>
                  </View>
                  <View className="flex flex-col items-end gap-1">
                    <Typography variant="caption" color="secondary">
                      {conv.time}
                    </Typography>
                    {conv.unread > 0 && (
                      <View className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full min-w-[20px] text-center">
                        <Typography variant="caption" className="text-white">
                          {conv.unread}
                        </Typography>
                      </View>
                    )}
                  </View>
                </View>
              </View>
            </SwipeAction>
          ))}
        </View>
      </Card>

      {/* 实际应用 - 购物车 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          实际应用 - 购物车
        </Typography>

        <View className="space-y-2">
          {cartItems.map((item) => (
            <SwipeAction key={item.id} actions={cartActions}>
              <View className="bg-white p-4 border-solid border border-gray-200 rounded-lg">
                <View className="flex items-center gap-3">
                  <View className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Typography variant="caption" color="secondary">
                      图片
                    </Typography>
                  </View>
                  <View className="flex-1">
                    <Typography variant="body1" className="font-semibold mb-1">
                      {item.name}
                    </Typography>
                    <View className="flex items-center justify-between">
                      <Typography variant="body2" className="text-red-500 font-bold">
                        ¥{item.price}
                      </Typography>
                      <Typography variant="caption" color="secondary">
                        x{item.count}
                      </Typography>
                    </View>
                  </View>
                </View>
              </View>
            </SwipeAction>
          ))}
        </View>

        <View className="mt-4 pt-4 border-solid border-t border-gray-200">
          <View className="flex items-center justify-between">
            <Typography variant="body1">合计：</Typography>
            <Typography variant="h3" className="text-red-500">
              ¥{cartItems.reduce((sum, item) => sum + item.price * item.count, 0)}
            </Typography>
          </View>
        </View>
      </Card>

      {/* 不自动关闭 */}
      <Card className="mb-4" padding="lg">
        <Typography variant="h3" className="mb-4">
          不自动关闭
        </Typography>
        
        <Typography variant="caption" color="secondary" className="mb-3 block">
          点击操作后不会自动关闭
        </Typography>

        <SwipeAction 
          actions={[
            {
              text: '编辑',
              color: 'primary',
              onClick: () => Taro.showToast({ title: '编辑', icon: 'none' })
            },
            {
              text: '删除',
              color: 'danger',
              onClick: () => Taro.showToast({ title: '删除', icon: 'none' })
            }
          ]}
          autoClose={false}
        >
          <View className="bg-white p-4 border-solid border border-gray-200 rounded-lg">
            <Typography variant="body1" className="font-semibold mb-1">
              点击操作不会关闭
            </Typography>
            <Typography variant="caption" color="secondary">
              设置 autoClose={'{false}'} 禁用自动关闭
            </Typography>
          </View>
        </SwipeAction>
      </Card>

      {/* API 说明 */}
      <Card className="mb-4" padding="lg" variant="glass">
        <Typography variant="h3" className="mb-4">
          组件 API
        </Typography>
        
        <View className="space-y-3">
          <View>
            <Typography variant="caption" className="font-semibold block mb-1">
              SwipeAction Props
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • actions: SwipeActionButton[] - 操作按钮列表
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • disabled?: boolean - 禁用滑动
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • autoClose?: boolean - 点击后自动关闭
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • threshold?: number - 打开阈值（默认30px）
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • onOpen?: () =&gt; void - 打开回调
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • onClose?: () =&gt; void - 关闭回调
            </Typography>
          </View>

          <View>
            <Typography variant="caption" className="font-semibold block mb-1">
              SwipeActionButton
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • text: string - 按钮文字
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • color?: 'primary' | 'success' | 'warning' | 'danger' | 'default'
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • backgroundColor?: string - 自定义背景色
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • onClick?: () =&gt; void - 点击回调
            </Typography>
            <Typography variant="caption" color="secondary" className="block">
              • icon?: ReactNode - 图标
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
            • 👆 流畅滑动 - 支持触摸手势控制
          </Typography>
          <Typography variant="body2">
            • 🎨 多种颜色 - 5种预设 + 自定义颜色
          </Typography>
          <Typography variant="body2">
            • 📱 移动优化 - 专为移动端设计
          </Typography>
          <Typography variant="body2">
            • 🔧 灵活配置 - 支持多个操作按钮
          </Typography>
          <Typography variant="body2">
            • 🎯 阈值控制 - 可自定义打开阈值
          </Typography>
          <Typography variant="body2">
            • 🔄 自动关闭 - 可配置点击后行为
          </Typography>
          <Typography variant="body2">
            • 📦 易于使用 - 简单的 API 设计
          </Typography>
        </View>
      </Card>
    </View>
  )
}

