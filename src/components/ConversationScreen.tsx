import { View, Text, ScrollView } from "@tarojs/components";

interface Message {
    id: string;
    type: 'welcome' | 'ai' | 'user';
    content: string;
    choices?: string[];
    prompt?: string;
}

interface ConversationScreenProps {
    messages: Message[];
    isThinking: boolean;
    onChoiceSelected: (choice: string) => void;
    selectedIndex: number;
    setSelectedIndex: (index: number) => void;
    dragOffset: number;
    setDragOffset: (offset: number) => void;
    isDragging: boolean;
    setIsDragging: (dragging: boolean) => void;
    handleTouchStart: (e: any) => void;
    handleTouchMove: (e: any) => void;
    handleTouchEnd: (e: any) => void;
    handleChoiceTap: (index: number, choice: string) => void;
    getTextColor: (index: number) => string;
    getTextSize: (index: number) => string;
    itemHeight: number;
    containerHeight: number;
}

// 欢迎消息组件
function WelcomeMessage({ content }: { content: string }) {
    return (
        <View className="text-center">
            <Text
                className="block text-6xl font-ultralight text-white tracking-widest mb-6"
                style={{
                    background: 'linear-gradient(135deg, #ffffff, #666666, #66666640)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    animation: 'fadeInUp 2s ease-out forwards'
                }}
            >
                对话开始
            </Text>
            <Text
                className="block text-base font-light text-gray-400 tracking-widest uppercase mb-4"
                style={{
                    animation: 'fadeInUp 1s ease-out 1s forwards',
                    opacity: 0
                }}
            >
                AI 将与您进行深度交流
            </Text>
            <Text
                className="block text-xl font-light text-gray-300 tracking-wide"
                style={{
                    animation: 'fadeInUp 1s ease-out 3s forwards',
                    opacity: 0
                }}
            >
                准备好回答第一个问题了吗？
            </Text>
        </View>
    );
}

// AI消息组件
function AIMessage({ content, prompt }: { content: string; prompt: string }) {
    return (
        <View className="text-center">
            <Text 
                className="text-4xl font-light text-white leading-relaxed tracking-wide mb-6"
                style={{
                    animation: 'fadeInUp 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.3s forwards',
                    opacity: 0,
                    transform: 'translateY(40px)',
                    textShadow: '0 0 30px rgba(255,255,255,0.1)'
                }}
            >
                {content}
            </Text>
            {prompt && (
                <Text
                    className="text-lg font-light text-gray-400 tracking-widest uppercase"
                    style={{
                        animation: 'fadeInUp 1s ease-out 0.6s forwards',
                        opacity: 0
                    }}
                >
                    {prompt}
                </Text>
            )}
        </View>
    );
}

// 用户消息组件
function UserMessage({ content }: { content: string }) {
    return (
        <View className="text-center">
            <Text
                className="text-2xl font-light text-gray-400 leading-relaxed italic opacity-80"
                style={{
                    animation: 'fadeInUp 0.8s ease-out forwards',
                    opacity: 0
                }}
            >
                "{content}"
            </Text>
        </View>
    );
}

// 选择项组件
function ChoiceItem({ 
    choice, 
    index, 
    selectedIndex, 
    handleChoiceTap, 
    getTextColor, 
    getTextSize 
}: {
    choice: string;
    index: number;
    selectedIndex: number;
    handleChoiceTap: (index: number, choice: string) => void;
    getTextColor: (index: number) => string;
    getTextSize: (index: number) => string;
}) {
    return (
        <View
            className={`w-full h-10 flex items-center justify-center cursor-pointer transition-all duration-300 relative ${
                index === selectedIndex ? 'bg-white/10 rounded-xl shadow-lg shadow-white/10' : ''
            }`}
            onClick={() => handleChoiceTap(index, choice)}
            style={{
                animation: `fadeInUp 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${1.6 + index * 0.2}s forwards`,
                opacity: 0
            }}
        >
            <Text className={`text-center font-light tracking-wide leading-relaxed px-4 ${getTextColor(index)} ${getTextSize(index)}`}>
                {choice}
            </Text>
        </View>
    );
}

