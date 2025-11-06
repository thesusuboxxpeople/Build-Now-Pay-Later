import React, { useEffect } from 'react'
import { View, Animated, StyleSheet, Dimensions, Platform } from 'react-native'

import { Feather } from '@expo/vector-icons'
import { Text } from 'react-native'

const { width } = Dimensions.get('window')

type ToastType = 'success' | 'error' | 'info'

interface ToastProps {
  visible: boolean
  message: string
  type?: ToastType
  onHide: () => void
}

const TOAST_COLORS = {
  success: {
    bg: '#22C55E',
    light: '#DCF7E3',
  },
  error: {
    bg: '#EF4444',
    light: '#FEE2E2',
  },
  info: {
    bg: '#3B82F6',
    light: '#DBEAFE',
  }
}

const TOAST_ICONS = {
  success: 'check-circle' as const,
  error: 'x-circle' as const,
  info: 'info' as const
}

export const Toast = ({ visible, message, type = 'success', onHide }: ToastProps) => {
  const translateY = new Animated.Value(-100)

  useEffect(() => {
    if (visible) {
      // Slide in
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        tension: 50,
        friction: 7
      }).start()

      // Auto hide after 5 seconds
      const timer = setTimeout(() => {
        hide()
      }, 3000)

      return () => clearTimeout(timer)
    }
  }, [visible])

  const hide = () => {
    Animated.timing(translateY, {
      toValue: -100,
      duration: 300,
      useNativeDriver: true
    }).start(() => onHide())
  }

  if (!visible) return null

  return (
    <Animated.View 
      style={[
        styles.container,
        { transform: [{ translateY }] }
      ]}
    >
      <View 
        className="mx-4 overflow-hidden"
        style={[styles.toastWrapper]}
      >
        <View 
          className="flex-row items-center px-4 py-4"
          style={{ 
            backgroundColor: TOAST_COLORS[type].light,
          }}
        >
          <View 
            className="w-8 h-8 rounded-full items-center justify-center mr-3"
            style={{ backgroundColor: TOAST_COLORS[type].bg }}
          >
            <Feather 
              name={TOAST_ICONS[type]}
              size={16} 
              color="#fff"
            />
          </View>

          <Text className='text-base text-[#111827] flex-1'>
          {/* <Text 
            variant="body" 
            color="#111827" 
            weight="medium"
            className="flex-1"
          > */}
            {message}
          </Text>
        </View>
      </View>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 20,
    width: width,
    zIndex: 9999,
  },
  toastWrapper: {
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 3.84,
    elevation: 5,
    backgroundColor: '#fff',
  }
}) 