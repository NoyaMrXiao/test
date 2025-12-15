import { AppContainer } from "@/components/layout"
import { Image, View, Text, Canvas } from "@tarojs/components"
import { useCallback, useState } from "react"
import Taro from "@tarojs/taro"
import { Button } from "@/components"

function getTodayParts() {
    const now = new Date()
    const year = String(now.getFullYear())
    const month = String(now.getMonth() + 1).padStart(2, "0")
    const day = String(now.getDate()).padStart(2, "0")
    return { year, date: `${month}/${day}` }
}

const imgUrl = "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/bg/image%20386.png"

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
            const bgInfo = await Taro.getImageInfo({ src: imgUrl })
            const canvasId = "shareCanvas"
            const width = 750
            const height = 1334
            const ctx = Taro.createCanvasContext(canvasId)

            const bgHeight = (bgInfo.height / bgInfo.width) * width
            ctx.drawImage(bgInfo.path, 0, 0, width, bgHeight)

            ctx.setFillStyle("#69383A")
            ctx.fillRect(0, bgHeight, width, height - bgHeight)

            ctx.setFillStyle("#FFFFFF")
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
                textColor: '#000'
            }}
            backgroundColor="#ffffff"
        >
            <View className="flex flex-col items-center pt-8">
                <View className="w-full flex justify-between items-center text-white bg-[#69383A] p-10">
                    <View className="text-right text-white bottom-2 right-2 text-sm">
                        <Text className="block text-xs" style={{
                            fontFamily: "SnellRoundhand"
                        }}>{data.year}</Text>
                        <Text className="text-3xl font-bold" style={{
                            fontFamily: "SnellRoundhand"
                        }}>{data.date}</Text>
                    </View>
                    <View className="flex gap-1 text-white items-end">
                        <Text className="text-base">Syxma</Text>
                        <Image
                            src="https://odefonts.oss-cn-shanghai.aliyuncs.com/static/avatar.png"
                            className="w-10 h-10 rounded-full"
                            mode="aspectFill"
                        />
                    </View>
                </View>
                <Image
                    mode="widthFix"
                    className="w-full"
                    src={imgUrl}
                />
                <View className="w-full flex gap-10 flex-col text-center justify-between items-center text-white bg-[#69383A] p-10">
                    <Text className="text-2xl text-center  block">
                        “草色遥看近却无。”
                    </Text>
                    <Text className="text-xs text-center leading-relaxed whitespace-pre-line">
                        {desc}
                    </Text>
                    <Text
                        style={{
                            fontFamily: "Silver Garden"
                        }}
                        className="text-base pt-2 text-center  block">
                        Die Rose ist ohne Warum;
                        <Text className="block">
                            sie blühet,weil sie blühet.
                        </Text>
                    </Text>
                    <Button
                        className="mt-4 w-full rounded-full bg-white text-black"
                        onClick={drawShareImage}
                        loading={isSaving}
                    >
                        生成并保存分享图
                    </Button>
                </View>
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
