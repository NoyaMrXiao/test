import { View, Text, ViewProps } from '@tarojs/components'
import { ReactNode, createContext, useContext, useState } from 'react'
import { cn } from '@/business/actions/util'

// ===== Context =====
interface TabsContextValue {
  activeKey: string
  onChange: (key: string) => void
  variant: 'line' | 'card' | 'rounded' | 'pill'
  size: 'sm' | 'md' | 'lg'
}

const TabsContext = createContext<TabsContextValue | null>(null)

const useTabsContext = () => {
  const context = useContext(TabsContext)
  if (!context) {
    throw new Error('Tabs compound components must be used within Tabs')
  }
  return context
}

// ===== Root Component =====
interface TabsProps extends Omit<ViewProps, 'onChange'> {
  /** 默认激活的 key */
  defaultActiveKey?: string
  /** 受控模式下的激活 key */
  activeKey?: string
  /** 切换回调 */
  onChange?: (key: string) => void
  /** 样式变体 */
  variant?: 'line' | 'card' | 'rounded' | 'pill'
  /** 尺寸 */
  size?: 'sm' | 'md' | 'lg'
  /** 子元素 */
  children: ReactNode
}

export function Tabs({
  defaultActiveKey = '',
  activeKey: controlledActiveKey,
  onChange,
  variant = 'line',
  size = 'md',
  className = '',
  children,
  ...props
}: TabsProps) {
  const [uncontrolledActiveKey, setUncontrolledActiveKey] = useState<string>(defaultActiveKey)
  
  const isControlled = controlledActiveKey !== undefined
  const activeKey = isControlled ? controlledActiveKey : uncontrolledActiveKey

  const handleChange = (key: string) => {
    if (!isControlled) {
      setUncontrolledActiveKey(key)
    }
    onChange?.(key)
  }

  return (
    <TabsContext.Provider value={{ activeKey, onChange: handleChange, variant, size }}>
      <View className={cn("w-full", className)} {...props}>
        {children}
      </View>
    </TabsContext.Provider>
  )
}

// ===== TabList Component =====
interface TabListProps extends ViewProps {
  children: ReactNode
}

function TabList({ className = '', children, ...props }: TabListProps) {
  const { variant } = useTabsContext()

  const variantStyles = {
    line: 'flex border-b border-solid border-gray-200',
    card: 'flex bg-gray-100 rounded-lg p-1 gap-1',
    rounded: 'flex items-center justify-around bg-white border-solid border border-gray-100 rounded-full',
    pill: 'inline-flex bg-gray-100/60 rounded-full p-1'
  }

  return (
    <View 
      className={cn(variantStyles[variant], className)} 
      {...props}
    >
      {children}
    </View>
  )
}

// ===== Tab Component =====
interface TabProps extends ViewProps {
  /** 唯一标识 */
  tabKey: string
  /** 标签文本 */
  label?: string
  /** 是否禁用 */
  disabled?: boolean
  /** 自定义图标 */
  icon?: ReactNode
  /** 自定义内容 */
  children?: ReactNode
}

function Tab({
  tabKey,
  label,
  disabled = false,
  icon,
  className = '',
  children,
  ...props
}: TabProps) {
  const { activeKey, onChange, variant, size } = useTabsContext()
  const isActive = activeKey === tabKey

  const handleClick = () => {
    if (!disabled) {
      onChange(tabKey)
    }
  }

  // 尺寸样式
  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5',
    md: 'text-sm px-4 py-2',
    lg: 'text-base px-6 py-3'
  }

  // 变体样式
  const getVariantStyles = () => {
    switch (variant) {
      case 'line':
        return cn(
          'relative cursor-pointer transition-all duration-200',
          sizeStyles[size],
          isActive
            ? 'text-blue-600 font-semibold after:content-[""] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-blue-600'
            : 'text-gray-600 hover:text-gray-900',
          disabled && 'opacity-50 cursor-not-allowed'
        )
      
      case 'card':
        return cn(
          'flex-1 text-center cursor-pointer transition-all duration-200 rounded-md',
          sizeStyles[size],
          isActive
            ? 'bg-white text-gray-900 font-semibold shadow-sm'
            : 'text-gray-600 hover:text-gray-900',
          disabled && 'opacity-50 cursor-not-allowed'
        )
      
      case 'rounded':
        return cn(
          'flex flex-col items-center flex-1 cursor-pointer transition-all duration-200',
          'h-12 px-6 flex items-center justify-center rounded-full',
          isActive
            ? 'shadow-sm'
            : '',
          disabled && 'opacity-50 cursor-not-allowed'
        )
      
      case 'pill':
        return cn(
          'cursor-pointer transition-all duration-200 rounded-full whitespace-nowrap',
          sizeStyles[size],
          isActive
            ? 'bg-white text-gray-900 font-medium shadow-sm'
            : 'text-gray-600 hover:text-gray-900',
          disabled && 'opacity-50 cursor-not-allowed'
        )
      
      default:
        return ''
    }
  }

  // 特殊处理 rounded 变体的背景色
  const getBackgroundStyle = () => {
    if (variant === 'rounded' && isActive) {
      return { backgroundColor: '#737373' }
    }
    return {}
  }

  // 特殊处理 rounded 变体的文本颜色
  const getTextClassName = () => {
    if (variant === 'rounded') {
      return cn(
        sizeStyles[size],
        isActive ? 'text-white font-semibold' : 'text-black/75 font-normal'
      )
    }
    return ''
  }

  return (
    <View
      className={cn(getVariantStyles(), className)}
      style={getBackgroundStyle()}
      onClick={handleClick}
      {...props}
    >
      {icon && <View className="mr-2">{icon}</View>}
      <Text className={getTextClassName()} style={{ whiteSpace: 'nowrap' }}>
        {children || label}
      </Text>
    </View>
  )
}

// ===== TabPanel Component =====
interface TabPanelProps extends ViewProps {
  /** 对应的 tab key */
  tabKey: string
  /** 面板内容 */
  children: ReactNode
  /** 是否保持挂载（切换时不卸载） */
  keepMounted?: boolean
}

function TabPanel({
  tabKey,
  keepMounted = false,
  className = '',
  children,
  ...props
}: TabPanelProps) {
  const { activeKey } = useTabsContext()
  const isActive = activeKey === tabKey

  if (!isActive && !keepMounted) {
    return null
  }

  return (
    <View
      className={cn(
        'transition-opacity duration-200',
        isActive ? 'opacity-100' : 'opacity-0 hidden',
        className
      )}
      {...props}
    >
      {children}
    </View>
  )
}

// ===== Export Compound Components =====
Tabs.List = TabList
Tabs.Tab = Tab
Tabs.Panel = TabPanel

export { TabList, Tab, TabPanel }

