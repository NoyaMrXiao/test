import { View, Text } from "@tarojs/components";
import { AppContainer } from "@/components/layout";
import { useState } from "react";
import { 
    AccordionShowcase,
    InputShowcase,
    TextareaShowcase,
    SelectShowcase,
    ButtonShowcase, 
    CardShowcase, 
    ModalShowcase, 
    TypographyShowcase,
    DropdownShowcase,
    CheckboxShowcase,
    SwitchShowcase,
    SwipeActionShowcase,
    BottomSheetShowcase,
    TabsShowcase
} from "./showcases";

type ComponentType = 'home' | 'accordion' | 'input' | 'textarea' | 'select' | 'button' | 'card' | 'modal' | 'typography' | 'dropdown' | 'checkbox' | 'switch' | 'swipe-action' | 'bottom-sheet' | 'tabs';

export default function Test() {
    const [currentView, setCurrentView] = useState<ComponentType>('home');

    // 组件列表
    const components = [
        { 
            id: 'accordion', 
            name: 'Accordion 手风琴', 
            icon: '📑',
            description: '可折叠的内容面板'
        },
        { 
            id: 'input', 
            name: 'Input 输入框', 
            icon: '📝',
            description: '多种样式的输入框组件'
        },
        { 
            id: 'textarea', 
            name: 'Textarea 多行文本', 
            icon: '📄',
            description: '可扩展的多行文本输入组件'
        },
        { 
            id: 'select', 
            name: 'Select 选择器', 
            icon: '🎯',
            description: '优雅的下拉选择组件'
        },
        { 
            id: 'button', 
            name: 'Button 按钮', 
            icon: '🔘',
            description: '各种风格的按钮组件'
        },
        { 
            id: 'card', 
            name: 'Card 卡片', 
            icon: '🎴',
            description: '毛玻璃效果的卡片组件'
        },
        { 
            id: 'modal', 
            name: 'Modal 模态框', 
            icon: '🪟',
            description: '弹窗对话框组件'
        },
        { 
            id: 'typography', 
            name: 'Typography 文字排版', 
            icon: '✍️',
            description: '文字排版和样式组件'
        },
        { 
            id: 'dropdown', 
            name: 'Dropdown 下拉选择', 
            icon: '📋',
            description: 'shadcn风格下拉选择器'
        },
        { 
            id: 'checkbox', 
            name: 'Checkbox 复选框', 
            icon: '☑️',
            description: 'Composable设计模式复选框'
        },
        { 
            id: 'switch', 
            name: 'Switch 开关', 
            icon: '🎛️',
            description: '优雅的开关切换组件'
        },
        { 
            id: 'swipe-action', 
            name: 'SwipeAction 滑动操作', 
            icon: '👆',
            description: '向左滑动显示操作按钮'
        },
        { 
            id: 'tabs', 
            name: 'Tabs 标签页', 
            icon: '📑',
            description: '多种样式的标签切换组件'
        },
        { 
            id: 'bottom-sheet', 
            name: 'BottomSheet 底部弹窗', 
            icon: '📋',
            description: '从底部弹出的抽屉式弹窗'
        }
    ];


    // 渲染首页（组件列表）
    const renderHome = () => (
        <View className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50">
            <View className="px-4 pt-6 pb-4">
                {/* 页面说明 */}
                <View className="mb-6">
                    <Text className="text-2xl block font-bold text-center mb-1.5 text-gray-900">
                        UI 组件库
                    </Text>
                    <Text className="text-xs block text-center text-gray-400">
                        选择组件查看详细样式
                    </Text>
                </View>

                {/* 组件卡片列表 */}
                <View className="space-y-3">
                    {components.map((comp) => (
                        <View
                            key={comp.id}
                            className="bg-white rounded-2xl p-4 shadow-sm border-solid border border-gray-100 active:scale-[0.98] transition-all"
                            style={{ 
                                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
                            }}
                            onClick={() => setCurrentView(comp.id as ComponentType)}
                        >
                            <View className="flex items-center gap-3">
                                {/* 图标 */}
                                <View className="w-11 h-11 bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 rounded-xl flex items-center justify-center">
                                    <Text className="text-2xl block">{comp.icon}</Text>
                                </View>

                                {/* 内容 */}
                                <View className="flex-1 min-w-0">
                                    <Text className="text-base block font-semibold mb-0.5 text-gray-900">
                                        {comp.name}
                                    </Text>
                                    <Text className="text-xs block text-gray-400 leading-snug">
                                        {comp.description}
                                    </Text>
                                </View>

                                {/* 箭头 */}
                                <View className="w-6 h-6 flex items-center justify-center">
                                    <Text className="text-gray-300 text-lg block">›</Text>
                                </View>
                            </View>
                        </View>
                    ))}
                </View>

                {/* 底部装饰 */}
                <View className="mt-8 mb-4">
                    <View className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-2.5" />
                    <Text className="text-xs block text-center text-gray-400">
                        共 {components.length} 个组件
                    </Text>
                </View>
            </View>
        </View>
    );

    // 获取当前页面标题
    const getTitle = () => {
        switch(currentView) {
            case 'accordion': return 'Accordion 手风琴';
            case 'input': return 'Input 输入框';
            case 'textarea': return 'Textarea 多行文本';
            case 'select': return 'Select 选择器';
            case 'button': return 'Button 按钮';
            case 'card': return 'Card 卡片';
            case 'modal': return 'Modal 模态框';
            case 'typography': return 'Typography 文字排版';
            case 'dropdown': return 'Dropdown 下拉选择';
            case 'checkbox': return 'Checkbox 复选框';
            case 'switch': return 'Switch 开关';
            case 'swipe-action': return 'SwipeAction 滑动操作';
            case 'tabs': return 'Tabs 标签页';
            case 'bottom-sheet': return 'BottomSheet 底部弹窗';
            default: return 'UI 组件库';
        }
    };

    return (
        <AppContainer
            showNavigation={true}
            navigationConfig={{
                title: getTitle(),
                showBack: true,
                backgroundColor: '#ffffff',
                textColor: '#000000',
            }}
        >
            {currentView === 'home' && renderHome()}
            {currentView === 'accordion' && <AccordionShowcase />}
            {currentView === 'input' && <InputShowcase onBack={() => setCurrentView('home')} />}
            {currentView === 'textarea' && <TextareaShowcase onBack={() => setCurrentView('home')} />}
            {currentView === 'select' && <SelectShowcase onBack={() => setCurrentView('home')} />}
            {currentView === 'button' && <ButtonShowcase onBack={() => setCurrentView('home')} />}
            {currentView === 'card' && <CardShowcase onBack={() => setCurrentView('home')} />}
            {currentView === 'modal' && <ModalShowcase onBack={() => setCurrentView('home')} />}
            {currentView === 'typography' && <TypographyShowcase onBack={() => setCurrentView('home')} />}
            {currentView === 'dropdown' && <DropdownShowcase onBack={() => setCurrentView('home')} />}
            {currentView === 'checkbox' && <CheckboxShowcase />}
            {currentView === 'switch' && <SwitchShowcase />}
            {currentView === 'swipe-action' && <SwipeActionShowcase />}
            {currentView === 'tabs' && <TabsShowcase />}
            {currentView === 'bottom-sheet' && <BottomSheetShowcase />}
        </AppContainer>
    )
}