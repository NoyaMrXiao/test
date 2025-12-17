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
    },
    texts: {
        title: "雪夜加冕者",
        subtitle: "yinhe.odefonts.com",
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
    const { windowWidth, pixelRatio } = Taro.getSystemInfoSync()
    const canvasDisplayWidth = windowWidth
    const DRAW_WIDTH = 750
    const DEFAULT_HEIGHT = DRAW_WIDTH * (1334 / 750)
    const [canvasDisplayHeight, setCanvasDisplayHeight] = useState(DEFAULT_HEIGHT)
    const [canvasDrawHeight, setCanvasDrawHeight] = useState(DEFAULT_HEIGHT)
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
            Taro.showLoading({ title: "生成中..." })

            // 预加载所需图片，避免 draw 时资源缺失
            const [bgInfo, footerInfo, avatarInfo, qrInfo] = await Promise.all([
                Taro.getImageInfo({ src: shareTheme.images.hero }),
                Taro.getImageInfo({ src: shareTheme.images.footer }),
                Taro.getImageInfo({ src: shareTheme.images.avatar }),
                Taro.getImageInfo({ src: shareTheme.images.qr }),
            ])

            const canvasId = "shareCanvas"
            const width = DRAW_WIDTH
            const heroHeight = (bgInfo.height / bgInfo.width) * width
            const footerHeight = (footerInfo.height / footerInfo.width) * width
            const headerHeight = 180
            const descLines = desc.split('\n').map(line => line.trim()).filter(Boolean)
            const descLineHeight = 34
            const descHeight = descLines.length * descLineHeight + 40
            const bottomHeight = 200
            const gap = 24
            const height = heroHeight + gap + headerHeight + gap + descHeight + gap + footerHeight + gap + bottomHeight
            const ctx = Taro.createCanvasContext(canvasId)
            // 对齐实际渲染尺寸，减少裁切/变形
            setCanvasDrawHeight(height)
            setCanvasDisplayHeight((height / width) * canvasDisplayWidth)

            let cursorY = 0

            // 顶部大图
            ctx.drawImage(bgInfo.path, 0, cursorY, width, heroHeight)
            cursorY += heroHeight + gap

            // 头像与标题区域
            const avatarSize = 120
            const avatarX = (width - avatarSize) / 2
            const avatarY = cursorY
            ctx.save()
            ctx.beginPath()
            ctx.arc(avatarX + avatarSize / 2, avatarY + avatarSize / 2, avatarSize / 2, 0, Math.PI * 2)
            ctx.clip()
            ctx.drawImage(avatarInfo.path, avatarX, avatarY, avatarSize, avatarSize)
            ctx.restore()
            cursorY += avatarSize + 10

            ctx.setFillStyle(shareTheme.colors.text)
            ctx.setFontSize(40)
            ctx.setTextAlign("center")
            ctx.fillText(shareTheme.texts.title, width / 2, cursorY + 40)
            cursorY += 70

            ctx.setFontSize(24)
            ctx.fillText(shareTheme.texts.subtitle, width / 2, cursorY + 20)
            cursorY += 44 + gap

            // 诗文/描述
            ctx.setFillStyle(shareTheme.colors.bg)
            ctx.fillRect(0, cursorY - gap / 2, width, descHeight + gap)
            ctx.setFillStyle(shareTheme.colors.text)
            ctx.setFontSize(28)
            ctx.setTextAlign("center")
            descLines.forEach((line, idx) => {
                ctx.fillText(line, width / 2, cursorY + idx * descLineHeight + 10)
            })
            cursorY += descHeight + gap

            // 底部大图
            ctx.drawImage(footerInfo.path, 0, cursorY, width, footerHeight)
            cursorY += footerHeight + gap

            // 底部信息条
            ctx.setFillStyle(shareTheme.colors.bg)
            ctx.fillRect(0, cursorY, width, bottomHeight)
            ctx.setFillStyle(shareTheme.colors.text)
            ctx.setFontSize(32)
            ctx.setTextAlign("left")
            ctx.fillText(data.year, 40, cursorY + 64)
            ctx.setFontSize(52)
            ctx.fillText(data.date, 40, cursorY + 120)

            const qrSize = 160
            ctx.drawImage(qrInfo.path, width - qrSize - 40, cursorY + (bottomHeight - qrSize) / 2, qrSize, qrSize)

            await new Promise<void>((resolve) => ctx.draw(false, resolve))

            const { tempFilePath } = await Taro.canvasToTempFilePath({
                canvasId,
                width,
                height,
                destWidth: width * pixelRatio,
                destHeight: height * pixelRatio,
            })

            await Taro.saveImageToPhotosAlbum({ filePath: tempFilePath })
            Taro.showToast({ title: "已保存到相册", icon: "success" })
        } catch (error) {
            Taro.showToast({ title: "生成失败，请重试", icon: "none" })
            console.error(error)
        } finally {
            Taro.hideLoading()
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
                            {shareTheme.texts.title}
                        </Text>
                        <Text className="text-sm" style={shareStyles.fancy}>
                            {shareTheme.texts.subtitle}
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
                    <Image src={shareTheme.images.qr} mode="aspectFill" className="w-16 h-16" />
                </View>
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
                className="fixed opacity-0 pointer-events-none"
                style={{
                    width: `${canvasDisplayWidth}px`,
                    height: `${canvasDisplayHeight}px`,
                    left: "-9999px",
                    top: 0,
                }}
                width={`${DRAW_WIDTH}px`}
                height={`${canvasDrawHeight}px`}
            />
        </AppContainer>
    )
} 
