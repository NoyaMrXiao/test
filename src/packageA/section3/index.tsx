import { View, Text, Image, ScrollView } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { SectionContainer } from "@/components";
import { Button } from "@/components";
import { useEffect, useState } from "react";
import { trackEvent } from "@/business/actions/api";
import { TabContain } from "@/components/layout";
import { changeLightEffect } from "@/business/actions/api_ll";

export default function Section3() {

    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const updateLocalSteps = (data: Record<string, any>) => {
        const existing = Taro.getStorageSync('stepsRecord') || {};
        Taro.setStorageSync('stepsRecord', { ...existing, ...data });
    };

    useEffect(() => {
        trackEvent("进入section3");
    }, []);

    const choiceList = [
        {
            id: "slightly-sweet-warm",
            text: "有点甜 有点暖",
            defaultImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection01-slightly-sweet-warm-default.webp",
            selectedImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection01-slightly-sweet-warm-selected.webp"
        },
        {
            id: "cool-clean",
            text: "清清凉凉 很干净",
            defaultImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection02-cool-clean-default.webp",
            selectedImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection02-cool-clean-selected.webp"
        },
        {
            id: "warm-cozy",
            text: "暖暖的 很安心",
            defaultImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection03-warm-cozy-default.webp",
            selectedImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection03-warm-cozy-selected.webp"
        },
        {
            id: "fresh-cut-fruit",
            text: "像水果刚切开",
            defaultImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection04-fresh-cut-fruit-default.webp",
            selectedImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection04-fresh-cut-fruit-selected.webp"
        },
        {
            id: "mildly-sweet",
            text: "微甜 但不腻",
            defaultImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection05-mildly-sweet-not-heavy-default.webp",
            selectedImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection05-mildly-sweet-not-heavy-selected.webp"
        },
        {
            id: "slightly-mature",
            text: "稍微成熟一点",
            defaultImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection06-slightly-mature-default.webp",
            selectedImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection06-slightly-mature-selected.webp"
        },
        {
            id: "a-bit-cute",
            text: "有一点点可爱",
            defaultImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection07-a-bit-cute-default.webp",
            selectedImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection07-a-bit-cute-selected.webp"
        },
        {
            id: "woody-calm",
            text: "偏木头 偏安静",
            defaultImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection08-woody-calm-default.webp",
            selectedImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection08-woody-calm-selected.webp"
        },
        {
            id: "gentle-not-harsh",
            text: "很温柔 不刺激",
            defaultImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection09-gentle-not-harsh-default.webp",
            selectedImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection09-gentle-not-harsh-selected.webp"
        },
        {
            id: "night-feel",
            text: "有夜晚的感觉",
            defaultImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection10-night-feel-default.webp",
            selectedImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection10-night-feel-selected.webp"
        },
        {
            id: "quiet-introverted",
            text: "偏安静 偏内向",
            defaultImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection11-quiet-introverted-default.webp",
            selectedImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection11-quiet-introverted-selected.webp"
        },
        {
            id: "cool-awake",
            text: "有点冷 但很清醒",
            defaultImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection12-cool-awake-default.webp",
            selectedImage: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/step3-img%202/selection12-cool-awake-selected.webp"
        }
    ];

    const toggleChoice = (id: string) => {
        setSelectedIds((prev) => {
            if (prev.includes(id)) {
                const next = prev.filter((itemId) => itemId !== id);
                updateLocalSteps({ step3Choices: next });
                return next;
            }
            if (prev.length >= 3) {
                Taro.showToast({
                    title: "最多选择 3 个方向",
                    icon: "none",
                    duration: 1200
                });
                return prev;
            }
            const next = [...prev, id];
            updateLocalSteps({ step3Choices: next });
            return next;
        });
    };

    return (
        <SectionContainer subtitle="调整你的气味特质:" tag={3} className="">
            <View className="px-5 flex flex-col gap-2 my-12 text-center">
                <Text className="text-2xl font-bold">
                    “微调你的气味。”
                </Text>
                <Text className="block text-sm  text-gray-700">
                    不需要懂香水，跟着感觉选就好。
                </Text>
            </View>
            <ScrollView
                className=""
                scrollY
                style={{ height: '60vh' }}
            >
                <View className="grid px-6 grid-cols-2 gap-4">
                    {
                        choiceList.map((item,index) => {
                            const isSelected = selectedIds.includes(item.id);
                            return (
                            <View
                                key={index}
                                className="flex justify-center flex-col items-center"
                                onClick={() => toggleChoice(item.id)}
                            >
                                <View className={`overflow-hidden flex justify-center flex-col items-center relative rounded-2xl border-2 ${isSelected ? "shadow-2xl shadow-black/40 border-black/25" : "shadow-xl shadow-black/20 border-gray-300"} transition-all duration-200`}>
                                    <Image
                                        src={isSelected ? item.selectedImage : item.defaultImage}
                                        className="w-36 h-32"
                                        mode="aspectFill"
                                    />
                                    <Text className="block font-bold text-center -translate-y-2 text-sm text-black">
                                        {item.text}
                                    </Text>
                                </View>
                            </View>
                            );
                        })
                    }
                </View>
                <View className="h-32"></View>
            </ScrollView>
            <View className="fixed bottom-0 w-full">
                <TabContain className="">
                    <Button
                        onClick={() => {
                            if (selectedIds.length === 0) {
                                Taro.showToast({ title: "请至少选择 1 个方向", icon: "none" });
                                return;
                            }
                            trackEvent("section3_点击下一步");
                            changeLightEffect(5);
                            Taro.navigateTo({
                                url: `/packageB/custom-name/index`,
                            });
                        }}
                        className={`mx-auto max-w-56 ${selectedIds.length === 0 ? "bg-gray-300 text-gray-500 border-gray-300" : ""}`}
                        disabled={selectedIds.length === 0}
                    >
                        {selectedIds.length >= 3 ? "下一步" : `选择方向（${selectedIds.length}/3）`}
                    </Button>
                </TabContain>
            </View>

        </SectionContainer>
    );
}
