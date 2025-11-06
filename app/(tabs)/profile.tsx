import { AppView } from '@/components/AppView'
import LogoutConfirmationBottomSheet from '@/components/ui/LogoutConfirmationBottomSheet'
import { ThemedText } from '@/components/ui/ThemedText'
import { useToast } from '@/context/ToastContext'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { clearAuth, selectCurrentUser } from '@/store/slices/authSlice'
import * as ImagePicker from 'expo-image-picker'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { Alert, Image, ScrollView, TouchableOpacity, View } from 'react-native'
import {
  ArrowRightOnRectangleIcon,
  BellIcon,
  CameraIcon,
  ChevronRightIcon,
  Cog6ToothIcon,
  CreditCardIcon,
  ShieldCheckIcon,
  UserCircleIcon,
  WalletIcon
} from 'react-native-heroicons/outline'

export default function ProfileScreen() {
  const router = useRouter()
  const { showToast } = useToast()
  const dispatch = useAppDispatch()
  const currentUser = useAppSelector(selectCurrentUser)
  const [profileImage, setProfileImage] = useState<string | null>(null)
  const [showLogoutConfirmation, setShowLogoutConfirmation] = useState(false)

  // Get user info from Redux
  const user = {
    name: currentUser?.businessName || currentUser?.fullName || currentUser?.phone || currentUser?.email || 'User',
    memberSince: '2025', // You can calculate this from user creation date
    memberId: currentUser?.id ? `#${currentUser.id.slice(-6)}` : '#000000',
    paymentProgress: 'GHS 0.00',
    role: currentUser?.customerType || currentUser?.role || 'buyer',
    phone: currentUser?.phone,
    email: currentUser?.email,
    gender: currentUser?.gender,
    dateOfBirth: currentUser?.dateOfBirth,
    businessName: currentUser?.businessName
  }

  const getInitials = (fullName: string) => {
    const parts = fullName.trim().split(' ')
    const first = parts[0]?.[0] ?? ''
    const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
    return (first + last).toUpperCase()
  }

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()
    
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Sorry, we need camera roll permissions to select an image.')
      return
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    })

    if (!result.canceled && result.assets[0]) {
      setProfileImage(result.assets[0].uri)
      showToast('Profile picture updated!', 'success')
    }
  }

  const onComingSoon = () => showToast('Coming soon', 'info')

  const handleLogout = () => {
    setShowLogoutConfirmation(true)
  }

  const confirmLogout = () => {
    dispatch(clearAuth()) // Clear user data and tokens from Redux
    showToast('Logged out successfully', 'success') 
    router.replace('/(auth)/login') // Navigate to login screen
  }

  const MenuRow = ({ icon, label, onPress, isLast = false }: { 
    icon: React.ReactNode, 
    label: string, 
    onPress: () => void, 
    isLast?: boolean 
  }) => (
    <TouchableOpacity 
      onPress={onPress} 
      className={`flex-row items-center justify-between py-4 ${!isLast ? 'border-b border-gray-100' : ''}`}
    >
      <View className="flex-row items-center">
        <View className="w-6 mr-4">{icon}</View>
        <ThemedText className="text-gray-800 font-medium">{label}</ThemedText>
      </View>
      <ChevronRightIcon size={20} color="#D1D5DB" />
    </TouchableOpacity>
  )

  return (
    <AppView useSafeArea  withPadding={false} className="flex-1 ">
      {/* Primary Header */}
      <View className="bg-primary-200 rounded-b-3xl px-6 py-8 relative">
        {/* Close Button */}
     

        {/* Profile Picture */}
        <View className="items-center mt-8 mb-6">
          <View className="relative">
            <TouchableOpacity 
              onPress={pickImage}
              className="w-20 h-20 rounded-full bg-white items-center justify-center border-4"
              style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}
              activeOpacity={0.8}
            >
              {profileImage ? (
                <Image 
                  source={{ uri: profileImage }} 
                  className="w-full h-full rounded-full"
                  resizeMode="cover"
                />
              ) : (
                <ThemedText className="text-2xl font-bold text-primary-100">{getInitials(user.name)}</ThemedText>
              )}
            </TouchableOpacity>
            
            {/* Camera Icon - Bottom Right */}
            <View className="absolute -bottom-0.5 -right-0.5 w-6 h-6 bg-primary-100 rounded-full items-center justify-center border-2 border-white">
              <CameraIcon size={12} color="white" />
            </View>
          </View>
        </View>

        {/* User Info */}
        <View className="items-center mb-6">
          <ThemedText className="text-white text-2xl font-bold mb-2">{user.name}</ThemedText>
          <ThemedText className="text-base mb-1" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
            {user.role === 'lister' ? '🏗️ Property Lister' : '🏠 Home Buyer'}
          </ThemedText>
          <ThemedText className="text-sm" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>Member Since {user.memberSince}</ThemedText>
          <ThemedText className="text-sm" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>{user.memberId}</ThemedText>
        </View>

        {/* Payment Progress Bar */}
        <TouchableOpacity 
          onPress={onComingSoon}
          className="bg-primary-100 rounded-2xl px-4 py-3 flex-row items-center justify-between"
          activeOpacity={0.8}
        >
          <ThemedText className="text-white font-medium">Payment Progress</ThemedText>
          <View className="flex-row items-center">
            <ThemedText className="text-white mr-2">{user.paymentProgress}</ThemedText>
            <ChevronRightIcon size={16} color="white" />
          </View>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView className="px-6 pt-6">
        {/* MY PROFILE Section */}
        <View className="mb-6">
          <ThemedText className="text-gray-500 text-sm font-semibold mb-3 uppercase tracking-wide">MY PROFILE</ThemedText>
          <View className="bg-white p-2 rounded-2xl border border-gray-100">
            <MenuRow 
              icon={<UserCircleIcon size={20} color="#6B7280" />}
              label="Personal Information"
              onPress={() => router.push('/(others)/settings/personal-information')}
            />
            <MenuRow 
              icon={<CreditCardIcon size={20} color="#6B7280" />}
              label="KYC Documents"
              onPress={() => router.push('/(others)/settings/kyc-documents')}
            />
            <MenuRow 
              icon={<ShieldCheckIcon size={20} color="#6B7280" />}
              label="Account Verification"
              onPress={() => router.push('/(others)/settings/account-verification')}
              isLast
            />
          </View>
        </View>

        {/* DEVELOPER PROFILE Section - Only for Listers */}
        {user.role === 'lister' && (
          <View className="mb-6">
            <ThemedText className="text-gray-500 text-sm font-semibold mb-3 uppercase tracking-wide">DEVELOPER PROFILE</ThemedText>
            <View className="bg-white p-2 rounded-2xl border border-gray-100">
              <MenuRow 
                icon={<UserCircleIcon size={20} color="#1E5BF2" />}
                label="View Public Profile"
                onPress={() => router.push('/(others)/properties/lister')}
              />
          
              <MenuRow 
                icon={<BellIcon size={20} color="#8B5CF6" />}
                label="Property Analytics"
                onPress={() => router.push('/(others)/properties/lister/analytics')}
              />
              <MenuRow 
                icon={<ShieldCheckIcon size={20} color="#DC2626" />}
                label="Manage Buyers"
                onPress={() => router.push('/(others)/properties/lister/buyer')}
              />
              <MenuRow 
                icon={<WalletIcon size={20} color="#059669" />}
                label="Wallet"
                onPress={() => router.push('/(others)/properties/lister/wallet')}
                isLast
            />
            </View>
          </View>
        )}

        {/* PAYMENT & SETTINGS Section */}
        <View className="pb-32">
          <ThemedText className="text-gray-500 text-sm font-semibold mb-3 uppercase tracking-wide">PAYMENT & SETTINGS</ThemedText>
          <View className="bg-white p-2 rounded-2xl border border-gray-100">
            <MenuRow 
              icon={<CreditCardIcon size={20} color="#6B7280" />}
              label="Payment Methods"
              onPress={() => router.push('/(others)/settings/payment-methods')}
            />
            <MenuRow 
              icon={<BellIcon size={20} color="#6B7280" />}
              label="Notifications"
              onPress={() => router.push('/(others)/settings/notifications')}
            />
            <MenuRow 
              icon={<Cog6ToothIcon size={20} color="#6B7280" />}
              label="Help & Support"
              onPress={() => router.push('/(others)/settings/help-support')}
            />
            <MenuRow 
              icon={<ArrowRightOnRectangleIcon size={20} color="#EF4444" />}
              label="Logout"
              onPress={handleLogout}
              isLast
            />
          </View>
        </View>
      </ScrollView>

      {/* Logout Confirmation Bottom Sheet */}
      <LogoutConfirmationBottomSheet
        visible={showLogoutConfirmation}
        onClose={() => setShowLogoutConfirmation(false)}
        onConfirm={confirmLogout}
      />
    </AppView>
  )
}