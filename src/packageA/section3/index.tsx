import { View, Text, Image } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { SectionContainer } from "@/components";
import { Button } from "@/components";
import { useEffect } from "react";
import { trackEvent } from "@/actions/api";

export default function Section3() {

    useEffect(() => {
        trackEvent("进入section3");
    }, []);

    return (
        <SectionContainer tag={3} className="">
            <View className="px-5 pb-10">
                你好，Section3
            </View>
            <Button
                onClick={() => {
                    trackEvent("section3_点击下一步");
                    Taro.navigateTo({
                        url: `/packageB/custom-name/index`,
                    });
                }}
                className=""
            >
                下一步
            </Button>
        </SectionContainer>
    );
}
