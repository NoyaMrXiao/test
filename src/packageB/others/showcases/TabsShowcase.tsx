import { View, Text } from '@tarojs/components'
import { useState } from 'react'
import {
  Tabs,
  TabList,
  Tab,
  TabPanel,
} from '@/components/ui/Tabs'
import { Typography } from '@/components/ui/Typography'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

export function TabsShowcase() {
  const [activeTab1, setActiveTab1] = useState('tab1')
  const [activeTab2, setActiveTab2] = useState('home')

  return (
    <View className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 pb-20">
      {/* Header */}
      <View className="mb-6">
        <Typography variant="h1" className="text-center mb-2">
          Tabs 组件
        </Typography>
        <Typography variant="body2" color="secondary" className="text-center">
          通用标签页组件，支持多种样式变体
        </Typography>
      </View>

      {/* Line 样式 - 基础用法 */}
      <Typography variant="h3" className="mb-4">
        Line 样式（默认）
      </Typography>
      
      <Typography variant="caption" color="secondary" className="mb-3 block">
        下划线样式，适合内容区域的标签切换
      </Typography>

      <Card className="mb-6">
        <Tabs defaultActiveKey="home" variant="line">
          <TabList>
            <Tab tabKey="home" label="首页" />
            <Tab tabKey="products" label="产品" />
            <Tab tabKey="about" label="关于" />
            <Tab tabKey="contact" label="联系" />
          </TabList>

          <View className="mt-4">
            <TabPanel tabKey="home">
              <Typography variant="body2" color="secondary">
                欢迎来到首页，这里展示最新的产品和动态。
              </Typography>
            </TabPanel>
            <TabPanel tabKey="products">
              <Typography variant="body2" color="secondary">
                浏览我们的全部产品目录，发现更多精彩内容。
              </Typography>
            </TabPanel>
            <TabPanel tabKey="about">
              <Typography variant="body2" color="secondary">
                了解我们的团队和企业文化，以及发展历程。
              </Typography>
            </TabPanel>
            <TabPanel tabKey="contact">
              <Typography variant="body2" color="secondary">
                联系我们获取更多信息，我们随时为您服务。
              </Typography>
            </TabPanel>
          </View>
        </Tabs>
      </Card>

      {/* Card 样式 */}
      <Typography variant="h3" className="mb-4">
        Card 样式
      </Typography>
      
      <Typography variant="caption" color="secondary" className="mb-3 block">
        卡片样式，适合移动端的标签切换
      </Typography>

      <Card className="mb-6">
        <Tabs defaultActiveKey="all" variant="card">
          <TabList>
            <Tab tabKey="all" label="全部" />
            <Tab tabKey="pending" label="待付款" />
            <Tab tabKey="shipped" label="待收货" />
            <Tab tabKey="completed" label="已完成" />
          </TabList>

          <View className="mt-4">
            <TabPanel tabKey="all">
              <View className="space-y-2">
                <Typography variant="body2" color="secondary">
                  显示所有订单记录
                </Typography>
                <View className="flex gap-2 mt-2">
                  <Badge variant="primary">8 个订单</Badge>
                </View>
              </View>
            </TabPanel>
            <TabPanel tabKey="pending">
              <View className="space-y-2">
                <Typography variant="body2" color="secondary">
                  等待付款的订单
                </Typography>
                <View className="flex gap-2 mt-2">
                  <Badge variant="warning">2 个订单</Badge>
                </View>
              </View>
            </TabPanel>
            <TabPanel tabKey="shipped">
              <View className="space-y-2">
                <Typography variant="body2" color="secondary">
                  已发货待收货的订单
                </Typography>
                <View className="flex gap-2 mt-2">
                  <Badge variant="secondary">3 个订单</Badge>
                </View>
              </View>
            </TabPanel>
            <TabPanel tabKey="completed">
              <View className="space-y-2">
                <Typography variant="body2" color="secondary">
                  已完成的订单
                </Typography>
                <View className="flex gap-2 mt-2">
                  <Badge variant="success">3 个订单</Badge>
                </View>
              </View>
            </TabPanel>
          </View>
        </Tabs>
      </Card>

      {/* Rounded 样式（类似订单状态） */}
      <Typography variant="h3" className="mb-4">
        Rounded 样式
      </Typography>
      
      <Typography variant="caption" color="secondary" className="mb-3 block">
        圆角样式，适合订单状态等场景
      </Typography>

      <Card className="mb-6">
        <Tabs defaultActiveKey="pending" variant="rounded">
          <TabList>
            <Tab tabKey="pending" label="待付款" />
            <Tab tabKey="paid" label="待发货" />
            <Tab tabKey="shipped" label="待收货" />
            <Tab tabKey="completed" label="已完成" />
          </TabList>

          <View className="mt-4">
            <TabPanel tabKey="pending">
              <Typography variant="body2" color="secondary">
                订单已创建，等待买家付款
              </Typography>
            </TabPanel>
            <TabPanel tabKey="paid">
              <Typography variant="body2" color="secondary">
                买家已付款，等待商家发货
              </Typography>
            </TabPanel>
            <TabPanel tabKey="shipped">
              <Typography variant="body2" color="secondary">
                商家已发货，等待买家确认收货
              </Typography>
            </TabPanel>
            <TabPanel tabKey="completed">
              <Typography variant="body2" color="secondary">
                订单已完成，交易成功
              </Typography>
            </TabPanel>
          </View>
        </Tabs>
      </Card>

      {/* Pill 样式 */}
      <Typography variant="h3" className="mb-4">
        Pill 样式
      </Typography>
      
      <Typography variant="caption" color="secondary" className="mb-3 block">
        胶囊样式，适合分类筛选等场景
      </Typography>

      <Card className="mb-6">
        <Tabs defaultActiveKey="react" variant="pill">
          <TabList>
            <Tab tabKey="react" label="React" />
            <Tab tabKey="vue" label="Vue" />
            <Tab tabKey="angular" label="Angular" />
            <Tab tabKey="svelte" label="Svelte" />
          </TabList>

          <View className="mt-4">
            <TabPanel tabKey="react">
              <Typography variant="body2" color="secondary">
                React 是一个用于构建用户界面的 JavaScript 库
              </Typography>
            </TabPanel>
            <TabPanel tabKey="vue">
              <Typography variant="body2" color="secondary">
                Vue 是一套用于构建用户界面的渐进式框架
              </Typography>
            </TabPanel>
            <TabPanel tabKey="angular">
              <Typography variant="body2" color="secondary">
                Angular 是一个应用设计框架与开发平台
              </Typography>
            </TabPanel>
            <TabPanel tabKey="svelte">
              <Typography variant="body2" color="secondary">
                Svelte 是一种全新的构建用户界面的方法
              </Typography>
            </TabPanel>
          </View>
        </Tabs>
      </Card>

      {/* 受控模式 */}
      <Typography variant="h3" className="mb-4">
        受控模式
      </Typography>
      
      <Typography variant="caption" color="secondary" className="mb-3 block">
        通过状态控制当前激活的标签
      </Typography>

      <Card className="mb-6">
        <View className="mb-4">
          <Typography variant="body2" className="mb-2">
            当前激活: <Text className="text-blue-600 font-semibold">{activeTab1}</Text>
          </Typography>
        </View>

        <Tabs activeKey={activeTab1} onChange={setActiveTab1} variant="card">
          <TabList>
            <Tab tabKey="tab1" label="Tab 1" />
            <Tab tabKey="tab2" label="Tab 2" />
            <Tab tabKey="tab3" label="Tab 3" />
          </TabList>

          <View className="mt-4">
            <TabPanel tabKey="tab1">
              <Typography variant="body2" color="secondary">
                这是第一个标签页的内容
              </Typography>
            </TabPanel>
            <TabPanel tabKey="tab2">
              <Typography variant="body2" color="secondary">
                这是第二个标签页的内容
              </Typography>
            </TabPanel>
            <TabPanel tabKey="tab3">
              <Typography variant="body2" color="secondary">
                这是第三个标签页的内容
              </Typography>
            </TabPanel>
          </View>
        </Tabs>
      </Card>

      {/* 禁用状态 */}
      <Typography variant="h3" className="mb-4">
        禁用状态
      </Typography>
      
      <Typography variant="caption" color="secondary" className="mb-3 block">
        某些标签可以设置为禁用状态
      </Typography>

      <Card className="mb-6">
        <Tabs defaultActiveKey="enabled1" variant="line">
          <TabList>
            <Tab tabKey="enabled1" label="可用标签 1" />
            <Tab tabKey="disabled" label="禁用标签" disabled />
            <Tab tabKey="enabled2" label="可用标签 2" />
          </TabList>

          <View className="mt-4">
            <TabPanel tabKey="enabled1">
              <Typography variant="body2" color="secondary">
                这是可用标签的内容
              </Typography>
            </TabPanel>
            <TabPanel tabKey="disabled">
              <Typography variant="body2" color="secondary">
                这个标签已被禁用
              </Typography>
            </TabPanel>
            <TabPanel tabKey="enabled2">
              <Typography variant="body2" color="secondary">
                这也是可用标签的内容
              </Typography>
            </TabPanel>
          </View>
        </Tabs>
      </Card>

      {/* 不同尺寸 */}
      <Typography variant="h3" className="mb-4">
        不同尺寸
      </Typography>
      
      <Typography variant="caption" color="secondary" className="mb-3 block">
        支持小、中、大三种尺寸
      </Typography>

      <Card className="mb-3">
        <Typography variant="body2" className="mb-2 font-medium">
          小尺寸（sm）
        </Typography>
        <Tabs defaultActiveKey="s1" variant="pill" size="sm">
          <TabList>
            <Tab tabKey="s1" label="选项 1" />
            <Tab tabKey="s2" label="选项 2" />
            <Tab tabKey="s3" label="选项 3" />
          </TabList>
        </Tabs>
      </Card>

      <Card className="mb-3">
        <Typography variant="body2" className="mb-2 font-medium">
          中尺寸（md，默认）
        </Typography>
        <Tabs defaultActiveKey="m1" variant="pill" size="md">
          <TabList>
            <Tab tabKey="m1" label="选项 1" />
            <Tab tabKey="m2" label="选项 2" />
            <Tab tabKey="m3" label="选项 3" />
          </TabList>
        </Tabs>
      </Card>

      <Card className="mb-6">
        <Typography variant="body2" className="mb-2 font-medium">
          大尺寸（lg）
        </Typography>
        <Tabs defaultActiveKey="l1" variant="pill" size="lg">
          <TabList>
            <Tab tabKey="l1" label="选项 1" />
            <Tab tabKey="l2" label="选项 2" />
            <Tab tabKey="l3" label="选项 3" />
          </TabList>
        </Tabs>
      </Card>

      {/* 自定义图标 */}
      <Typography variant="h3" className="mb-4">
        自定义图标
      </Typography>
      
      <Typography variant="caption" color="secondary" className="mb-3 block">
        标签可以包含图标
      </Typography>

      <Card className="mb-6">
        <Tabs 
          activeKey={activeTab2} 
          onChange={setActiveTab2} 
          variant="card"
        >
          <TabList>
            <Tab 
              tabKey="home" 
              icon={<Text>🏠</Text>}
            >
              首页
            </Tab>
            <Tab 
              tabKey="user" 
              icon={<Text>👤</Text>}
            >
              用户
            </Tab>
            <Tab 
              tabKey="settings" 
              icon={<Text>⚙️</Text>}
            >
              设置
            </Tab>
          </TabList>

          <View className="mt-4">
            <TabPanel tabKey="home">
              <Typography variant="body2" color="secondary">
                🏠 首页内容区域
              </Typography>
            </TabPanel>
            <TabPanel tabKey="user">
              <Typography variant="body2" color="secondary">
                👤 用户信息区域
              </Typography>
            </TabPanel>
            <TabPanel tabKey="settings">
              <Typography variant="body2" color="secondary">
                ⚙️ 系统设置区域
              </Typography>
            </TabPanel>
          </View>
        </Tabs>
      </Card>

      {/* API 说明 */}
      <Typography variant="h3" className="mb-4">
        API 说明
      </Typography>

      <Card className="mb-4">
        <Typography variant="body2" className="font-semibold mb-3">
          Tabs Props
        </Typography>
        <View className="space-y-2 text-sm">
          <View className="flex">
            <Text className="w-32 text-gray-600">defaultActiveKey</Text>
            <Text className="flex-1 text-gray-500">默认激活的 key</Text>
          </View>
          <View className="flex">
            <Text className="w-32 text-gray-600">activeKey</Text>
            <Text className="flex-1 text-gray-500">受控模式下的激活 key</Text>
          </View>
          <View className="flex">
            <Text className="w-32 text-gray-600">onChange</Text>
            <Text className="flex-1 text-gray-500">切换回调函数</Text>
          </View>
          <View className="flex">
            <Text className="w-32 text-gray-600">variant</Text>
            <Text className="flex-1 text-gray-500">样式变体: line | card | rounded | pill</Text>
          </View>
          <View className="flex">
            <Text className="w-32 text-gray-600">size</Text>
            <Text className="flex-1 text-gray-500">尺寸: sm | md | lg</Text>
          </View>
        </View>
      </Card>

      <Card className="mb-4">
        <Typography variant="body2" className="font-semibold mb-3">
          Tab Props
        </Typography>
        <View className="space-y-2 text-sm">
          <View className="flex">
            <Text className="w-32 text-gray-600">tabKey</Text>
            <Text className="flex-1 text-gray-500">唯一标识（必填）</Text>
          </View>
          <View className="flex">
            <Text className="w-32 text-gray-600">label</Text>
            <Text className="flex-1 text-gray-500">标签文本</Text>
          </View>
          <View className="flex">
            <Text className="w-32 text-gray-600">disabled</Text>
            <Text className="flex-1 text-gray-500">是否禁用</Text>
          </View>
          <View className="flex">
            <Text className="w-32 text-gray-600">icon</Text>
            <Text className="flex-1 text-gray-500">自定义图标</Text>
          </View>
        </View>
      </Card>

      <Card>
        <Typography variant="body2" className="font-semibold mb-3">
          TabPanel Props
        </Typography>
        <View className="space-y-2 text-sm">
          <View className="flex">
            <Text className="w-32 text-gray-600">tabKey</Text>
            <Text className="flex-1 text-gray-500">对应的 tab key（必填）</Text>
          </View>
          <View className="flex">
            <Text className="w-32 text-gray-600">keepMounted</Text>
            <Text className="flex-1 text-gray-500">切换时是否保持挂载</Text>
          </View>
        </View>
      </Card>
    </View>
  )
}

