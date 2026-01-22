import { View, Text, Image, ViewProps } from '@tarojs/components'
import { ReactNode, createContext, useContext, useState } from 'react'
import { cn } from '@/business/actions/util'
import ChevronDownIcon from '@/assets/icons/chevron-down.svg'

// ===== Context =====
interface AccordionContextValue {
  activeKeys: string[]
  multiple: boolean
  onChange: (key: string) => void
}

const AccordionContext = createContext<AccordionContextValue | null>(null)

const useAccordionContext = () => {
  const context = useContext(AccordionContext)
  if (!context) {
    throw new Error('Accordion compound components must be used within Accordion')
  }
  return context
}

// ===== Root Component =====
interface AccordionProps extends ViewProps {
  defaultActiveKeys?: string[]
  activeKeys?: string[]
  multiple?: boolean
  onChange?: (keys: string[]) => void
  children: ReactNode
}

export function Accordion({
  defaultActiveKeys = [],
  activeKeys: controlledActiveKeys,
  multiple = false,
  onChange,
  className = '',
  children,
  ...props
}: AccordionProps) {
  const [uncontrolledActiveKeys, setUncontrolledActiveKeys] = useState<string[]>(defaultActiveKeys)
  
  const isControlled = controlledActiveKeys !== undefined
  const activeKeys = isControlled ? controlledActiveKeys : uncontrolledActiveKeys

  const handleChange = (key: string) => {
    let newKeys: string[]
    
    if (multiple) {
      // 多选模式
      if (activeKeys.includes(key)) {
        newKeys = activeKeys.filter(k => k !== key)
      } else {
        newKeys = [...activeKeys, key]
      }
    } else {
      // 单选模式
      newKeys = activeKeys.includes(key) ? [] : [key]
    }

    if (!isControlled) {
      setUncontrolledActiveKeys(newKeys)
    }
    onChange?.(newKeys)
  }

  return (
    <AccordionContext.Provider value={{ activeKeys, multiple, onChange: handleChange }}>
      <View className={cn("space-y-2", className)} {...props}>
        {children}
      </View>
    </AccordionContext.Provider>
  )
}

// ===== Item Component =====
interface AccordionItemProps extends ViewProps {
  itemKey: string
  disabled?: boolean
  children: ReactNode
}

function AccordionItem({
  itemKey,
  disabled = false,
  className = '',
  children,
  ...props
}: AccordionItemProps) {
  const { activeKeys } = useAccordionContext()
  const isActive = activeKeys.includes(itemKey)

  return (
    <View
      className={cn(
        "border-solid border border-gray-200 rounded-xl overflow-hidden transition-all duration-200",
        isActive && "border-blue-200 shadow-md bg-blue-50/30",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
      {...props}
    >
      {children}
    </View>
  )
}

// ===== Trigger Component =====
interface AccordionTriggerProps extends ViewProps {
  itemKey: string
  disabled?: boolean
  icon?: ReactNode
  children: ReactNode
}

function AccordionTrigger({
  itemKey,
  disabled = false,
  icon,
  className = '',
  children,
  ...props
}: AccordionTriggerProps) {
  const { activeKeys, onChange } = useAccordionContext()
  const isActive = activeKeys.includes(itemKey)

  const handleClick = () => {
    if (!disabled) {
      onChange(itemKey)
    }
  }

  return (
    <View
      className={cn(
        "flex items-center justify-between p-4 cursor-pointer transition-all duration-200",
        isActive ? "bg-gray-50" : "bg-white hover:bg-gray-50",
        disabled && "cursor-not-allowed opacity-50",
        className
      )}
      onClick={handleClick}
      {...props}
    >
      <View className="flex items-center gap-3 flex-1 min-w-0">
        {icon && <View className="flex-shrink-0">{icon}</View>}
        <Text className={cn(
          "text-base font-medium transition-colors duration-200",
          isActive ? "text-gray-900" : "text-gray-700"
        )}>
          {children}
        </Text>
      </View>
      
      {/* 展开图标 - 使用 SVG */}
      <View
        className={cn(
          "w-6 h-6 flex items-center justify-center flex-shrink-0 transition-all duration-300 ease-in-out",
          isActive ? "rotate-180" : "rotate-0"
        )}
      >
        <Image
          src={ChevronDownIcon}
          className={cn(
            "w-5 h-5 transition-opacity duration-200",
            isActive ? "opacity-100" : "opacity-60"
          )}
          mode="aspectFit"
        />
      </View>
    </View>
  )
}

// ===== Content Component =====
interface AccordionContentProps extends ViewProps {
  itemKey: string
  children: ReactNode
}

function AccordionContent({
  itemKey,
  className = '',
  children,
  ...props
}: AccordionContentProps) {
  const { activeKeys } = useAccordionContext()
  const isActive = activeKeys.includes(itemKey)

  return (
    <View
      className={cn(
        "overflow-hidden transition-all duration-300 ease-in-out",
        isActive ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
      )}
    >
      <View className={cn("px-4 pt-2 pb-4", className)} {...props}>
        <View className={cn(
          "transition-all duration-300",
          isActive ? "translate-y-0" : "-translate-y-2"
        )}>
          {children}
        </View>
      </View>
    </View>
  )
}

// ===== Export Compound Components =====
Accordion.Item = AccordionItem
Accordion.Trigger = AccordionTrigger
Accordion.Content = AccordionContent

export { AccordionItem, AccordionTrigger, AccordionContent }

