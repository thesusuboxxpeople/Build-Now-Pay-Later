import React from 'react'
import { View } from 'react-native'

interface ProgressBarProps {
  value: number
  max: number
  height?: number
  color?: string
  trackColor?: string
  rounded?: boolean
}

export default function ProgressBar({
  value,
  max,
  height = 6,
  color = '#8A0303',
  trackColor = '#F3F4F6',
  rounded = true,
}: ProgressBarProps) {
  const percent = Math.max(0, Math.min(100, (value / (max || 1)) * 100))

  return (
    <View
      style={{
        width: '100%',
        height,
        backgroundColor: trackColor,
        borderRadius: rounded ? height : 0,
        overflow: 'hidden',
      }}
    >
      <View
        style={{
          width: `${percent}%`,
          height: '100%',
          backgroundColor: color,
          borderRadius: rounded ? height : 0,
        }}
      />
    </View>
  )
}




