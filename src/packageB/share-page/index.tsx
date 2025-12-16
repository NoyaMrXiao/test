import { AppContainer } from "@/components/layout"
import { Image, View, Text, Canvas } from "@tarojs/components"
import { useCallback, useState } from "react"
import Taro from "@tarojs/taro"
import { Button } from "@/components"
import maisui from "@/assets/maisui.svg"

function getTodayParts() {
    const now = new Date()
    const year = String(now.getFullYear())
    const month = String(now.getMonth() + 1).padStart(2, "0")
    const day = String(now.getDate()).padStart(2, "0")
    return { year, date: `${month}/${day}` }
}

const shareTheme = {
    colors: {
        bg: '#69383A',
        text: '#FFFFFF',
        nav: '#000',
    },
    images: {
        hero: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/1.png",
        footer: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/2.png",
        avatar: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/avatar.png",
        qr: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/1.png",
    }
};

const shareStyles = {
    text: { color: shareTheme.colors.text },
    fancy: { color: shareTheme.colors.text, fontFamily: 'Silver Garden' },
    nav: { color: shareTheme.colors.nav },
    sectionBg: { backgroundColor: shareTheme.colors.bg, color: shareTheme.colors.text },
};

export default function SharePage() {
    const data: { year: string; date: string } = getTodayParts()
    const [isSaving, setIsSaving] = useState(false)
    const desc = `
                        你的气质像一束被悄悄提亮的心意
                        带着将见未见时的
                        紧缩与跃动
                        却在被承接的那刻慢慢稳下来

                        光的象征
                        让这份期待变得柔和
                        从清新的明亮
                        一路落入温暖而沉静的底调里
`

    const drawShareImage = useCallback(async () => {
        setIsSaving(true)
        try {
            const bgInfo = await Taro.getImageInfo({ src: shareTheme.images.hero })
            const canvasId = "shareCanvas"
            const width = 750
            const height = 1334
            const ctx = Taro.createCanvasContext(canvasId)

            const bgHeight = (bgInfo.height / bgInfo.width) * width
            ctx.drawImage(bgInfo.path, 0, 0, width, bgHeight)

            ctx.setFillStyle(shareTheme.colors.bg)
            ctx.fillRect(0, bgHeight, width, height - bgHeight)

            ctx.setFillStyle(shareTheme.colors.text)
            ctx.setFontSize(40)
            ctx.setTextAlign("center")
            ctx.fillText("“草色遥看近却无。”", width / 2, bgHeight + 80)

            ctx.setFontSize(24)
            ctx.setTextAlign("left")
            const lines = [
                "你的气质像一束被悄悄提亮的心意",
                "带着将见未见时的",
                "紧缩与跃动",
                "却在被承接的那刻慢慢稳下来",
                "",
                "光的象征",
                "让这份期待变得柔和",
                "从清新的明亮",
                "一路落入温暖而沉静的底调里",
            ]
            const startY = bgHeight + 140
            lines.forEach((line, idx) => {
                ctx.fillText(line, 48, startY + idx * 36)
            })

            ctx.setFontSize(28)
            ctx.setTextAlign("right")
            ctx.fillText(data.year, width - 40, 50)
            ctx.setFontSize(52)
            ctx.fillText(data.date, width - 40, 110)

            await new Promise<void>((resolve) => ctx.draw(false, resolve))

            const { tempFilePath } = await Taro.canvasToTempFilePath({
                canvasId,
                width,
                height,
                destWidth: width,
                destHeight: height,
            })

            await Taro.saveImageToPhotosAlbum({ filePath: tempFilePath })
            Taro.showToast({ title: "已保存到相册", icon: "success" })
        } catch (error) {
            Taro.showToast({ title: "生成失败，请重试", icon: "none" })
            console.error(error)
        } finally {
            setIsSaving(false)
        }
    }, [data.date, data.year])

    return (
        <AppContainer
            showNavigation={true}
            showTabBar={false}
            navigationConfig={{
                title: "分享结果",
                showBack: true,
                textColor: shareStyles.nav.color
            }}
            backgroundColor="#ffffff"
        >
            <View style={shareStyles.sectionBg} className="flex flex-col items-center pt-8">
                <Image
                    mode="widthFix"
                    className="w-full"
                    src={shareTheme.images.hero}
                />
                {/* <View className="w-full flex justify-between items-center text-white bg-[#69383A] p-10">
                   
                    <View className="flex gap-1 text-white items-end">
                        <Text className="text-base">Syxma</Text>

                    </View>
                </View> */}
                <View className="flex items-end">
                    <Image
                        mode='widthFix'
                        src={maisui} className="w-10" />
                    <View className="flex gap-2 flex-col items-center">
                        <Image
                            src={shareTheme.images.avatar}
                            className=" w-10 mb-2 h-10 rounded-full"
                        />
                        <Text className="text-4xl font-bold leading-none" style={shareStyles.text}>
                            雪夜加冕者
                        </Text>
                        <Text className="text-sm" style={shareStyles.fancy}>
                            yinhe.odefonts.com
                        </Text>
                    </View>
                    {/* //翻转180度 */}
                    <Image
                        src={maisui}
                        className="transform w-10"
                        mode='widthFix'
                        style={{ transform: "scaleX(-1)" }}
                    />
                </View>
                <Text className="text-xs text-center leading-relaxed whitespace-pre-line" style={shareStyles.text}>
                    {desc}
                </Text>
                <Image
                    mode="widthFix"
                    className="w-full"
                    src={shareTheme.images.footer}
                />
                <View className="w-full flex gap-10 text-center justify-between items-center text-white p-10" style={shareStyles.sectionBg}>
                    <View className="text-left text-white bottom-2 right-2 text-sm" style={shareStyles.text}>
                        <Text className="block text-xs" style={{
                            fontFamily: "SnellRoundhand",
                            ...shareStyles.text
                        }}>{data.year}</Text>
                        <Text className="text-3xl font-bold" style={{
                            fontFamily: "SnellRoundhand",
                            ...shareStyles.text
                        }}>{data.date}</Text>
                    </View>
                    {/* 二维码 */}
                    <Image src={shareTheme.images.qr} className="w-16 h-16" />
                </View>
                <Button
                    className="mt-4 w-full rounded-full bg-white text-black"
                    onClick={drawShareImage}
                    loading={isSaving}
                >
                    生成并保存分享图
                </Button>
                <Canvas
                    canvasId="shareCanvas"
                    type="2d"
                    className="fixed opacity-0 pointer-events-none"
                    style={{
                        width: "750px",
                        height: "1334px",
                        left: "-9999px",
                        top: 0,
                    }}
                />
            </View>
        </AppContainer>
    )
} 
