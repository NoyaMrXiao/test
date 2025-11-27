import { View, Input, Image } from '@tarojs/components'
import { send } from '../../assets'

interface ChatInputProps {
    value: string
    placeholder: string
    onInput: (e: any) => void
    onSend: () => void
    disabled?: boolean
    showHint?: boolean
    hintText?: string
}

export function ChatInput({
    value,
    placeholder,
    onInput,
    onSend,
}: ChatInputProps) {


    return (
        <View
            className="bg-bg-secondary backdrop-blur-glass rounded-t-3xl  shadow-glass transition-all duration-300"
            style={{
                zIndex: 200,
            }}
        >
            <View className="flex px-3 items-center gap-2">
                <Input
                    value={value}
                    onInput={onInput}
                    placeholder={placeholder}
                    className="w-full m-4 mb-6 p-3 border bg-white border-gray-light/50 rounded-full text-sm text-black focus:border-primary transition-colors font-sans"
                    placeholderClass="text-black font-sans"
                    adjustPosition={true}
                />
                <View
                    className="w-10 h-10 bg-black rounded-full flex-shrink-0 flex items-center justify-center transition-all duration-200 active:scale-95 active:bg-black/80"
                    onClick={onSend}
                >
                    <Image
                        src={send}
                        className="w-8 h-8"
                        style={{ filter: 'brightness(0) invert(1)' }}
                    />
                </View>
            </View>
        </View>
    )
} 