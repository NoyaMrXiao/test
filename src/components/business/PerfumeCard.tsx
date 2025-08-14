import { View, Text, Image } from '@tarojs/components'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { Typography } from '../ui/Typography'
import { Button } from '@/components'
import { cart, gift, image, map, order, share, star } from '@/assets'

interface PerfumeCardProps {
  perfume: {
    id: string | number
    name: string
    description: string
    image: string
    price: number
    tag?: string
  }
  onExperience?: (perfume: any) => void
  onChangePerfume?: () => void
  showActions?: boolean
}

export function PerfumeCard({
  perfume,
  onExperience,
  onChangePerfume,
  showActions = true
}: PerfumeCardProps) {
  return (
    <Card variant="neon" padding="md" className="relative mb-5 bg-bg-secondary">
      {/* 标签 */}
      {perfume.tag && (
        <View className="absolute top-4 right-4 z-10">
          <Badge variant="primary" size="sm">
            {perfume.tag}
          </Badge>
        </View>
      )}
      
      {/* 香水图片 */}
      <View className="text-center mb-5">
        <Image 
          src={perfume.image}
          className="w-30 h-30 rounded-2xl border-2 border-glass-border bg-glass-bg-dark mx-auto"
          mode="aspectFit"
        />
      </View>
      
      {/* 香水信息 */}
      <View className="text-center">
        <Typography variant="h4" color="neon" glow className="mb-2">
          {perfume.name}
        </Typography>
        <Typography variant="body2" color="secondary" className="mb-5 opacity-90">
          {perfume.description}
        </Typography>
        
        {/* 操作按钮 */}
        {showActions && (
          <View className="flex gap-3 justify-center items-center">
            <Button
              variant="primary"
              size="md"
              className="flex-1 max-w-45"
              onClick={() => onExperience?.(perfume)}
            >
              立即体验 ¥{perfume.price}
            </Button>
            {onChangePerfume && (
              <Button
                variant="secondary"
                size="md"
                className="w-20"
                onClick={onChangePerfume}
              >
                换一款
              </Button>
            )}
          </View>
        )}
      </View>
    </Card>
  )
} 