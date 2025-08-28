import { useLoad } from "@tarojs/taro"
import { setCache } from '@/actions/qrcode'
import { useState } from "react"

export const useScan = () => {
	const [isScan, setIsScan] = useState(false)

	useLoad((options) => {
		console.log('current', options)
		if (options.q) {
			const decodedUrl = decodeURIComponent(options.q)
			console.log('二维码链接：', decodedUrl)
			// 进一步解析 decodedUrl 获取所需的参数
			// 参数存在?id=6,那就获取6
			const id = decodedUrl.split('?id=')[1]
			console.log('id', id)
			// 追踪日志，从二维码进入
			setCache('qrCodeId', id)
			setIsScan(true)
		}
	})

	return {
		isScan
	}
}