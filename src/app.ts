import { PropsWithChildren, useState } from 'react'
import { useLaunch, useDidShow, useLoad, useDidHide } from '@tarojs/taro'
import { generateAppSession, trackAppLaunch, trackAppShow, trackAppHide, trackButtonClick } from './actions/api'
import './app.css'
import { setCache } from './actions/device'
import Taro from '@tarojs/taro'
import { routes } from './data/route'
import { request } from './actions/api'
import { createUserBehaviorEvent } from './actions/api'
import { UserInfo, ApiResponse, RequestMethod } from './types'

// 微信登录响应接口
interface WechatLoginResponse {
	user: UserInfo
	accessToken: string
	refreshToken: string
	expiresIn: number
}

function App({ children }: PropsWithChildren<any>) {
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
			createUserBehaviorEvent({
				eventType: 'scan_qrcode',
				eventName: '扫码进入',
				eventProperties: {
					id: id
				}
			})
			setCache('deviceId', id)
			setIsScan(true)
		}
	})

	useLaunch(async () => {
		console.log('App launched.')



		// 加载字体
		Taro.loadFontFace({
			global: true,
			family: 'HYQiHeiY4',
			source: `url("https://odefonts.oss-cn-shanghai.aliyuncs.com/siyuansong/HYQiHei-55S.otf")`,
			success: () => console.log(`Loaded weight HYQiHeiY4`),
			fail: (err) => console.error(`Failed to load weight HYQiHeiY4`, err),
		})

		// 检查本地是否已有用户信息
		const localUserInfo = Taro.getStorageSync('userInfo')

		console.log('本地用户信息:', localUserInfo)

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

		// 📊 追踪应用启动事件（等待设备信息获取完成）
		try {
			await trackAppLaunch()
		} catch (error) {
			console.error('应用启动追踪失败:', error)
		}
	})

	useDidShow(async () => {
		// 📱 每次从后台切回前台时追踪
		const loginRes = await Taro.login()
		console.log('邓丽香', loginRes)

		try {
			await trackAppShow()
		} catch (error) {
			console.error('应用显示追踪失败:', error)
		}
	})

	useDidHide(async () => {
		// 📱 每次从后台切回前台时追踪
		try {
			await trackAppHide()
		} catch (error) {
			console.error('应用显示追踪失败:', error)
		}
	})

	// 执行登录流程
	async function performLogin() {
		try {
			// 获取登录凭证
			const loginRes = await Taro.login()
			console.log('微信登录凭证:', loginRes)

			if (!loginRes.code) {
				console.error('获取微信登录凭证失败')
				Taro.showToast({
					title: '登录失败，请重试',
					icon: 'none'
				})
				return
			}


			// 调用后端登录接口
			const response = await request<WechatLoginResponse>({
				url: routes.launched.userAuth.path,
				isAuthRequired: false,
				options: {
					method: routes.launched.userAuth.method as RequestMethod,
					data: {
						code: loginRes.code,
					}
				}
			})

			console.log('登录响应:', response)

			// 检查响应数据
			if (response) {
				console.log('邓丽香', response)
				const { user, accessToken, refreshToken } = response

				// 保存用户信息和令牌
				Taro.setStorageSync('userInfo', user)
				Taro.setStorageSync('token', accessToken)
				Taro.setStorageSync('refreshToken', refreshToken)

				// 保存 token 过期时间（用于提前刷新）
				const expiresIn = response.expiresIn || 7200 // 默认2小时
				const expiryTime = Date.now() + (expiresIn * 1000)
				Taro.setStorageSync('tokenExpiry', expiryTime.toString())

				console.log('登录成功，用户信息已保存')
				console.log('用户ID:', user.id)
				console.log('用户邮箱:', user.email)
				console.log('是否新用户:', user.isNewUser)

				// 追踪登录成功事件
				createUserBehaviorEvent({
					eventType: 'login',
					eventName: '用户登录成功',
					eventProperties: {
						isNewUser: user.isNewUser,
						loginMethod: 'wechat'
					}
				})

			} else {
				console.error('登录响应数据格式错误')
				Taro.showToast({
					title: '登录失败，请重试',
					icon: 'none'
				})
			}

		} catch (error) {
			console.error('登录请求失败:', error)
			Taro.showToast({
				title: '网络异常，请检查网络连接',
				icon: 'none'
			})
		}
	}

	// children 是将要会渲染的页面
	return children
}

export default App
