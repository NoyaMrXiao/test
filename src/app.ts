import { PropsWithChildren } from 'react'
import { useLaunch, useDidShow, useDidHide } from '@tarojs/taro'
import { generateAppSession } from './actions/api'
import './app.css'
import Taro from '@tarojs/taro'
import {  WechatLaunchOptions } from './types'
import { detectScanEntry, saveQrCodeId } from './utils/scanDetection'
import { weChatLogin,refreshMachineCode, releaseQuestionnaire, createScanRecord } from './actions/api_ll'
import { initLogManager, flushLogs } from './actions/logManager_ll'
import { setCache } from './actions/qrcode'
import { trackEvent } from './actions/api'

function App({ children }: PropsWithChildren<any>) {

	useLaunch(async () => {
		// 📊 初始化日志管理器（必须最早初始化）
		initLogManager()

		// 加载字体
		Taro.loadFontFace({
			global: true,
			family: 'Songti',
			source: `url("https://odefonts.oss-cn-shanghai.aliyuncs.com/siyuansong/SourceHanSerifCN-Light.otf")`,
			success: () => console.log(`Loaded weight Songti SC`),
			fail: (err) => console.error(`Failed to load weight Songti SC`, err),
		})
		Taro.loadFontFace({
			global: true,
			family: 'Silver Garden',
			source: `url("https://odefonts.oss-cn-shanghai.aliyuncs.com/fonts/Silver-Garden-Font/Silver%20Garden.otf")`,
			success: () => console.log(`Loaded weight Silver Garden`),
			fail: (err) => console.error(`Failed to load weight Silver Garden`, err),
		})
		Taro.loadFontFace({
			global: true,
			family: 'FZXIANGSU12',
			source: `url("https://odefonts.oss-cn-shanghai.aliyuncs.com/fonts/FZXIANGSU12.TTF")`,
			success: () => console.log(`Loaded weight FZXIANGSU12`),
			fail: (err) => console.error(`Failed to load weight FZXIANGSU12`, err),
		})

		// 检查本地是否已有用户信息
		const token = Taro.getStorageSync('token')
		// 如果本地没有用户信息或者没有 accessToken，则进行登录
		if (!token) {
			console.log('本地无用户信息，开始登录流程...')
			await weChatLogin()
		} else {
			console.log('用户已登录，token:', token)
		}

		// 🎯 每次启动小程序都生成新的App会话
		generateAppSession()
	})

	useDidShow(async (options) => {
		console.log('首页展示的options', options)

		if (options) {
			// 先检查是否是禁止的进入方式，如果是则直接重定向，不保存二维码ID
			if (options.scene === 1012 || options.scene === 1013) {
				console.log('🚫 检测到禁止的进入方式，直接重定向，不保存二维码ID')
				await handleForbiddenEntry(options.scene)
				return // 直接返回，不执行后续逻辑
			}

			// 对于允许的进入方式，执行正常的扫码检测和二维码ID保存
			const scanResult = checkIsScan(options as WechatLaunchOptions)

			console.log('扫码检测结果:', scanResult)
			if (scanResult.qrCodeId) {
				// 根据二维码ID获取设备jumpPage信息
				await refreshMachineCode(scanResult.qrCodeId || '')
				setCache('qrCodeId', scanResult.qrCodeId || '')
				
				// 后台调用创建扫码记录API
				createScanRecord(scanResult.qrCodeId, false).catch(err => {
					console.error('创建扫码记录失败（后台运行）:', err)
					// 后台运行，不显示错误提示，只记录日志
				})
				
				// const jumpPage = await getQrcodeJumppage(scanResult.qrCodeId || '')
				// console.log('jumpPage', jumpPage)
				// if (jumpPage?.jumpPage) {
				// 	Taro.reLaunch({
				// 		url: jumpPage.jumpPage
				// 	})
				// 	console.log('jumpPage', jumpPage)
				// }
			}

		}

		// 📱 每次从后台切回前台时追踪
		try {
			await trackEvent('应用显示', {
				pagePath: '/pages/index/index',
				eventProperties: {
				}
			})
		} catch (error) {
			console.error('应用显示追踪失败:', error)
		}
	})

	useDidHide(async () => {
		// 📱 每次切换到后台时追踪
		try {
			await trackEvent('应用隐藏')
			// 切换到后台时，尝试上传未上传的日志
			await releaseQuestionnaire()
			await flushLogs()
		} catch (error) {
			console.error('应用隐藏处理失败:', error)
		}
	})

	
	// 检查是否真正是是扫码进入
	function checkIsScan(options: WechatLaunchOptions) {
		console.log('🔍 开始检查扫码进入...', options)

		// 使用工具函数检测扫码进入
		const scanResult = detectScanEntry(options)

		// 获取进入方式描述
		const entryMethod = getSceneDescription(options.scene || 0)

		// 追踪用户进入方式事件（事件名包含scene值）
		const eventName = `用户进入方式_scene${options.scene || 0}`
	

		// 如果是扫码进入，保存二维码ID
		if (scanResult.isScanEntry) {
			console.log('🔍 扫码进入检测成功，检查二维码ID...')
			console.log('📊 scanResult.qrCodeId:', scanResult.qrCodeId)
			console.log('📊 options.query:', options.query)

			if (scanResult.qrCodeId) {
				console.log('💾 保存二维码ID到缓存:', scanResult.qrCodeId)
				saveQrCodeId(scanResult.qrCodeId)
			} else {
				console.log('⚠️ 扫码进入但未获取到二维码ID')
			}
		} else {
			console.log('❌ 非扫码进入，不保存二维码ID')
		}

		return scanResult
	}

	// 处理禁止的进入方式（scene=1012, 1013）
	async function handleForbiddenEntry(scene: number) {
		const sceneDescription = getSceneDescription(scene)
		console.log('🚫 用户通过禁止的方式进入，准备重定向到首页', sceneDescription)

		try {
			// 显示弹窗告知用户
			await Taro.showModal({
				title: '提示',
				content: `检测到您通过${sceneDescription}进入，请通过扫描机器上的二维码进入小程序，开始您的香氛体验！`,
				showCancel: false,
				confirmText: '我知道了',
				confirmColor: '#007AFF'
			})

			// 重定向到首页
			await Taro.reLaunch({
				url: '/pages/index/index'
			})
		} catch (error) {
			console.error('处理禁止进入方式失败:', error)
		}
	}

	// 获取scene描述
	function getSceneDescription(scene: number): string {
		const sceneMap: { [key: number]: string } = {
			1011: '扫描二维码',
			1012: '长按图片识别二维码',
			1013: '扫描手机相册中选取的二维码',
			1047: '扫描二维码',
			1048: '长按图片识别二维码',
			1049: '手机相册选取二维码'
		}
		return sceneMap[scene] || `未知方式(scene: ${scene})`
	}

	// children 是将要会渲染的页面
	return children
}

export default App
