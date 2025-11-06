import React, { useEffect } from 'react'
import { View, ViewStyle } from 'react-native'
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming
} from 'react-native-reanimated'

interface AnimationProps {
  children: React.ReactNode
  duration?: number
  delay?: number
  style?: ViewStyle
  className?: string
}

// Fade In Animation
export const FadeIn: React.FC<AnimationProps> = ({
  children,
  duration = 500,
  delay = 0,
  style,
  className = '',
}) => {
  const opacity = useSharedValue(0)

  useEffect(() => {
    opacity.value = withDelay(
      delay,
      withTiming(1, {
        duration,
        easing: Easing.out(Easing.cubic),
      })
    )
  }, [opacity, duration, delay])

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    }
  })

  return (
    <Animated.View
      style={[animatedStyle, style]}
      className={className}
    >
      {children}
    </Animated.View>
  )
}

// Fade Out Animation
export const FadeOut: React.FC<AnimationProps> = ({
  children,
  duration = 500,
  delay = 0,
  style,
  className = '',
}) => {
  const opacity = useSharedValue(1)

  useEffect(() => {
    opacity.value = withDelay(
      delay,
      withTiming(0, {
        duration,
        easing: Easing.in(Easing.cubic),
      })
    )
  }, [opacity, duration, delay])

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    }
  })

  return (
    <Animated.View
      style={[animatedStyle, style]}
      className={className}
    >
      {children}
    </Animated.View>
  )
}

// Bounce Animation
export const BounceIn: React.FC<AnimationProps> = ({
  children,
  duration = 600,
  delay = 0,
  style,
  className = '',
}) => {
  const scale = useSharedValue(0)
  const opacity = useSharedValue(0)

  useEffect(() => {
    const sequence = withSequence(
      withTiming(1.1, {
        duration: duration * 0.4,
        easing: Easing.out(Easing.back(2.5)),
      }),
      withTiming(0.95, {
        duration: duration * 0.2,
        easing: Easing.inOut(Easing.cubic),
      }),
      withTiming(1, {
        duration: duration * 0.4,
        easing: Easing.out(Easing.back(1.8)),
      })
    )

    scale.value = withDelay(delay, sequence)
    opacity.value = withDelay(delay, withTiming(1, {
      duration: duration * 0.6,
      easing: Easing.out(Easing.cubic),
    }))
  }, [scale, opacity, delay, duration])

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: opacity.value,
    }
  })

  return (
    <Animated.View
      style={[animatedStyle, style]}
      className={className}
    >
      {children}
    </Animated.View>
  )
}

// Slide In From Left
export const SlideInLeft: React.FC<AnimationProps> = ({
  children,
  duration = 500,
  delay = 0,
  style,
  className = '',
}) => {
  const translateX = useSharedValue(-300)

  useEffect(() => {
    translateX.value = withDelay(
      delay,
      withTiming(0, {
        duration,
        easing: Easing.out(Easing.cubic),
      })
    )
  }, [translateX, duration, delay])

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    }
  })

  return (
    <Animated.View
      style={[animatedStyle, style]}
      className={className}
    >
      {children}
    </Animated.View>
  )
}

// Slide In From Right
export const SlideInRight: React.FC<AnimationProps> = ({
  children,
  duration = 500,
  delay = 0,
  style,
  className = '',
}) => {
  const translateX = useSharedValue(300)

  useEffect(() => {
    translateX.value = withDelay(
      delay,
      withTiming(0, {
        duration,
        easing: Easing.out(Easing.cubic),
      })
    )
  }, [translateX, duration, delay])

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    }
  })

  return (
    <Animated.View
      style={[animatedStyle, style]}
      className={className}
    >
      {children}
    </Animated.View>
  )
}

