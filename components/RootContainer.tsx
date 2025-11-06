import React from 'react'
import { ViewStyle } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { Edge, SafeAreaView } from 'react-native-safe-area-context'

interface RootContainerProps {
  children: React.ReactNode
  style?: ViewStyle
  useSafeArea?: boolean
  edges?: Edge[]
}

export default function RootContainer({
  children,
  style,
  useSafeArea = true,
  edges = ['top', 'left', 'right']
}: RootContainerProps) {
  return (
    <GestureHandlerRootView style={[{ flex: 1 }, style]}> 
      {useSafeArea ? (
        <SafeAreaView style={{ flex: 1 }} edges={edges}>
          {children}
        </SafeAreaView>
      ) : (
        <>{children}</>
      )}
    </GestureHandlerRootView>
  )
}





