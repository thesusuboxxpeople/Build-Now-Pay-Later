import type React from "react"
import {
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  ScrollView,
  StatusBar,
  View,
  type ViewStyle
} from "react-native"
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view"
import { useSafeAreaInsets } from "react-native-safe-area-context"

interface AppViewProps {
  children: React.ReactNode
  // Layout options
  className?: string
  style?: ViewStyle
  useSafeArea?: boolean
  avoidKeyboard?: boolean
  scrollable?: boolean

  // Background options
  backgroundColor?: string

  // Status bar options
  statusBarStyle?: "default" | "light-content" | "dark-content"

  // Padding options
  withPadding?: boolean
  paddingHorizontal?: number
  paddingVertical?: number

  // Scroll options
  refreshing?: boolean
  onRefresh?: () => void
  scrollViewRef?: React.RefObject<ScrollView>
  keyboardAware?: boolean

  // Layout behavior
  centered?: boolean
  
  // Header
  header?: React.ReactNode
  headerClassName?: string
}

export const AppView: React.FC<AppViewProps> = ({
  children,
  className = "",
  style,
  useSafeArea = false,
  avoidKeyboard = false,
  scrollable = false,
  backgroundColor='#fff',
  statusBarStyle = "dark-content",
  withPadding = false,
  paddingHorizontal = 20,
  paddingVertical = 16,
  refreshing = false,
  onRefresh,
  scrollViewRef,
  keyboardAware = false,
  centered = true,
  header,
  headerClassName = "",
}) => {
  const insets = useSafeAreaInsets()
  const safeAreaInsets = useSafeArea ? insets : { top: 0, right: 0, bottom: 0, left: 0 }

  // Get content padding style
  const getContentPaddingStyle = (): ViewStyle => {
    if (!withPadding) return {}
    return {
      paddingHorizontal,
      paddingVertical,
    }
  }

  // Get layout classes
  const getLayoutClasses = (): string => {
    // By default, center the content
    let layoutClasses = "flex-1 items-center justify-center"

    // If centered is explicitly set to false, use default layout
    if (centered === false) {
      layoutClasses = "flex-1"
    }

    return layoutClasses
  }

  // Render content
  const renderContent = () => {
    const mainContent = (
      <View
        className={`${getLayoutClasses()} ${className}`}
        style={[
          {
            paddingTop: useSafeArea ? safeAreaInsets.top : 0,
            paddingBottom: useSafeArea ? safeAreaInsets.bottom : 0,
            width: "100%", // Ensure full width
            height: "100%", // Ensure full height
          },
          withPadding ? getContentPaddingStyle() : {},
          style,
          backgroundColor ? { backgroundColor } : {},
        ]}
      >
        {header && (
          <View 
            className={`w-full ${headerClassName}`}
            style={{ 
              paddingTop: useSafeArea ? safeAreaInsets.top : 0,
              marginTop: useSafeArea ? 0 : (Platform.OS === 'ios' ? 44 : 0)
            }}
          >
            {header}
          </View>
        )}
        <View className="flex-1 w-full">
          {children}
        </View>
      </View>
    )

    if (scrollable) {
      // Extract header and content for proper scrolling
      const headerContent = header ? (
        <View 
          className={`w-full ${headerClassName}`}
          style={{ 
            paddingTop: useSafeArea ? safeAreaInsets.top : 0,
            marginTop: useSafeArea ? 0 : (Platform.OS === 'ios' ? 44 : 0)
          }}
        >
          {header}
        </View>
      ) : null

      const contentOnly = (
        <View
          className={`${getLayoutClasses()} ${className}`}
          style={[
            {
              paddingTop: useSafeArea ? safeAreaInsets.top : 0,
              paddingBottom: useSafeArea ? safeAreaInsets.bottom : 0,
              width: "100%",
              height: "100%",
            },
            withPadding ? getContentPaddingStyle() : {},
            style,
            backgroundColor ? { backgroundColor } : {},
          ]}
        >
          <View className="flex-1 w-full">
            {children}
          </View>
        </View>
      )

      if (keyboardAware) {
        return (
          <>
            {headerContent}
            <KeyboardAwareScrollView
              className="flex-1"
              contentContainerStyle={{ flexGrow: 1 }}
              showsVerticalScrollIndicator={false}
              enableOnAndroid={true}
              enableAutomaticScroll={true}
              extraScrollHeight={20}
              keyboardShouldPersistTaps="handled"
            >
              {contentOnly}
            </KeyboardAwareScrollView>
          </>
        )
      }
      
      return (
        <>
          {headerContent}
          <ScrollView
            className="flex-1"
            contentContainerStyle={{ flexGrow: 1 }}
            showsVerticalScrollIndicator={false}
            ref={scrollViewRef}
            refreshControl={onRefresh ? <RefreshControl refreshing={refreshing} onRefresh={onRefresh} /> : undefined}
          >
            {contentOnly}
          </ScrollView>
        </>
      )
    }

    return mainContent
  }

  // Render main component
  const renderMain = () => {
    if (avoidKeyboard) {
      return (
        <KeyboardAvoidingView 
          className="flex-1" 
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
          style={{ flex: 1 }}
        >
          {renderContent()}
        </KeyboardAvoidingView>
      )
    }

    return renderContent()
  }

  return (
    <>
      <StatusBar   barStyle={statusBarStyle} />
      {renderMain()}
    </>
  )
}