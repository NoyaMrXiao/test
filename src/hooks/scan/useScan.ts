import { useLoad } from "@tarojs/taro"
import { setCache } from '@/business/actions/qrcode'
import { useState } from "react"
import { bindMachine } from "@/business/actions/api"
import { detectScanEntry } from '@/utils/scanDetection'
import { WechatLaunchOptions } from '@/types'
import { createScanRecord } from '@/business/actions/api_ll'

export const useScan = () => {
	const [isScan, setIsScan] = useState(false)

	useLoad((options) => {
		console.log('🔍 useScan - 检测扫码进入...', options)
		
		// 首先检测是否真正通过扫码进入（严格模式：只允许 scene=1011）
		const scanResult = detectScanEntry(options as WechatLaunchOptions)
		
		if (scanResult.isScanEntry) {
			console.log('✅ 确认通过扫码进入，开始处理二维码数据')
			
			// 只有在确认扫码进入的情况下才处理二维码数据
			if (options.query && options.query.q) {
				const decodedUrl = decodeURIComponent(options.query.q)
				console.log('二维码链接：', decodedUrl)
				
				// 进一步解析 decodedUrl 获取所需的参数
				// 参数存在?id=6,那就获取6
				const id = decodedUrl.split('?id=')[1]
				
				if (id) {
					console.log('🆔 提取到二维码ID:', id)
					
					// 绑定机器
					bindMachine(id)
					
					// 缓存二维码ID
					setCache('qrCodeId', id)
					
					// 后台调用创建扫码记录API
					createScanRecord(id, false).catch(err => {
						console.error('创建扫码记录失败（后台运行）:', err)
						// 后台运行，不显示错误提示，只记录日志
					})
					
					// 设置扫码状态
					setIsScan(true)
					
					console.log('✅ 二维码ID已缓存，扫码状态已设置')
				} else {
					console.log('⚠️ 未找到有效的二维码ID')
				}
			} else if (scanResult.qrCodeId) {
				// 如果从其他方式获取到二维码ID，也进行缓存
				console.log('🆔 从扫码检测结果获取二维码ID:', scanResult.qrCodeId)
				
				bindMachine(scanResult.qrCodeId)
				setCache('qrCodeId', scanResult.qrCodeId)
				
				// 后台调用创建扫码记录API
				createScanRecord(scanResult.qrCodeId, false).catch(err => {
					console.error('创建扫码记录失败（后台运行）:', err)
					// 后台运行，不显示错误提示，只记录日志
				})
				
				setIsScan(true)
			}
		} else {
			console.log('❌ 非扫码进入，不缓存二维码数据')
			console.log('📊 进入方式:', scanResult.scanMethod || '未知')
			console.log('📱 scene 参数:', options.scene)
			
			// 非扫码进入，确保不设置扫码状态
			setIsScan(false)
		}
	})

	return {
		isScan
	}
}