import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import { ThemedText } from '@/components/ui/ThemedText'
import { useToast } from '@/context/ToastContext'
import { useRouter } from 'expo-router'
import { ScrollView, TouchableOpacity, View } from 'react-native'
import {
    ChevronLeftIcon,
    ChevronRightIcon,
    LockClosedIcon,
    MapPinIcon,
    UserIcon
} from 'react-native-heroicons/outline'

export default function PersonalInformationIndexScreen() {
  const router = useRouter()
  const { showToast } = useToast()

  const menuItems = [
    {
      id: 'personal-info',
      title: 'Change Personal Information',
      description: 'Update your name, email, phone, and date of birth',
      icon: <UserIcon size={24} color="#6B7280" />,
      onPress: () => router.push('/(others)/settings/personal-information/change-personal-information')
    },
    {
      id: 'address',
      title: 'Change Address',
      description: 'Update your residential address and location details',
      icon: <MapPinIcon size={24} color="#6B7280" />,
      onPress: () => router.push('/(others)/settings/personal-information/change-address')
    },
    {
      id: 'password',
      title: 'Change Password',
      description: 'Update your account password for security',
      icon: <LockClosedIcon size={24} color="#6B7280" />,
      onPress: () => router.push('/(others)/settings/personal-information/change-password')
    }
  ]

  const MenuRow = ({ item }: { item: typeof menuItems[0] }) => (
    <TouchableOpacity 
      onPress={item.onPress}
      className="bg-white rounded-2xl p-4 border border-gray-100 mb-4"
      activeOpacity={0.8}
    >
      <View className="flex-row items-center justify-between">
        <View style={{ flex: 1 }} className="flex-row items-center">
          <View className="mr-4">
            {item.icon}
          </View>
          <View style={{ flex: 1 }}>
            <ThemedText className="text-gray-800 font-semibold text-base mb-1">
              {item.title}
            </ThemedText>
            <ThemedText className="text-gray-600 text-sm">
              {item.description}
            </ThemedText>
          </View>
        </View>
        <ChevronRightIcon size={20} color="#D1D5DB" />
      </View>
    </TouchableOpacity>
  )

  return (
    <AppView useSafeArea withPadding={true} style={{ flex: 1 }}>
      <Header
        title="Personal Information"
        titleClassName='text-xl  text-gray-800 '
        leftComponent={
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeftIcon size={24} color="#000" />
          </TouchableOpacity>
        }
        className="bg-white border-b border-gray-100"
      />

      <ScrollView style={{ flex: 1 }} className="py-6">
        {/* Header Section */}
        <View className="mb-6">
          <ThemedText className="text-lg font-semibold text-gray-800 mb-2">
            Manage Your Information
          </ThemedText>
          <ThemedText className="text-gray-600 text-sm">
            Update your personal details, address, and security settings
          </ThemedText>
        </View>

        {/* Menu Items */}
        <View className="mb-6">
          {menuItems.map((item) => (
            <MenuRow key={item.id} item={item} />
          ))}
        </View>

        {/* Info Card */}
        <View className="bg-blue-50 rounded-2xl p-4 mb-8 border border-blue-100">
          <ThemedText className="text-blue-800 font-semibold mb-2">ℹ️ Information</ThemedText>
          <ThemedText className="text-blue-700 text-sm">
            Keeping your information up to date helps us provide better service and ensures account security.
          </ThemedText>
        </View>
      </ScrollView>
    </AppView>
  )
}