// 选择器组件
function ChoicePicker({ 
    choices, 
    onChoiceSelected,
    selectedIndex,
    setSelectedIndex,
    dragOffset,
    setDragOffset,
    isDragging,
    setIsDragging,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    handleChoiceTap,
    getTextColor,
    getTextSize,
    itemHeight,
    containerHeight
}: {
    choices: string[];
    onChoiceSelected: (choice: string) => void;
    selectedIndex: number;
    setSelectedIndex: (index: number) => void;
    dragOffset: number;
    setDragOffset: (offset: number) => void;
    isDragging: boolean;
    setIsDragging: (dragging: boolean) => void;
    handleTouchStart: (e: any) => void;
    handleTouchMove: (e: any) => void;
    handleTouchEnd: (e: any) => void;
    handleChoiceTap: (index: number, choice: string) => void;
    getTextColor: (index: number) => string;
    getTextSize: (index: number) => string;
    itemHeight: number;
    containerHeight: number;
}) {
    return (
        <View className="flex items-center justify-center mt-12">
            <View className="relative w-80 choice-container">
                {/* AI提示文本 */}
                <View className="absolute -top-10 left-1/2 transform -translate-x-1/2">
                    <Text 
                        className="text-sm font-light text-gray-400 tracking-widest uppercase"
                        style={{
                            animation: 'fadeInUp 0.8s ease-out 1.5s forwards',
                            opacity: 0
                        }}
                    >
                        滑动选择或点击中间选项
                    </Text>
                </View>

                {/* 选择器背景容器 */}
                <View className="relative w-full h-50 overflow-hidden bg-white/5 rounded-2xl border border-white/8 backdrop-blur-xl">
                    {/* 顶部和底部渐变遮罩 */}
                    <View className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/80 via-black/40 to-transparent pointer-events-none" />
                    <View className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />

                    {/* 中间选择指示器 */}
                    <View className="absolute inset-x-0 top-1/2 transform -translate-y-1/2 z-10">
                        <View className="h-10 border-t border-b border-white/10" />
                    </View>

                    {/* 选项列表 */}
                    <View
                        className="relative h-50 overflow-hidden"
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                    >
                        <View
                            className="flex flex-col items-center justify-center transition-transform duration-300 ease-out"
                            style={{
                                transform: `translateY(${-selectedIndex * itemHeight + containerHeight/2 - itemHeight/2 + dragOffset}px)`
                            }}
                        >
                            {choices.map((choice, index) => (
                                <ChoiceItem
                                    key={index}
                                    choice={choice}
                                    index={index}
                                    selectedIndex={selectedIndex}
                                    handleChoiceTap={handleChoiceTap}
                                    getTextColor={getTextColor}
                                    getTextSize={getTextSize}
                                />
                            ))}
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );
}

// 消息项组件
function MessageItem({ 
    message, 
    onChoiceSelected,
    selectedIndex,
    setSelectedIndex,
    dragOffset,
    setDragOffset,
    isDragging,
    setIsDragging,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    handleChoiceTap,
    getTextColor,
    getTextSize,
    itemHeight,
    containerHeight
}: {
    message: Message;
    onChoiceSelected: (choice: string) => void;
    selectedIndex: number;
    setSelectedIndex: (index: number) => void;
    dragOffset: number;
    setDragOffset: (offset: number) => void;
    isDragging: boolean;
    setIsDragging: (dragging: boolean) => void;
    handleTouchStart: (e: any) => void;
    handleTouchMove: (e: any) => void;
    handleTouchEnd: (e: any) => void;
    handleChoiceTap: (index: number, choice: string) => void;
    getTextColor: (index: number) => string;
    getTextSize: (index: number) => string;
    itemHeight: number;
    containerHeight: number;
}) {
    return (
        <View className="fade-in-up">
            {message.type === 'ai' && (
                <View>
                    <AIMessage content={message.content} prompt={message.prompt || ''} />
                    {message.choices && (
                        <ChoicePicker 
                            choices={message.choices}
                            onChoiceSelected={onChoiceSelected}
                            selectedIndex={selectedIndex}
                            setSelectedIndex={setSelectedIndex}
                            dragOffset={dragOffset}
                            setDragOffset={setDragOffset}
                            isDragging={isDragging}
                            setIsDragging={setIsDragging}
                            handleTouchStart={handleTouchStart}
                            handleTouchMove={handleTouchMove}
                            handleTouchEnd={handleTouchEnd}
                            handleChoiceTap={handleChoiceTap}
                            getTextColor={getTextColor}
                            getTextSize={getTextSize}
                            itemHeight={itemHeight}
                            containerHeight={containerHeight}
                        />
                    )}
                </View>
            )}
            
            {message.type === 'user' && (
                <UserMessage content={message.content} />
            )}
        </View>
    );
}

// 思考指示器组件
function ThinkingIndicator() {
    return (
        <View className="flex items-center space-x-4">
            <Text className="text-sm font-light text-gray-400 tracking-widest uppercase">
                AI 正在思考
            </Text>
            <View className="flex space-x-2">
                {[0, 1, 2].map((index) => (
                    <View
                        key={index}
                        className="w-1 h-1 bg-gray-400 rounded-full animate-pulse"
                        style={{
                            animationDelay: `${index * 0.2}s`
                        }}
                    />
                ))}
            </View>
        </View>
    );
}

export default function ConversationScreen(props: ConversationScreenProps) {
    return (
        <>
            {/* 消息列表 */}
            <ScrollView 
                className="h-screen px-8 py-20"
                scrollY
                scrollWithAnimation
                enhanced
                showScrollbar={false}
            >
                <View className="flex flex-col space-y-16">
                    {props.messages.map((message, index) => (
                        <MessageItem 
                            key={message.id}
                            message={message}
                            onChoiceSelected={props.onChoiceSelected}
                            selectedIndex={props.selectedIndex}
                            setSelectedIndex={props.setSelectedIndex}
                            dragOffset={props.dragOffset}
                            setDragOffset={props.setDragOffset}
                            isDragging={props.isDragging}
                            setIsDragging={props.setIsDragging}
                            handleTouchStart={props.handleTouchStart}
                            handleTouchMove={props.handleTouchMove}
                            handleTouchEnd={props.handleTouchEnd}
                            handleChoiceTap={props.handleChoiceTap}
                            getTextColor={props.getTextColor}
                            getTextSize={props.getTextSize}
                            itemHeight={props.itemHeight}
                            containerHeight={props.containerHeight}
                        />
                    ))}
                </View>
            </ScrollView>

            {/* 思考指示器 */}
            {props.isThinking && (
                <View className="absolute bottom-20 left-1/2 transform -translate-x-1/2">
                    <ThinkingIndicator />
                </View>
            )}
        </>
    );
} 