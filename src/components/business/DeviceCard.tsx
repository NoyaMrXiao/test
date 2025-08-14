import { View } from '@tarojs/components'
import { Card } from '../ui/Card'
import { Typography } from '../ui/Typography'
import { Button } from '../ui/Button'

interface Device {
  id: string
  name: string
  address: string
  distance: number
  status: 'online' | 'offline' | 'busy'
}

interface DeviceCardProps {
  device: Device
  onNavigation?: (device: Device) => void
  onExperience?: (device: Device) => void
}

export function DeviceCard({
  device,
  onNavigation,
  onExperience
}: DeviceCardProps) {
  const getStatusText = (status: string) => {
    switch (status) {
      case 'online': return '可用'
      case 'offline': return '离线'
      case 'busy': return '使用中'
      default: return '未知'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'green'
      case 'offline': return 'secondary'
      case 'busy': return 'pink'
      default: return 'secondary'
    }
  }

  return (
    <Card variant="glass" padding="md" className="mb-3 flex items-center gap-4">
      <View className="flex-1">
        <View className="flex items-center justify-between mb-2">
          <Typography variant="body1" color="primary" className="font-bold">
            {device.name}
          </Typography>
          <Typography 
            variant="caption" 
            color={getStatusColor(device.status)} 
            className="font-bold"
          >
            {getStatusText(device.status)}
          </Typography>
        </View>
        
        <Typography variant="body2" color="secondary" className="mb-1">
          {device.address}
        </Typography>
        <Typography variant="caption" color="neon">
          距离 {device.distance}km
        </Typography>
      </View>
      
      <View className="flex gap-2">
        <Button 
          variant="outline"
          size="sm"
          onClick={() => onNavigation?.(device)}
        >
          导航
        </Button>
        <Button 
          variant={device.status === 'offline' ? 'outline' : 'primary'}
          size="sm"
          disabled={device.status === 'offline'}
          onClick={() => onExperience?.(device)}
        >
          体验
        </Button>
      </View>
    </Card>
  )
} 