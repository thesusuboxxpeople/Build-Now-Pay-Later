import React from 'react'
import { TouchableOpacity, View } from 'react-native'
import {
    ArrowRightOnRectangleIcon,
    XMarkIcon
} from 'react-native-heroicons/outline'
import { BottomSheet } from './BottomSheet'
import { ThemedText } from './ThemedText'

interface LogoutConfirmationBottomSheetProps {
  visible: boolean
  onClose: () => void
  onConfirm: () => void
}

export default function LogoutConfirmationBottomSheet({ 
  visible, 
  onClose, 
  onConfirm 
}: LogoutConfirmationBottomSheetProps) {
  
  const handleConfirm = () => {
    onConfirm()
    onClose()
  }

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title='Logout'
      snapPoints={['50%']}
    >
      <View className="p-6">
   

        {/* Content */}
        <View className="mb-20">
          <ThemedText className="text-gray-600 text-base mb-2">
            Are you sure you want to logout from your account?
          </ThemedText>
          <ThemedText className="text-gray-500 text-sm">
            You'll need to sign in again to access your account and continue with your property payments.
          </ThemedText>
        </View>

        {/* Action Buttons */}
        <View className="flex-row gap-3">
          <TouchableOpacity 
            onPress={onClose}
            className="flex-1 bg-gray-100 py-4 rounded-xl items-center"
            activeOpacity={0.8}
          >
            <ThemedText className="text-gray-700 font-semibold text-base">Cancel</ThemedText>
          </TouchableOpacity>
          
          <TouchableOpacity 
            onPress={handleConfirm}
            className="flex-1 bg-red-500 py-4 rounded-xl items-center"
            activeOpacity={0.8}
          >
            <ThemedText className="text-white font-semibold text-base">Logout</ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    </BottomSheet>
  )
}

