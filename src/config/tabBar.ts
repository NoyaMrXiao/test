export type TabId = 'home' | 'mall' | 'atlas' | 'my'

export type TabConfig = {
  id: TabId
  label: string
  pagePath: string
  enabled: boolean
  iconKey: TabId
}

export const TAB_CONFIG: TabConfig[] = [
  {
    id: 'home',
    label: '首页',
    pagePath: 'pages/index/index',
    enabled: true,
    iconKey: 'home',
  },
  {
    id: 'mall',
    label: '商城',
    pagePath: 'pages/mall/index',
    enabled: true,
    iconKey: 'mall',
  },
  {
    id: 'atlas',
    label: '图鉴',
    pagePath: 'pages/atlas/index',
    enabled: true,
    iconKey: 'atlas',
  },
  {
    id: 'my',
    label: '我的',
    pagePath: 'pages/my/index',
    enabled: true,
    iconKey: 'my',
  },
]
