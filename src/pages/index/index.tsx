import React, { useCallback, memo, useState } from 'react'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { trackButtonClick } from '../../actions/api'
import { AppContainer } from '../../components/layout'
import { bottle, logo } from '@/assets'
import { Button } from '@/components'

// 使用memo优化组件渲染
const BrandLogo = memo(() => (
  <View className='flex flex-col items-center justify-center mb-40'>
    <Image src={logo} className='w-20 h-20 object-contain' />
    <Text className='text-lg text-white font-medium mt-3'>ODE</Text>
    <Text className='text-sm text-white/80 mt-1'>AI个性化香水定制</Text>
  </View>
))

const CoreValue = memo(() => (
  <View className='flex-1 flex flex-col justify-center items-center'>
    <Text className='text-2xl font-bold text-white mb-4 text-center'>
      AI精准匹配 · 立即体验
    </Text>
    
    <Text className='text-white/90 text-center text-base leading-relaxed mb-8 px-4'>
      智能算法分析喜好，<Text className='font-semibold'>2分钟</Text>生成专属配方
    </Text>
  </View>
))

const BottomSection = memo(({ onStartTest }: { onStartTest: () => void }) => (
  <View className='flex flex-col items-center'>
    <View className='pb-12 w-full flex justify-center'>
      <Button
        className='w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-lg flex items-center justify-center'
        onClick={onStartTest}
      >
        <Text className='text-white text-sm font-bold text-center'>
          开始定制
        </Text>
      </Button>
    </View>
  </View>
))

// 错误状态组件
const ErrorState = memo(({ onRefresh }: { onRefresh: () => void }) => (
  <View className='flex flex-col items-center justify-center py-16'>
    <View className='w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4'>
      <Text className='text-2xl'>⚠️</Text>
    </View>
    <Text className='text-gray-600 text-lg mb-2'>加载失败</Text>
    <Text className='text-gray-400 text-sm mb-4'>请检查网络连接后重试</Text>
    <Button
      variant='primary'
      size='sm'
      onClick={onRefresh}
      className='px-4 py-2'
    >
      重新加载
    </Button>
  </View>
))

const Index = () => {
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [showRefreshHint, setShowRefreshHint] = useState(false)
  const [showRefreshSuccess, setShowRefreshSuccess] = useState(false)
  const [hasError, setHasError] = useState(false)

  const handleStartTest = useCallback(async () => {
    // 提供震动反馈
    Taro.vibrateShort()

    // 📊 追踪开始测试按钮点击
    try {
      await trackButtonClick('start_test', '开始测试', '/pages/index/index', {
        page_source: 'homepage'
      })
    } catch (error) {
      console.error('开始测试追踪失败:', error)
    }

    // 跳转到测试页面
    Taro.navigateTo({
      url: '/packageA/test-questions/test'
    })
  }, [])

  // 下拉刷新处理函数
  const handleRefresh = useCallback(async () => {
    if (isRefreshing) return
    
    setIsRefreshing(true)
    setHasError(false)
    
    try {
      // 模拟刷新操作，这里可以添加实际的数据刷新逻辑
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setShowRefreshSuccess(true)
      setTimeout(() => {
        setShowRefreshSuccess(false)
      }, 2000)
      
      Taro.showToast({
        title: '刷新成功',
        icon: 'success',
        duration: 1500
      })
    } catch (error) {
      console.error('刷新失败:', error)
      setHasError(true)
      Taro.showToast({
        title: '刷新失败',
        icon: 'error',
        duration: 1500
      })
    } finally {
      setIsRefreshing(false)
    }
  }, [isRefreshing])

  // 下拉刷新开始
  const handleRefresherPulling = useCallback(() => {
    setShowRefreshHint(true)
  }, [])

  // 下拉刷新结束
  const handleRefresherRestore = useCallback(() => {
    setShowRefreshHint(false)
  }, [])

  // 手动刷新
  const handleManualRefresh = useCallback(() => {
    handleRefresh()
  }, [handleRefresh])

  return (
    <AppContainer
      showTabBar={true}
      backgroundColor="#f8f9fa"
      className='h-screen flex flex-col'
    >
      <ScrollView
        className="flex-1"
        scrollY
        scrollWithAnimation
        refresherEnabled={true}
        refresherTriggered={isRefreshing}
        onRefresherRefresh={handleRefresh}
        onRefresherPulling={handleRefresherPulling}
        onRefresherRestore={handleRefresherRestore}
        refresherBackground="#f8f9fa"
        refresherDefaultStyle="black"
        refresherThreshold={80}
      >
        <View className='h-screen pt-10 flex flex-col relative'>
          {/* 背景图片 */}
          <Image 
            src='https://odefonts.oss-cn-shanghai.aliyuncs.com/static/images/bg.gif' 
            className='w-full h-full object-cover absolute top-0 left-0 z-0' 
            mode='aspectFill'
          />
          
          {/* 背景遮罩 */}
          <View className='absolute top-0 left-0 w-full h-full bg-black/10 z-10' />
          
          {/* 下拉刷新提示 */}
          {showRefreshHint && !isRefreshing && (
            <View className="flex items-center justify-center py-2 mb-2 bg-emerald-50 rounded-lg border border-emerald-200 mx-4 mt-4">
              <View className="flex items-center space-x-2">
                <View className="w-3.5 h-3.5 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin"></View>
                <Text className="text-xs text-emerald-600">下拉刷新页面</Text>
              </View>
            </View>
          )}
          
          {/* 刷新状态指示器 */}
          {isRefreshing && (
            <View className="flex items-center justify-center py-2 mb-3 mx-4 mt-4">
              <View className="flex items-center space-x-2">
                <View className="w-3.5 h-3.5 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin"></View>
                <Text className="text-xs text-emerald-600">正在刷新...</Text>
              </View>
            </View>
          )}
          
          {/* 刷新成功提示 */}
          {showRefreshSuccess && (
            <View className="flex items-center justify-center py-2 mb-3 bg-green-50 rounded border border-green-200 animate-fade-in mx-4 mt-4">
              <View className="flex items-center space-x-2">
                <View className="w-3.5 h-3.5 bg-green-500 rounded-full flex items-center justify-center">
                  <Text className="text-white text-[10px]">✓</Text>
                </View>
                <Text className="text-xs text-green-600">刷新成功</Text>
              </View>
            </View>
          )}
          
          {/* 主要内容区域 */}
          <View className='flex-1 flex justify-between flex-col px-6 py-8 relative z-20'>
            {hasError ? (
              <ErrorState onRefresh={handleManualRefresh} />
            ) : (
              <>
                <BrandLogo />
                <CoreValue />
                <BottomSection onStartTest={handleStartTest} />
              </>
            )}
          </View>
        </View>
      </ScrollView>
    </AppContainer>
  )
}

export default memo(Index)

