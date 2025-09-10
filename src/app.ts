import { PropsWithChildren } from 'react'
import { useLaunch, useDidShow, useDidHide } from '@tarojs/taro'
import { generateAppSession, trackEvent } from './actions/api'
import './app.css'
import Taro from '@tarojs/taro'
import { routes } from './data/route'
import { request } from './actions/api'
import { UserInfo, RequestMethod, WechatLaunchOptions } from './types'
import { detectScanEntry, saveQrCodeId, getQrcodeJumppage } from './utils/scanDetection'
import { getCache } from './actions/qrcode'

// 微信登录响应接口
interface WechatLoginResponse {
	user: UserInfo
	accessToken: string
	refreshToken: string
	expiresIn: number
}

function App({ children }: PropsWithChildren<any>) {


	useLaunch(async () => {


		// 加载字体
		Taro.loadFontFace({
			global: true,
			family: 'HYQiHei',
			source: `url("https://odefonts.oss-cn-shanghai.aliyuncs.com/siyuansong/SourceHanSerifCN-Light.otf")`,
			success: () => console.log(`Loaded weight HYQiHeiY4`),
			fail: (err) => console.error(`Failed to load weight HYQiHeiY4`, err),
		})

		// 检查本地是否已有用户信息
		const localUserInfo = Taro.getStorageSync('userInfo')


		// 如果本地没有用户信息或者没有 accessToken，则进行登录
		if (!localUserInfo.accessToken) {
			console.log('本地无用户信息，开始登录流程...')
			await performLogin()
		} else {
			console.log('用户已登录，openId:', localUserInfo.openid)
			// 可以在这里检查 token 是否过期，如果过期则重新登录
			// TODO: 添加 token 过期检查逻辑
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

			/**
			 * 根据二维码ID获取设备jumpPage信息
			 * GET /qrcode/:qrCodeId/jumppage
			 * 
			 * 路径参数:
			 * - qrCodeId: 二维码ID (必需)
			 * 
			 * 响应:
			 * {
			 *   "success": true,
			 *   "data": {
			 *     "qrCode": "QR_1",
			 *     "machineId": 1,
			 *     "jumpPage": "pages/index/index",
			 *     "deviceName": "香水定制机001",
			 *     "location": "上海陆家嘴",
			 *     "isActive": true
			 *   },
			 *   "message": "获取设备jumpPage信息成功",
			 *   "timestamp": "2024-01-15T14:30:00.000Z"
			 * }
			 * 
			 * 错误响应:
			 * {
			 *   "success": false,
			 *   "error": {
			 *     "code": "QR_CODE_NOT_FOUND",
			 *     "message": "未找到对应的二维码映射"
			 *   },
			 *   "timestamp": "2024-01-15T14:30:00.000Z"
			 * }
			 */
			console.log('扫码检测结果:', scanResult)
			if (scanResult.qrCodeId) {
				// 根据二维码ID获取设备jumpPage信息
				const jumpPage = await getQrcodeJumppage(scanResult.qrCodeId || '')
				console.log('jumpPage', jumpPage)
				if (jumpPage?.jumpPage) {
					Taro.reLaunch({
						url: jumpPage.jumpPage
					})
					console.log('jumpPage', jumpPage)
				}
			}

		}

		// 📱 每次从后台切回前台时追踪
		try {
			await trackEvent('应用显示')
		} catch (error) {
			console.error('应用显示追踪失败:', error)
		}
	})


	useDidHide(async () => {
		// 📱 每次从后台切回前台时追踪
		try {
			await trackEvent('应用隐藏')
		} catch (error) {
			console.error('应用隐藏追踪失败:', error)
		}
	})

	// 执行登录流程
	async function performLogin() {
		try {
			// 获取登录凭证
			const loginRes = await Taro.login()

			if (!loginRes.code) {
				console.error('获取微信登录凭证失败')
				// Taro.showToast({
				// 	title: '登录失败，请重试',
				// 	icon: 'none'
				// })
				return
			}


			// 调用后端登录接口
			const response = await request<WechatLoginResponse>({
				url: routes.launched.userAuth.path,
				isAuthRequired: false,
				showLoading: false,
				options: {
					method: routes.launched.userAuth.method as RequestMethod,
					data: {
						code: loginRes.code,
						qrCodeId: getCache('qrCodeId')
					}
				}
			})


			// 检查响应数据
			if (response) {
				const { user, accessToken, refreshToken } = response

				// 保存用户信息和令牌
				Taro.setStorageSync('userInfo', user)
				Taro.setStorageSync('token', accessToken)
				Taro.setStorageSync('refreshToken', refreshToken)

				// 保存 token 过期时间（用于提前刷新）
				const expiresIn = response.expiresIn || 7200 // 默认2小时
				const expiryTime = Date.now() + (expiresIn * 1000)
				Taro.setStorageSync('tokenExpiry', expiryTime.toString())
				// 追踪登录成功事件
				trackEvent('用户登录成功', {
					eventProperties: {
						loginMethod: 'wechat',
						userInfo: user,
					}
				})

			} else {
				console.error('登录响应数据格式错误')
				// Taro.showToast({
				// 	title: '登录失败，请重试',
				// 	icon: 'none'
				// })
			}

		} catch (error) {
			console.error('登录请求失败:', error)
			Taro.showToast({
				title: '网络异常，请检查网络连接',
				icon: 'none'
			})
		}
	}

	// 检查是否真正是是扫码进入
	function checkIsScan(options: WechatLaunchOptions) {
		console.log('🔍 开始检查扫码进入...', options)

		// 使用工具函数检测扫码进入
		const scanResult = detectScanEntry(options)

		// 获取进入方式描述
		const entryMethod = getSceneDescription(options.scene || 0)

		// 追踪用户进入方式事件（事件名包含scene值）
		const eventName = `用户进入方式_scene${options.scene || 0}`
		trackEvent(eventName, {
			eventProperties: {
				scene: options.scene,
				entryMethod: entryMethod,
				isScanEntry: scanResult.isScanEntry,
				scanMethod: scanResult.scanMethod,
				qrCodeId: scanResult.qrCodeId,
				decodedUrl: scanResult.decodedUrl,
				query: options.query,
				referrerInfo: options.referrerInfo,
				timestamp: new Date().toISOString()
			}
		})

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
			// 先追踪进入方式事件
			await trackEvent(`用户进入方式_scene${scene}`, {
				eventProperties: {
					scene: scene,
					entryMethod: sceneDescription,
					isScanEntry: true, // 虽然是禁止的，但仍然是扫码进入
					scanMethod: 'qrcode_scan',
					isForbidden: true, // 标记为禁止的进入方式
					timestamp: new Date().toISOString()
				}
			})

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

			// 追踪禁止进入方式重定向事件（事件名包含scene值）
			await trackEvent(`禁止进入方式重定向_scene${scene}`, {
				eventProperties: {
					scene: scene,
					sceneDescription: sceneDescription,
					redirectTo: '/pages/index/index',
					timestamp: new Date().toISOString()
				}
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
