import { View, Text, Image, Canvas } from '@tarojs/components'
import Taro, { useLoad, navigateTo, showToast } from '@tarojs/taro'
import { useState } from 'react'
import { AppContainer } from '@/components/layout'
import { Button, Card, Badge } from '@/components'

export default function Share() {
  const [shareLink, setShareLink] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  // 模拟配方数据
  const formula = {
    id: 1,
    name: '夜幕魅影',
    description: '神秘性感，适合夜店氛围',
    type: '木质调',
    notes: ['黑胡椒', '雪松', '琥珀'],
    rating: 4.8,
    usageCount: 12,
    imageUrl: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/julia-zolotova-M_xIaxQE3Ms-unsplash.jpg',
    userExpression: '我希望在重要场合展现出成熟稳重的气质，让人印象深刻',
    personalityMatch: '适合追求品质生活、注重细节的你',
    qrCodeUrl: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/share-qr-code.png',
    experienceTime: '2024年1月15日 晚上8:30',
    experienceLocation: '上海静安寺DIODE旗舰店',
    userAvatar: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/user-avatar.jpg',
    userName: 'DIODE用户',
    // 备用数据
    fallbackQrCode: true, // 使用绘制的二维码替代
    fallbackAvatar: true, // 使用绘制的头像替代
    fallbackImage: true   // 使用绘制的配方图片替代
  }

  useLoad(() => {
    console.log('分享页面加载')
  })

  const handleShare = async () => {
    setIsGenerating(true)

    try {
      Taro.showLoading({ title: '生成中...' })

      // 加载字体
      await new Promise<void>((resolve) => {
        Taro.loadFontFace({
          global: true,
          family: 'MiSans-Medium',
          source: `url("https://odefonts.oss-cn-shanghai.aliyuncs.com/static/MiSans-Medium.otf")`,
          success: () => {
            console.log('Canvas字体加载成功')
            resolve()
          },
          fail: (err) => {
            console.error('Canvas字体加载失败', err)
            resolve() // 即使失败也继续，使用默认字体
          },
        })
      })

      // 等待DOM渲染完成
      await new Promise(resolve => setTimeout(resolve, 100))

      // 使用Canvas 2D接口
      const query = Taro.createSelectorQuery()
      const res = await new Promise<any>((resolve, reject) => {
        query.select('#shareCanvas')
          .node((res) => {
            if (res && res.node) {
              resolve(res)
            } else {
              reject(new Error('Canvas节点获取失败'))
            }
          })
          .exec()
      })

      const canvas = res.node
      const ctx = canvas.getContext('2d')

      if (!canvas || !ctx) {
        throw new Error('Canvas上下文获取失败')
      }

      // 设置画布尺寸
      const dpr = Taro.getSystemInfoSync().pixelRatio
      const canvasWidth = 375
      const canvasHeight = 600

      canvas.width = canvasWidth * dpr
      canvas.height = canvasHeight * dpr
      ctx.scale(dpr, dpr)

      // 清空画布
      ctx.clearRect(0, 0, canvasWidth, canvasHeight)

      // 绘制背景渐变
      const gradient = ctx.createLinearGradient(0, 0, canvasWidth, canvasHeight)
      gradient.addColorStop(0, 'rgba(42, 97, 252, 0.1)')
      gradient.addColorStop(1, 'rgba(2, 223, 139, 0.1)')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvasWidth, canvasHeight)

      // 绘制卡片背景
      const cardX = 20
      const cardY = 40
      const cardWidth = canvasWidth - 40
      const cardHeight = canvasHeight - 80
      const radius = 16

      ctx.fillStyle = '#ffffff'
      ctx.shadowColor = 'rgba(0, 0, 0, 0.1)'
      ctx.shadowBlur = 10
      ctx.shadowOffsetX = 0
      ctx.shadowOffsetY = 5

            // 绘制圆角矩形 - 使用路径绘制兼容性更好
      ctx.beginPath()
      ctx.moveTo(cardX + radius, cardY)
      ctx.lineTo(cardX + cardWidth - radius, cardY)
      ctx.quadraticCurveTo(cardX + cardWidth, cardY, cardX + cardWidth, cardY + radius)
      ctx.lineTo(cardX + cardWidth, cardY + cardHeight - radius)
      ctx.quadraticCurveTo(cardX + cardWidth, cardY + cardHeight, cardX + cardWidth - radius, cardY + cardHeight)
      ctx.lineTo(cardX + radius, cardY + cardHeight)
      ctx.quadraticCurveTo(cardX, cardY + cardHeight, cardX, cardY + cardHeight - radius)
      ctx.lineTo(cardX, cardY + radius)
      ctx.quadraticCurveTo(cardX, cardY, cardX + radius, cardY)
      ctx.closePath()
      ctx.fill()
      ctx.shadowColor = 'transparent' // 清除阴影

      // 绘制配方图片区域 - 上方圆角
      const imgHeight = 200
      const imgGradient = ctx.createLinearGradient(cardX, cardY, cardX, cardY + imgHeight)
      imgGradient.addColorStop(0, 'rgba(42, 97, 252, 0.2)')
      imgGradient.addColorStop(1, 'rgba(2, 223, 139, 0.2)')
      ctx.fillStyle = imgGradient
      
      ctx.beginPath()
      ctx.moveTo(cardX + radius, cardY)
      ctx.lineTo(cardX + cardWidth - radius, cardY)
      ctx.quadraticCurveTo(cardX + cardWidth, cardY, cardX + cardWidth, cardY + radius)
      ctx.lineTo(cardX + cardWidth, cardY + imgHeight)
      ctx.lineTo(cardX, cardY + imgHeight)
      ctx.lineTo(cardX, cardY + radius)
      ctx.quadraticCurveTo(cardX, cardY, cardX + radius, cardY)
      ctx.closePath()
      ctx.fill()

      // 绘制香水瓶图标
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'
      const bottleX = cardX + cardWidth / 2 - 15
      const bottleY = cardY + imgHeight / 2 - 20
      ctx.fillRect(bottleX, bottleY, 30, 40)
      ctx.fillRect(bottleX + 10, bottleY - 8, 10, 12)

      // 绘制配方信息
      const contentY = cardY + imgHeight + 20

      // 配方名称
      ctx.font = 'bold 20px MiSans-Medium, sans-serif'
      ctx.fillStyle = '#000000'
      ctx.textAlign = 'center'
      ctx.fillText(formula.name, canvasWidth / 2, contentY)

      // 配方描述
      ctx.font = '14px MiSans-Medium, sans-serif'
      ctx.fillStyle = '#666666'
      ctx.fillText(formula.description, canvasWidth / 2, contentY + 25)

      // 绘制用户信息
      const userY = contentY + 50

      // 用户头像
      ctx.fillStyle = '#2A61FC'
      ctx.beginPath()
      ctx.arc(cardX + 20, userY, 15, 0, 2 * Math.PI)
      ctx.fill()

      // 用户图标
      ctx.fillStyle = '#ffffff'
      ctx.beginPath()
      ctx.arc(cardX + 20, userY - 3, 5, 0, 2 * Math.PI)
      ctx.fill()
      ctx.beginPath()
      ctx.arc(cardX + 20, userY + 6, 8, 0, Math.PI)
      ctx.fill()

      // 在线状态
      ctx.fillStyle = '#02DF8B'
      ctx.beginPath()
      ctx.arc(cardX + 30, userY + 10, 3, 0, 2 * Math.PI)
      ctx.fill()

      // 用户名
      ctx.font = 'bold 14px MiSans-Medium, sans-serif'
      ctx.fillStyle = '#000000'
      ctx.textAlign = 'left'
      ctx.fillText(formula.userName, cardX + 45, userY + 5)

      // 用户表达
      const expressionY = userY + 35
      ctx.font = '12px MiSans-Medium, sans-serif'
      ctx.fillStyle = '#333333'
      ctx.textAlign = 'center'

      // 文字换行处理
      const expression = `"${formula.userExpression}"`
      const maxWidth = cardWidth - 40
      const words = expression.split('')
      let line = ''
      let currentY = expressionY

      for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i]
        const metrics = ctx.measureText(testLine)

        if (metrics.width > maxWidth && i > 0) {
          ctx.fillText(line, canvasWidth / 2, currentY)
          line = words[i]
          currentY += 18
        } else {
          line = testLine
        }
      }
      ctx.fillText(line, canvasWidth / 2, currentY)

      // 个性匹配
      ctx.font = '11px MiSans-Medium, sans-serif'
      ctx.fillStyle = '#2A61FC'
      ctx.fillText(`✨ ${formula.personalityMatch}`, canvasWidth / 2, currentY + 20)

      // 时间地点
      const timeLocationY = currentY + 45
      ctx.font = '10px MiSans-Medium, sans-serif'
      ctx.fillStyle = '#666666'
      ctx.textAlign = 'left'

      // 时间
      ctx.fillStyle = '#2A61FC'
      ctx.beginPath()
      ctx.arc(cardX + 20, timeLocationY, 2, 0, 2 * Math.PI)
      ctx.fill()

      ctx.fillStyle = '#666666'
      ctx.fillText(formula.experienceTime, cardX + 30, timeLocationY + 3)

      // 地点
      ctx.fillStyle = '#02DF8B'
      ctx.beginPath()
      ctx.arc(cardX + 20, timeLocationY + 15, 2, 0, 2 * Math.PI)
      ctx.fill()

      ctx.fillStyle = '#666666'
      ctx.fillText(formula.experienceLocation, cardX + 30, timeLocationY + 18)

      // 绘制二维码
      const qrSize = 50
      const qrX = cardX + cardWidth - qrSize - 20
      const qrY = timeLocationY - 10

            // 二维码背景
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(qrX, qrY, qrSize, qrSize)
      
      ctx.strokeStyle = '#2A61FC'
      ctx.lineWidth = 1
      ctx.strokeRect(qrX, qrY, qrSize, qrSize)

      // 二维码图案
      ctx.fillStyle = '#000000'
      ctx.strokeStyle = '#000000'
      ctx.lineWidth = 1
      
      // 三个角的定位框
      const positions = [
        { x: qrX + 3, y: qrY + 3 },
        { x: qrX + qrSize - 15, y: qrY + 3 },
        { x: qrX + 3, y: qrY + qrSize - 15 }
      ]
      
      positions.forEach(pos => {
        // 外框
        ctx.beginPath()
        ctx.rect(pos.x, pos.y, 12, 12)
        ctx.stroke()
        
        // 内部实心方块
        ctx.fillRect(pos.x + 3, pos.y + 3, 6, 6)
      })

      // 随机点阵
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          if ((row < 3 && col < 3) || (row < 3 && col > 4) || (row > 4 && col < 3)) {
            continue
          }
          if (Math.random() > 0.5) {
            ctx.fillRect(qrX + 5 + col * 5, qrY + 5 + row * 5, 2, 2)
          }
        }
      }

      // 扫码文字
      ctx.font = '9px MiSans-Medium, sans-serif'
      ctx.fillStyle = '#666666'
      ctx.textAlign = 'center'
      ctx.fillText('扫码免费领取', qrX + qrSize / 2, qrY + qrSize + 15)

      console.log('Canvas绘制完成，开始导出图片')

      // 导出图片
      const tempFilePath = await new Promise<string>((resolve, reject) => {
        Taro.canvasToTempFilePath({
          canvas: canvas,
          fileType: 'png',
          quality: 1,
          success: (res) => {
            console.log('图片导出成功:', res.tempFilePath)
            resolve(res.tempFilePath)
          },
          fail: (err) => {
            console.error('图片导出失败:', err)
            reject(new Error(`图片导出失败: ${err.errMsg || '未知错误'}`))
          }
        })
      })

      Taro.hideLoading()
      setIsGenerating(false)

      // 直接显示分享菜单
      await Taro.showShareImageMenu({
        path: tempFilePath
      })

    } catch (error) {
      Taro.hideLoading()
      setIsGenerating(false)
      console.error('生成分享图片失败:', error)

      const errorMsg = error instanceof Error ? error.message : '未知错误'
      Taro.showModal({
        title: '生成失败',
        content: `错误信息: ${errorMsg}`,
        showCancel: true,
        confirmText: '重试',
        cancelText: '取消',
        success: (res) => {
          if (res.confirm) {
            setTimeout(() => handleShare(), 1000)
          }
        }
      })
    }
  }

  const navigationConfig = {
    title: '分享配方',
    showBack: true,
    backgroundColor: '#ffffff',
    textColor: 'text-gray-900',
    onBack: () => { Taro.navigateBack() }
  }

  return (
    <AppContainer
      showNavigation={true}
      navigationConfig={navigationConfig}
      backgroundColor="transparent"
      className="flex relative flex-col h-screen bg-gray-100"
    >

      <View className="relative z-10 flex flex-col h-full p-4">

        {/* 主配方卡片 */}
        <View className="mx-0 mb-6 mt-6 rounded-3xl overflow-hidden bg-gradient-to-br from-accent-blue-20 to-accent-green-20 border border-accent-blue/10 backdrop-blur-sm">
          {/* 配方头部 - 图片与基本信息 */}
          <View className="relative mb-6">
            {formula.fallbackImage ? (
              // 使用渐变背景替代图片
              <View className="w-full h-40 bg-gradient-to-br from-accent-blue-30 to-accent-green-30 relative">
                {/* 装饰图案 */}
                <View className="absolute inset-0 bg-gradient-to-t from-accent-blue-20 to-transparent"></View>
                <View className="absolute top-4 right-4 w-16 h-16 bg-white/20 rounded-full"></View>
                <View className="absolute bottom-8 left-8 w-12 h-12 bg-white/10 rounded-full"></View>
                {/* 香水瓶图标 */}
                <View className="absolute inset-0 flex items-center justify-center">
                  <View className="w-12 h-16 bg-white/30 rounded-lg relative">
                    <View className="w-6 h-4 bg-white/50 rounded-t-lg mx-auto -mt-2"></View>
                  </View>
                </View>
              </View>
            ) : (
              <Image
                src={formula.imageUrl}
                className="w-full h-40 object-cover"
                onError={() => {
                  console.log('配方图片加载失败，使用备用方案')
                }}
              />
            )}
            <View className="absolute bottom-4 left-4 right-4">
              <View className="flex items-center justify-between">
                <View>
                  <Text className="text-xl block font-bold text-white mb-1">
                    {formula.name}
                  </Text>
                  <Text className="text-sm text-white/90">
                    {formula.description}
                  </Text>
                </View>
                <Badge variant="primary" className="bg-accent-blue text-white border-accent-blue-30">
                  {formula.type}
                </Badge>
              </View>
            </View>
          </View>

          {/* 用户信息区域 */}
          <View className="px-5 pb-4">
            <View className="flex flex-row items-center gap-3">
              <View className="relative">
                {formula.fallbackAvatar ? (
                  // 使用CSS绘制的头像替代
                  <View className="w-10 h-10 bg-accent-blue rounded-full flex items-center justify-center">
                    {/* 用户图标 */}
                    <View className="relative">
                      {/* 头部 */}
                      <View className="w-3 h-3 bg-white rounded-full mx-auto mb-1"></View>
                      {/* 身体 */}
                      <View className="w-5 h-3 bg-white rounded-t-full"></View>
                    </View>
                  </View>
                ) : (
                  <Image
                    src={formula.userAvatar}
                    className="w-10 h-10 bg-accent-blue rounded-full"
                    mode="aspectFill"
                    onError={() => {
                      // 图片加载失败时的处理
                      console.log('用户头像加载失败，使用备用方案')
                    }}
                  />
                )}
                <View className="absolute -bottom-1 -right-1 w-4 h-4 bg-accent-green rounded-full border-2 border-white"></View>
              </View>
              <View>
                <Text className="text-sm block font-medium text-black">{formula.userName}</Text>
                <Text className="text-xs text-gray-600">分享了专属香氛</Text>
              </View>
            </View>
          </View>

          {/* 用户表达区域 */}
          <View className="mb-6 px-5">
            <Text className="text-sm block text-black leading-relaxed mb-3 text-center">
              "{formula.userExpression}"
            </Text>
            <Text className="text-xs text-accent-blue font-medium text-center">
              ✨ {formula.personalityMatch}
            </Text>
          </View>

          {/* 体验时间和地点 */}
          <View className="mb-4 px-5">
            <View className="flex flex-row items-center justify-between">
              <View className="flex items-center gap-1.5">
                <View className="w-1.5 h-1.5 bg-accent-blue rounded-full"></View>
                <Text className="text-xs font-medium text-black">{formula.experienceTime}</Text>
              </View>
              <View className="flex items-center gap-1.5">
                <View className="w-1.5 h-1.5 bg-accent-green rounded-full"></View>
                <Text className="text-xs font-medium text-black">{formula.experienceLocation}</Text>
              </View>
            </View>
          </View>

          {/* 二维码分享区域 */}
          <View className="p-5">
            <View className="flex flex-row items-center justify-center gap-4">
              {/* 二维码 */}
              <View className="bg-white p-2 rounded-xl shadow-sm border-2 border-accent-blue-20">
                {formula.fallbackQrCode ? (
                  // 使用CSS绘制的二维码图案替代
                  <View className="w-16 h-16 bg-gray-100 relative rounded-lg border border-gray-200">
                    <View className="absolute top-1 left-1 w-3 h-3 border-2 border-black">
                      <View className="w-1 h-1 bg-black m-0.5"></View>
                    </View>
                    <View className="absolute top-1 right-1 w-3 h-3 border-2 border-black">
                      <View className="w-1 h-1 bg-black m-0.5"></View>
                    </View>
                    <View className="absolute bottom-1 left-1 w-3 h-3 border-2 border-black">
                      <View className="w-1 h-1 bg-black m-0.5"></View>
                    </View>
                    <View className="absolute inset-2 flex flex-wrap">
                      {Array.from({ length: 100 }, (_, i) => (
                        <View
                          key={i}
                          className={`w-0.5 h-0.5 ${Math.random() > 0.5 ? 'bg-black' : 'bg-transparent'}`}
                        />
                      ))}
                    </View>
                  </View>
                ) : (
                  <Image
                    src={formula.qrCodeUrl}
                    className="w-16 h-16"
                    mode="aspectFit"
                    onError={() => {
                      // 图片加载失败时的处理
                      console.log('二维码图片加载失败，使用备用方案')
                    }}
                  />
                )}
              </View>

              {/* 扫码文字 */}
              <View className="flex-1">
                <Text className="text-base font-semibold text-black text-center">
                  📱 扫码免费领取同款香氛
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* 分享操作区域 */}
        <View className="mt-auto mb-6">
          <Button
            variant="primary"
            size="lg"
            className="w-full bg-gradient-to-r from-teal-400 to-blue-500 text-white"
            onClick={handleShare}
            disabled={isGenerating}
          >
            {isGenerating ? '正在分享中...' : '立即分享'}
          </Button>
        </View>
      </View>

      {/* 隐藏的Canvas用于生成分享图片 */}
      <Canvas
        canvasId="shareCanvas"
        style={{
          position: 'fixed',
          top: '-9999px',
          left: '-9999px',
          width: '375px',
          height: '600px'
        }}
      />
    </AppContainer>
  )
} 