// Slide In From Bottom
export const SlideInUp: React.FC<AnimationProps & { currentIndex?: number }> = ({
  children,
  duration = 500,
  delay = 0,
  style,
  className = '',
  currentIndex,
}) => {
  const translateY = useSharedValue(300)
  const opacity = useSharedValue(0)
  const scale = useSharedValue(0.9)

  useEffect(() => {
    const sequence = withSequence(
      withTiming(1.05, {
        duration: duration * 0.3,
        easing: Easing.out(Easing.back(2)),
      }),
      withTiming(1, {
        duration: duration * 0.7,
        easing: Easing.out(Easing.back(1.5)),
      })
    )

    translateY.value = withDelay(
      delay,
      withTiming(0, {
        duration,
        easing: Easing.bezier(0.25, 0.46, 0.45, 0.94),
      })
    )
    opacity.value = withDelay(
      delay,
      withTiming(1, {
        duration: duration * 0.8,
        easing: Easing.out(Easing.cubic),
      })
    )
    scale.value = withDelay(delay, sequence)
  }, [translateY, opacity, scale, duration, delay, currentIndex])

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateY: translateY.value },
        { scale: scale.value }
      ],
      opacity: opacity.value,
    }
  })

  return (
    <Animated.View
      style={[animatedStyle, style]}
      className={className}
    >
      {children}
    </Animated.View>
  )
}

// Pulse Animation
export const Pulse: React.FC<AnimationProps> = ({
  children,
  duration = 1000,
  delay = 0,
  style,
  className = '',
}) => {
  const scale = useSharedValue(1)

  useEffect(() => {
    scale.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(1.1, { duration: duration / 2 }),
          withTiming(1, { duration: duration / 2 })
        ),
        -1, // infinite repeats
        false
      )
    )
  }, [scale, duration, delay])

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    }
  })

  return (
    <Animated.View
      style={[animatedStyle, style]}
      className={className}
    >
      {children}
    </Animated.View>
  )
}

