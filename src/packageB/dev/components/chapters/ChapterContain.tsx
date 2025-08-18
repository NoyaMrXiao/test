import { View } from "@tarojs/components";
import { cn } from "@/actions/util";

interface ChapterContainProps {
	children: React.ReactNode
	className?: string
	onTouchStart?: (e: any) => void
	onTouchMove?: (e: any) => void
	onTouchEnd?: (e: any) => void
}

export default function ChapterContain({ children, className, onTouchStart, onTouchMove, onTouchEnd }: ChapterContainProps) {
	return (
		<View 
			className={cn("h-screen px-6 pt-40 flex flex-col", className)}
			onTouchStart={onTouchStart}
			onTouchMove={onTouchMove}
			onTouchEnd={onTouchEnd}
		>
			{children}
		</View>
	)
}