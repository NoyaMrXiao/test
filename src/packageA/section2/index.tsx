import { useState, useEffect, useMemo } from "react";
import { View, Text, Image } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { SectionContainer } from "@/components";
import { Button } from "@/components";
import { trackEvent } from "@/actions/api";
import { tarotCardBack } from "@/assets";

type FrontFace = {
    title: string
    image: string
    desc: string
    year: string
    date: string
}

export function getTodayParts() {
    const now = new Date()
    const year = String(now.getFullYear())
    const month = String(now.getMonth() + 1).padStart(2, "0")
    const day = String(now.getDate()).padStart(2, "0")
    return { year, date: `${month}/${day}` }
}

function CardFront({ data }: { data: FrontFace }) {
    const numericStyle = useMemo(() => ({ fontFamily: "SnellRoundhand" }), [])

    return (
        <View
            className="relative flex flex-col gap-1 h-full w-full items-center justify-center overflow-hidden"
            style={{
                backgroundImage: "url('https://odefonts.oss-cn-shanghai.aliyuncs.com/static/bg/card-front-bg.svg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <Text className="text-bold max-w-48 text-center text-xl">
                {data.title}
            </Text>
            <Image
                src={data.image}
                className="w-32"
                mode="widthFix"
            />
            <Text className="text-xs max-w-44 text-center">
                {data.desc}
            </Text>
            <View className="absolute text-right bottom-2 right-2 text-sm">
                <Text className="block text-xs" style={numericStyle}>{data.year}</Text>
                <Text className="text-3xl font-bold" style={numericStyle}>{data.date}</Text>
            </View>
        </View>
    )
}

function CardBack({ src }: { src: string }) {
    return (
        <View className="h-full w-full">
            <Image
                src={src}
                mode="aspectFill"
                className="h-full w-full"
                showMenuByLongpress
            />
        </View>
    )
}

export default function Section2() {
    const [introText, setIntroText] = useState<string | null>(null)
    const updateLocalSteps = (data: Record<string, any>) => {
        const existing = Taro.getStorageSync('stepsRecord') || {};
        Taro.setStorageSync('stepsRecord', { ...existing, ...data });
    };
    const cardSources: Array<{ uri: string; id: number; front: FrontFace; back?: string }> = [
        {
            uri: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/bg/image%20439.png',
            id: 1,
            back: tarotCardBack,
            front: {
                title: '悸动会被柔光收好，心绪会落在更暖的地方。',
                image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/bg/image%20446.png',
                desc: '你的气味会偏温暖、贴近皮肤，适合放松和独处。',
                year: '2025',
                date: '12/10'
            }
        },
        {
            uri: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/bg/image%20442.png',
            id: 2,
            back: tarotCardBack,
            front: {
                title: '清新如风的选择，点亮日常的小确幸。',
                image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/bg/image%20446.png',
                desc: '你的气味会更干净、透亮，适合出行与社交。',
                year: '2025',
                date: '12/10'
            }
        },
        {
            uri: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/bg/image%20443.png',
            id: 3,
            back: tarotCardBack,
            front: {
                title: '沉静的层次感，会让情绪慢慢沉淀。',
                image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/bg/image%20446.png',
                desc: '你的气味更内敛、线条感强，适合沉思与夜晚。',
                year: '2025',
                date: '12/10'
            }
        },
        {
            uri: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/bg/image%20444.png',
            id: 4,
            back: tarotCardBack,
            front: {
                title: '热烈的能量，预告一场情绪的冒险。',
                image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/bg/image%20446.png',
                desc: '你的气味更饱满、有存在感，适合聚会与庆祝。',
                year: '2025',
                date: '12/10'
            }
        }
    ]
    const [selectedCard, setSelectedCard] = useState<number | null>(null)
    const [isZoomed, setIsZoomed] = useState(false)
    const [showFront, setShowFront] = useState(false)
    const [frontData, setFrontData] = useState<FrontFace | null>(null)

    useEffect(() => {
        Taro.loadFontFace?.({
            family: "SnellRoundhand",
            source: 'url("https://odefonts.oss-cn-shanghai.aliyuncs.com/fonts/SnellRoundhand.ttc")',
            global: true,
        }).catch(() => { })
    }, [])

    useEffect(() => {
        const promptParam = Taro.getCurrentInstance()?.router?.params?.prompt || "";
        const decodedPrompt = decodeURIComponent(promptParam);
        setIntroText(decodedPrompt || null);
        updateLocalSteps({ step2Prompt: decodedPrompt });
        trackEvent("进入section2", { eventProperties: { prompt: decodedPrompt } });
    }, []);

    useEffect(() => {
        if (selectedCard !== null) {
            const timer = setTimeout(() => setIsZoomed(true), 40)
            return () => clearTimeout(timer)
        }
        setIsZoomed(false)
    }, [selectedCard])

    useEffect(() => {
        if (selectedCard !== null) {
            setShowFront(false)
            const timer = setTimeout(() => setShowFront(true), 3000)
            return () => clearTimeout(timer)
        }
        setShowFront(false)
    }, [selectedCard])

    const handleSelect = (index: number) => {
        setSelectedCard(index)
        setFrontData(cardSources[index]?.front || null)
        updateLocalSteps({ step2SelectedCardId: cardSources[index]?.id })
        trackEvent("section2_选择卡片", { eventProperties: { id: cardSources[index]?.id } });
    }

    return (
        <SectionContainer tag={2} className="">
            <View className="px-5 pb-10">
                <View className="mt-10 px-2">
                    {selectedCard === null ? (
                        <>
                            {introText ? (
                                <Text className="block text-center max-w-64 mx-auto text-2xl leading-8 text-gray-900">
                                    “{introText}”
                                </Text>
                            ) : (
                                <>
                                    <Text className="block text-center text-2xl leading-8 text-gray-900">
                                        “为你挑了几张清冷 vibe
                                    </Text>
                                    <Text className="block text-center text-2xl leading-8 text-gray-900">
                                        的幸运签：”
                                    </Text>
                                </>
                            )}
                            <Text className="mt-3 block text-center text-sm text-gray-500">
                                选择一张你喜欢的塔罗牌吧～
                            </Text>
                        </>
                    ) : (
                        <>
                            <Text className="block text-center text-base text-gray-900">
                                此刻属于你
                                <Text className="block">
                                    This moment is yours
                                </Text>
                            </Text>
                            <Text className="mt-3 block text-center text-bold text-2xl">
                                和你的今日幸运签是——
                            </Text>
                        </>
                    )}
                </View>

                {selectedCard === null ? (
                    <View className="mt-8 grid grid-cols-2 gap-4">
                        {cardSources.map((item, index) => (
                            <View
                                key={index}
                                className="relative overflow-hidden rounded-3xl bg-white shadow-lg shadow-gray-300/30"
                                style={{
                                    aspectRatio: "2 / 3",
                                    boxShadow:
                                        "0 10px 26px rgba(0,0,0,0.08), 0 -10px 26px rgba(0,0,0,0.04), 10px 0 26px rgba(0,0,0,0.06), -10px 0 26px rgba(0,0,0,0.06)",
                                }}
                                onClick={() => handleSelect(index)}
                            >
                                <Image
                                    src={item.uri}
                                    mode="aspectFill"
                                    lazyLoad
                                    className="h-full w-full"
                                />
                            </View>
                        ))}
                    </View>
                ) : (
                    <View className="relative my-16 flex min-h-[420px] items-center justify-center">
                        <View
                            className={`absolute inset-0`}
                            onClick={() => setSelectedCard(null)}
                        />
                        <View
                            className="relative overflow-hidden rounded-3xl bg-white"
                            style={{
                                aspectRatio: "2 / 3",
                                width: "70%",
                                maxWidth: "420px",
                                boxShadow:
                                    "0 14px 36px rgba(0,0,0,0.12), 0 -10px 30px rgba(0,0,0,0.06), 12px 0 28px rgba(0,0,0,0.08), -12px 0 28px rgba(0,0,0,0.08)",
                                transform: `scale(${isZoomed ? 1.08 : 0.92})`,
                                transition: "transform 550ms ease, box-shadow 550ms ease",
                                perspective: "1200px",
                            }}
                            onClick={() => setSelectedCard(null)}
                        >
                            <View
                                className="h-full w-full"
                                style={{
                                    transformStyle: "preserve-3d",
                                    transition: "transform 650ms ease",
                                    transform: showFront ? "rotateY(180deg)" : "rotateY(0deg)",
                                }}
                            >
                                <View
                                    className="absolute inset-0 overflow-hidden rounded-3xl"
                                    style={{ backfaceVisibility: "hidden", transform: "rotateY(0deg)" }}
                                >
                                    <CardBack src={cardSources[selectedCard].back || tarotCardBack} />
                                </View>
                                <View
                                    className="absolute inset-0 overflow-hidden rounded-3xl"
                                    style={{
                                        transform: "rotateY(180deg)",
                                        backfaceVisibility: "hidden",
                                    }}
                                >
                                    <CardFront
                                        data={{
                                            ...(frontData || cardSources[selectedCard].front),
                                            ...getTodayParts(),
                                        }}
                                    />
                                </View>
                            </View>
                        </View>

                    </View>
                )}
                {showFront && (
                    <View className="flex justify-center">
                        <Button
                            size="lg"
                            className="w-32 text-xl rounded-full bg-black text-white"
                            onClick={() => {
                                Taro.navigateTo({
                                    url: `/packageA/section3/index`,
                                });
                            }}
                        >
                            下一步
                        </Button>
                    </View>
                )}
                {selectedCard !== null && (
                    <View className="mt-10 flex justify-center">
                        <Text className="text-sm text-gray-700">愿你的期待被温柔回应</Text>
                    </View>
                )}
            </View>
        </SectionContainer>
    );
}
