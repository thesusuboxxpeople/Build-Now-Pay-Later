import React, { useEffect, useRef } from 'react'
import { TouchableOpacity, View, Animated } from 'react-native'

interface SwitchProps {
  checked: boolean
  onChange: (next: boolean) => void
  disabled?: boolean
  className?: string
}

export const Switch: React.FC<SwitchProps> = ({ 
  checked, 
  onChange, 
  disabled = false, 
  className = '' 
}) => {
  const translateX = useRef(new Animated.Value(checked ? 18 : 0)).current
  const bgColor = useRef(new Animated.Value(checked ? 1 : 0)).current

  useEffect(() => {
    Animated.parallel([
      Animated.spring(translateX, {
        toValue: checked ? 18 : 0,
        useNativeDriver: true,
        speed: 20,
        bounciness: 8
      }),
      Animated.timing(bgColor, {
        toValue: checked ? 1 : 0,
        duration: 200,
        useNativeDriver: false
      })
    ]).start()
  }, [checked])

  const backgroundColor = bgColor.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgb(209, 213, 219)', 'rgb(0, 0, 0)']
  })

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => !disabled && onChange(!checked)}
      disabled={disabled}
      className={`${disabled ? 'opacity-50' : ''} ${className}`}
    >
      <Animated.View
        className="w-12 h-7 rounded-full"
        style={{ backgroundColor, padding: 3 }}
      >
        <Animated.View
          className="w-5 h-5 rounded-full bg-white shadow-sm"
          style={{ transform: [{ translateX }] }}
        />
      </Animated.View>
    </TouchableOpacity>
  )
}





