
import { Feather } from "@expo/vector-icons"
import type React from "react"
import { useEffect } from "react"
import { Dimensions, Modal, Pressable, Text, TouchableOpacity, View } from "react-native"
import { Gesture, GestureDetector, GestureHandlerRootView } from "react-native-gesture-handler"
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated"

interface BottomSheetProps {
  visible: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  showCloseButton?: boolean
  closeOnBackdropPress?: boolean
  className?: string
  contentClassName?: string
  titleClassName?: string
  headerClassName?: string
  height?: number | string // deprecated in favor of snapPoints + initialSnapIndex
  snapPoints?: Array<number | string> // e.g., ["20%","40%","50%","80%"] or [0.2,0.4,0.5,0.8]
  initialSnapIndex?: number // which snap to open at
  topInset?: number // maximum height offset from top (e.g., 80)
  draggable?: boolean
}

export const BottomSheet = ({
  visible,
  onClose,
  title,
  children,
  showCloseButton = true,
  closeOnBackdropPress = true,
  className,
  contentClassName,
  titleClassName,
  headerClassName,
  height = "50%",
  snapPoints = ["25%","50%","75%", "90%"],
  initialSnapIndex = 1,
  topInset = 80,
  draggable = true,
}: BottomSheetProps) => {
  const { height: windowHeight } = Dimensions.get("window")

  const getHeightValue = (h: string | number): number => {
    if (typeof h === "string") {
      const percentage = Number.parseInt(h) / 100
      return percentage * windowHeight
    }
    return h as number
  }

  const maxAllowedHeight = Math.max(0, windowHeight - topInset)
  // Resolve snap points to pixel heights and clamp to maxAllowedHeight
  const resolvedSnapPoints = snapPoints
    .map((p) => (typeof p === "number" ? (p <= 1 ? p * windowHeight : p) : (Number.parseInt(p) / 100) * windowHeight))
    .map((n) => Math.min(n, maxAllowedHeight))
    .filter((n) => Number.isFinite(n))
    .sort((a, b) => a - b)

  const safeInitialIndex = Math.min(Math.max(initialSnapIndex, 0), Math.max(resolvedSnapPoints.length - 1, 0))

  const translateY = useSharedValue(windowHeight)
  const sheetHeight = useSharedValue(Math.min(resolvedSnapPoints[safeInitialIndex] || getHeightValue(height), maxAllowedHeight))
  const backdropOpacity = useSharedValue(0)
  const startHeight = useSharedValue(sheetHeight.value)

  useEffect(() => {
    if (visible) {
      const target = Math.min(resolvedSnapPoints[safeInitialIndex] || getHeightValue(height), maxAllowedHeight)
      sheetHeight.value = withSpring(target, {
        damping: 25,
        stiffness: 200,
        mass: 0.8,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible])

  useEffect(() => {
    if (visible) {
      backdropOpacity.value = withTiming(1, { duration: 300 })
      translateY.value = withSpring(0, {
        damping: 25,
        stiffness: 150,
        mass: 0.8,
      })
    } else {
      backdropOpacity.value = withTiming(0, { duration: 200 })
      translateY.value = withTiming(windowHeight, {
        duration: 300,
      })
    }
  }, [visible, windowHeight])

  const panGesture = Gesture.Pan()
    .onStart(() => {
      "worklet"
      startHeight.value = sheetHeight.value
    })
    .onUpdate((event) => {
      "worklet"
      const baseHeight = startHeight.value - event.translationY
      const minHeight = resolvedSnapPoints[0] ?? windowHeight * 0.2
      const maxHeight = Math.min(resolvedSnapPoints[resolvedSnapPoints.length - 1] ?? windowHeight * 0.95, maxAllowedHeight)

      // Apply slight resistance beyond bounds
      let newHeight = baseHeight
      if (baseHeight < minHeight) {
        const resistance = 0.25
        newHeight = minHeight + (baseHeight - minHeight) * resistance
      } else if (baseHeight > maxHeight) {
        const resistance = 0.25
        newHeight = maxHeight + (baseHeight - maxHeight) * resistance
      }
      sheetHeight.value = newHeight
    })
    .onEnd((event) => {
      "worklet"
      const velocity = event.velocityY
      const currentHeight = sheetHeight.value

      // Determine nearest snap index
      const nearestIndex = (() => {
        let idx = 0
        let min = Number.MAX_VALUE
        for (let i = 0; i < resolvedSnapPoints.length; i++) {
          const d = Math.abs(resolvedSnapPoints[i] - currentHeight)
          if (d < min) {
            min = d
            idx = i
          }
        }
        return idx
      })()

      let targetIndex = nearestIndex

      // Flick gesture moves to next/prev snap
      const threshold = 800
      if (Math.abs(velocity) > threshold) {
        if (velocity > 0) {
          // dragging down → smaller height (previous snap)
          targetIndex = Math.max(0, nearestIndex - 1)
        } else {
          // dragging up → larger height (next snap)
          targetIndex = Math.min(resolvedSnapPoints.length - 1, nearestIndex + 1)
        }
      }

      const targetHeight = Math.min(resolvedSnapPoints[targetIndex], maxAllowedHeight)
      sheetHeight.value = withSpring(targetHeight, {
        damping: 22,
        stiffness: 220,
        mass: 0.8,
      })
    })

  const animatedContainerStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
      height: sheetHeight.value,
    }
  })

  const backdropStyle = useAnimatedStyle(() => {
    return {
      opacity: backdropOpacity.value,
    }
  })

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <View className={`flex-1 justify-end ${className || ""}`}>
          <Animated.View className="absolute inset-0 bg-black/50" style={backdropStyle}>
            <Pressable className="flex-1" onPress={closeOnBackdropPress ? onClose : undefined} />
          </Animated.View>

          <Animated.View
            className={`bg-white  shadow-2xl ${contentClassName || ""}`}
            style={[
              animatedContainerStyle,
              {
                shadowColor: "#000",
                shadowOffset: { width: 0, height: -4 },
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 20,
                borderTopEndRadius: 30,
                borderTopStartRadius: 30,
              },
            ]}
          >
            {draggable ? (
              <GestureDetector gesture={panGesture}>
                <Animated.View className="items-center py-4 cursor-pointer">
                  <View className="w-12 h-1.5 bg-gray-300 rounded-full" />
                </Animated.View>
              </GestureDetector>
            ) : (
              <View className="items-center py-4">
                <View className="w-12 h-1.5 bg-gray-300 rounded-full" />
              </View>
            )}

            {(title || showCloseButton) && (
              <View
                className={`flex-row justify-between items-center px-6 py-3 border-b border-gray-100 ${headerClassName || ""}`}
              >
                <Text className={`text-gray-900 text-lg font-semibold ${titleClassName || ""}`}>{title}</Text>

                {showCloseButton && (
                  <TouchableOpacity
                    onPress={onClose}
                    className="w-8 h-8 items-center justify-center rounded-full bg-gray-100"
                    activeOpacity={0.7}
                  >
                    <Feather name="x" size={16} color="#6B7280" />
                  </TouchableOpacity>
                )}
              </View>
            )}

            <View className="px-6 py-4 flex-1">{children}</View>
          </Animated.View>
        </View>
      </GestureHandlerRootView>
    </Modal>
  )
}
