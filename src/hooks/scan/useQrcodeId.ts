import Taro from "@tarojs/taro"
import { useEffect } from "react"
import { useState } from "react"
import { getCache, setCache } from "@/business/actions/qrcode"

export const useQrcodeId = () => {
    const [qrcodeId, setQrcodeId] = useState<string | null>(null)

    useEffect(() => {

        	const qrcodeId = getCache('qrCodeId')
        if (!qrcodeId) {
                // onScanQrcode()
                
        } else {
            setQrcodeId(qrcodeId)
        }
    }, [])

    return qrcodeId
}