import { View } from "@tarojs/components";
import { forwardRef } from "react";
import { cn } from "@/actions/util";

interface ChapterContainProps {
	children: React.ReactNode
	className?: string
	onTouchStart?: (e: any) => void
	onTouchMove?: (e: any) => void
	onTouchEnd?: (e: any) => void
}

const ChapterContain = forwardRef<any, ChapterContainProps>(({ children, className, onTouchStart, onTouchMove, onTouchEnd }, ref) => {
	return (
		<View 
			ref={ref}
			className={cn("h-screen px-6 pt-40 flex flex-col", className)}
			onTouchStart={onTouchStart}
			onTouchMove={onTouchMove}
			onTouchEnd={onTouchEnd}
		>
			{children}
		</View>
	)
})

ChapterContain.displayName = 'ChapterContain'

export default ChapterContain