// Rotate Animation
export const RotateIn: React.FC<AnimationProps> = ({
  children,
  duration = 500,
  delay = 0,
  style,
  className = '',
}) => {
  const rotation = useSharedValue(0)

  useEffect(() => {
    rotation.value = withDelay(
      delay,
      withTiming(360, {
        duration,
        easing: Easing.out(Easing.cubic),
      })
    )
  }, [rotation, duration, delay])

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${rotation.value}deg` }],
    }
  })

  return (
    <Animated.View
      style={[animatedStyle, style]}
      className={className}
    >
      {children}
    </Animated.View>
  )
}

// Scale In Animation
export const ScaleIn: React.FC<AnimationProps> = ({
  children,
  duration = 400,
  delay = 0,
  style,
  className = '',
}) => {
  const scale = useSharedValue(0)

  useEffect(() => {
    scale.value = withDelay(
      delay,
      withSpring(1, {
        damping: 15,
        stiffness: 150,
      })
    )
  }, [scale, delay])

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    }
  })

  return (
    <Animated.View
      style={[animatedStyle, style]}
      className={className}
    >
      {children}
    </Animated.View>
  )
}

// Floating Animation - continuous gentle movement
export const Float: React.FC<AnimationProps> = ({
  children,
  duration = 3000,
  delay = 0,
  style,
  className = '',
}) => {
  const translateY = useSharedValue(0)

  useEffect(() => {
    translateY.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(-10, { duration: duration / 2, easing: Easing.inOut(Easing.sin) }),
          withTiming(10, { duration: duration / 2, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        true
      )
    )
  }, [translateY, duration, delay])

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    }
  })

  return (
    <Animated.View
      style={[animatedStyle, style]}
      className={className}
    >
      {children}
    </Animated.View>
  )
}

// Floating Elements - scattered bouncing icons
export const FloatingElements: React.FC<{
  children: React.ReactNode[]
  className?: string
}> = ({ children, className = '' }) => {
  return (
    <View className={`absolute inset-0 ${className}`}>
      {children.map((child, index) => (
        <Float
          key={index}
          duration={2000 + index * 500}
          delay={index * 200}
        >
          {child}
        </Float>
      ))}
    </View>
  )
}

// Slide Transition Component for smooth slide changes
interface SlideTransitionProps {
  children: React.ReactNode
  currentIndex: number
  duration?: number
  direction?: 'horizontal' | 'vertical'
}

export const SlideTransition: React.FC<SlideTransitionProps> = ({
  children,
  currentIndex,
  duration = 500,
  direction = 'horizontal',
}) => {
  const translateX = useSharedValue(0)
  const translateY = useSharedValue(0)
  const opacity = useSharedValue(0)
  const scale = useSharedValue(0.8)

  useEffect(() => {
    // Start from exit position
    if (direction === 'horizontal') {
      translateX.value = 100
    } else {
      translateY.value = 50
    }
    opacity.value = 0
    scale.value = 0.8

    // Animate in with rubber band effect
    const sequence = withSequence(
      withTiming(1, {
        duration: duration * 0.3,
        easing: Easing.out(Easing.back(2)),
      }),
      withTiming(0.95, {
        duration: duration * 0.2,
        easing: Easing.inOut(Easing.cubic),
      }),
      withTiming(1, {
        duration: duration * 0.5,
        easing: Easing.out(Easing.back(1.5)),
      })
    )

    // Animate all properties
    translateX.value = withTiming(0, {
      duration,
      easing: Easing.bezier(0.25, 0.46, 0.45, 0.94),
    })
    translateY.value = withTiming(0, {
      duration,
      easing: Easing.bezier(0.25, 0.46, 0.45, 0.94),
    })
    opacity.value = withTiming(1, {
      duration: duration * 0.8,
      easing: Easing.out(Easing.cubic),
    })
    scale.value = sequence
  }, [currentIndex])

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: scale.value }
      ],
      opacity: opacity.value,
    }
  })

  return (
    <Animated.View
      style={[animatedStyle, { flex: 1 }]}
      className="w-full"
    >
      {children}
    </Animated.View>
  )
}

// Exit Animation Component
interface ExitAnimationProps {
  children: React.ReactNode
  isExiting: boolean
  duration?: number
  direction?: 'fade' | 'slide-left' | 'slide-right' | 'scale'
}

export const ExitAnimation: React.FC<ExitAnimationProps> = ({
  children,
  isExiting,
  duration = 300,
  direction = 'fade',
}) => {
  const opacity = useSharedValue(1)
  const translateX = useSharedValue(0)
  const scale = useSharedValue(1)

  useEffect(() => {
    if (isExiting) {
      switch (direction) {
        case 'fade':
          opacity.value = withTiming(0, {
            duration,
            easing: Easing.in(Easing.cubic),
          })
          break
        case 'slide-left':
          opacity.value = withTiming(0, { duration: duration / 2 })
          translateX.value = withTiming(-300, {
            duration,
            easing: Easing.in(Easing.cubic),
          })
          break
        case 'slide-right':
          opacity.value = withTiming(0, { duration: duration / 2 })
          translateX.value = withTiming(300, {
            duration,
            easing: Easing.in(Easing.cubic),
          })
          break
        case 'scale':
          opacity.value = withTiming(0, { duration: duration / 2 })
          scale.value = withTiming(0.8, {
            duration,
            easing: Easing.in(Easing.cubic),
          })
          break
      }
    } else {
      // Reset values when not exiting
      opacity.value = 1
      translateX.value = 0
      scale.value = 1
    }
  }, [isExiting])

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [
        { translateX: translateX.value },
        { scale: scale.value }
      ],
    }
  })

  return (
    <Animated.View
      style={[animatedStyle, { flex: 1 }]}
      className="w-full"
    >
      {children}
    </Animated.View>
  )
}

// Stagger Animation for multiple children
interface StaggerProps {
  children: React.ReactNode[]
  duration?: number
  delay?: number
  animation?: 'fade' | 'slide' | 'scale' | 'bounce'
  direction?: 'up' | 'down' | 'left' | 'right'
}

export const Stagger: React.FC<StaggerProps> = ({
  children,
  duration = 300,
  delay = 100,
  animation = 'fade',
  direction = 'up',
}) => {
  return (
    <>
      {children.map((child, index) => {
        const animationDelay = index * delay

        switch (animation) {
          case 'fade':
            return (
              <FadeIn key={index} duration={duration} delay={animationDelay}>
                {child}
              </FadeIn>
            )
          case 'slide':
            const SlideComponent = direction === 'up' ? SlideInUp : 
                                 direction === 'down' ? SlideInUp : // You can create SlideInDown
                                 direction === 'left' ? SlideInLeft : SlideInRight
            return (
              <SlideComponent key={index} duration={duration} delay={animationDelay}>
                {child}
              </SlideComponent>
            )
          case 'scale':
            return (
              <ScaleIn key={index} duration={duration} delay={animationDelay}>
                {child}
              </ScaleIn>
            )
          case 'bounce':
            return (
              <BounceIn key={index} duration={duration} delay={animationDelay}>
                {child}
              </BounceIn>
            )
          default:
            return (
              <FadeIn key={index} duration={duration} delay={animationDelay}>
                {child}
              </FadeIn>
            )
        }
      })}
    </>
  )
}

