import Taro from "@tarojs/taro"
import { useEffect } from "react"
import { useState } from "react"

export const useDeviceId = () => {
    const [deviceId, setDeviceId] = useState<string | null>(null)
    useEffect(() => {
        const deviceId = Taro.getStorageSync('deviceId') || null
        setDeviceId(deviceId)
    }, [])
    return deviceId
}