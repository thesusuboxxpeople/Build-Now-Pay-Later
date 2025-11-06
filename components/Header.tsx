import type React from "react"
import { Platform, StatusBar, Text, TouchableOpacity, View } from "react-native"
import BackArrow from './ui/back-arrow'

interface HeaderProps {
  title: string
  leftComponent?: React.ReactNode | false
  rightComponent?: React.ReactNode
  onLeftPress?: () => void
  onRightPress?: () => void
  showStatusBar?: boolean
  statusBarStyle?: "default" | "light-content" | "dark-content"
  className?: string
  titleClassName?: string
  showBackButton?: boolean
  backButtonSize?: number
  backButtonColor?: string
  expandLeft?: boolean
}

export const Header = ({
  title,
  leftComponent,
  rightComponent,
  onLeftPress,
  onRightPress,
  showStatusBar = true,
  statusBarStyle = "dark-content",
  className = "",
  titleClassName = "",
  showBackButton = true,
  backButtonSize = 28,
  backButtonColor = "#000000",
  expandLeft = false,
}: HeaderProps) => {
  return (
    <>
      {showStatusBar && <StatusBar barStyle={statusBarStyle} translucent={false} />}
      <View
        className={`h-16 flex-row items-center justify-between  bg-white ${className}`}
        style={Platform.OS === "android" ? {
          shadowOffset: { width: 0, height: 1 },
          // shadowOpacity: 0.05,
          // shadowRadius: 2,
          // elevation: 2
        } : {}}
      >
        <View className={`${expandLeft ? 'flex-1' : 'w-14'} items-start`}>
          {leftComponent === false ? null : leftComponent ? (
            <TouchableOpacity onPress={onLeftPress} disabled={!onLeftPress}>
              {leftComponent}
            </TouchableOpacity>
          ) : showBackButton ? (
            <BackArrow 
              onPress={onLeftPress}
              size={backButtonSize}
              color={backButtonColor}
            />
          ) : null}
        </View>

        {title ? (
          <View pointerEvents="none" className="absolute left-0 right-0 top-0 bottom-0 items-center justify-center">
            <Text className={`text-2xl font-semibold text-black ${titleClassName}`} numberOfLines={1}>
              {title}
            </Text>
          </View>
        ) : null}

        <View className="w-14 items-end">
          {rightComponent ? (
            <TouchableOpacity onPress={onRightPress} disabled={!onRightPress}>
              {rightComponent}
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    </>
  )
}