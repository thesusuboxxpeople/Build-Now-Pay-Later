import React from 'react'
import { TouchableOpacity, View } from 'react-native'
import { BellIcon } from 'react-native-heroicons/outline'
import { ThemedText } from './ThemedText'

interface BellProps {
  size?: number
  color?: string
  badgeCount?: number
  onPress?: () => void
  className?: string
}

export default function Bell({ 
  size = 24, 
  color = "#000000", 
  badgeCount = 0, 
  onPress,
  className = ""
}: BellProps) {
  return (
    <TouchableOpacity 
      onPress={onPress}
      className={`relative ${className}`}
      activeOpacity={0.8}
    >
      <BellIcon size={size} color={color} />
      {badgeCount > 0 && (
        <View className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-red-500 items-center justify-center min-w-[20px]">
          <ThemedText className="text-white text-xs font-bold">
            {badgeCount > 99 ? '99+' : badgeCount}
          </ThemedText>
        </View>
      )}
    </TouchableOpacity>
  )
}

