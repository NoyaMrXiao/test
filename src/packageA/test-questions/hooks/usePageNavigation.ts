import { useState, useRef } from 'react'
import Taro from '@tarojs/taro'

const pageHeight = Taro.getWindowInfo().windowHeight

interface UsePageNavigationProps {
	pageCount: number
}

export const usePageNavigation = ({ pageCount }: UsePageNavigationProps) => {
	const [currentIndex, setCurrentIndex] = useState(0)
	const [visitedPages, setVisitedPages] = useState<Set<number>>(new Set([0]))
	const [isDragging, setIsDragging] = useState(false)
	const [startY, setStartY] = useState(0)
	const [currentY, setCurrentY] = useState(0)
	const [isAnimating, setIsAnimating] = useState(false)
	const containerRef = useRef<any>(null)

	// 记录访问的页面
	const markPageAsVisited = (index: number) => {
		setVisitedPages((prev) => new Set([...prev, index]))
	}

	// 处理下一页
	const handleNext = () => {
		if (currentIndex < pageCount - 1) {
			const nextIndex = currentIndex + 1
			setCurrentIndex(nextIndex)
			markPageAsVisited(nextIndex)
		} else {
			Taro.showToast({
				title: '已完成所有页面',
				icon: 'success',
				duration: 2000,
			})
		}
	}

	// 磁性吸附效果
	const snapToPage = (targetIndex: number) => {
		console.log(
			'snapToPage 被调用，目标页面:',
			targetIndex + 1,
			'当前页面:',
			currentIndex + 1
		)

		if (targetIndex === currentIndex) {
			console.log('目标页面与当前页面相同，跳过吸附')
			return
		}

		console.log('开始吸附到页面:', targetIndex + 1)

		setIsAnimating(true)
		setCurrentIndex(targetIndex)

		// 确保容器有过渡动画
		if (containerRef.current) {
			containerRef.current.style.transition = 'transform 0.3s ease-in-out'
		}

		setTimeout(() => {
			setIsAnimating(false)
		}, 300)
	}

	// 触摸开始
	const handleTouchStart = (e: any) => {
		if (isAnimating) return
		setIsDragging(true)
		setStartY(e.touches[0].clientY)
		setCurrentY(e.touches[0].clientY)
	}

	// 触摸移动
	const handleTouchMove = (e: any) => {
		if (!isDragging || isAnimating) return

		const touchY = e.touches[0].clientY
		const deltaY = touchY - startY

		// 计算目标页面索引，增加灵敏度
		const sensitivity = 0.8
		const targetIndex =
			Math.round((deltaY * sensitivity) / pageHeight) + currentIndex

		// 限制在已访问的页面范围内
		const maxVisitedIndex = Math.max(...Array.from(visitedPages))
		const clampedIndex = Math.max(0, Math.min(targetIndex, maxVisitedIndex))

		setCurrentY(touchY)

		// 实时更新位置，添加阻尼效果
		if (containerRef.current) {
			const translateY = -(clampedIndex * 100) + (deltaY / pageHeight) * 100
			// 添加边界阻尼
			const dampedTranslateY = Math.max(
				-(maxVisitedIndex * 100),
				Math.min(0, translateY)
			)
			containerRef.current.style.transform = `translateY(${dampedTranslateY}vh)`
			containerRef.current.style.transition = 'none'
		}
	}

	// 触摸结束
	const handleTouchEnd = () => {
		if (!isDragging || isAnimating) return

		setIsDragging(false)

		const deltaY = currentY - startY

		// 根据 deltaY 的正负决定划动方向
		let targetIndex = currentIndex
		if (deltaY > 0) {
			// 向下拖拽，显示上一页
			targetIndex = Math.max(0, currentIndex - 1)
		} else if (deltaY < 0) {
			// 向上拖拽，显示下一页
			targetIndex = Math.min(
				Math.max(...Array.from(visitedPages)),
				currentIndex + 1
			)
		}

		console.log('触摸结束调试信息:', {
			deltaY,
			currentIndex,
			targetIndex,
		})

		// 重置容器样式，恢复过渡动画
		if (containerRef.current) {
			containerRef.current.style.transition = 'transform 0.3s ease-in-out'
		}

		// 根据拖拽方向决定是否翻页
		if (targetIndex !== currentIndex) {
			// 需要翻页
			snapToPage(targetIndex)
		} else {
			// 不需要翻页，回到原位置
			console.log('回到原位置')
			if (containerRef.current) {
				containerRef.current.style.transform = `translateY(-${
					currentIndex * 100
				}vh)`
			}
		}
	}

	// 点击页面跳转
	const handlePageClick = (index: number) => {
		if (visitedPages.has(index)) {
			snapToPage(index)
		}
	}

	return {
		currentIndex,
		visitedPages,
		isDragging,
		isAnimating,
		containerRef,
		handleNext,
		handleTouchStart,
		handleTouchMove,
		handleTouchEnd,
		handlePageClick,
	}
} 