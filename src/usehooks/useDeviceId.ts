import Taro from "@tarojs/taro"
import { useEffect } from "react"
import { useState } from "react"
import { getCache, setCache } from "@/actions/device"

export const useDeviceId = () => {
    const [deviceId, setDeviceId] = useState<string | null>(null)

    useEffect(() => {

        const deviceId = getCache('deviceId')
        if (!deviceId) {
                // onScanDevice()
                
        } else {
            setDeviceId(deviceId)
        }
    }, [])

    return deviceId
}