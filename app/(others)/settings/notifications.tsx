import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import { Switch } from '@/components/ui/Switch'
import { ThemedText } from '@/components/ui/ThemedText'
import { useToast } from '@/context/ToastContext'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { RefreshControl, ScrollView } from 'react-native-gesture-handler'
import {
    BellIcon,
    ChatBubbleLeftRightIcon,
    ChevronLeftIcon,
    CreditCardIcon,
    EnvelopeIcon,
    HomeIcon,
    PhoneIcon,
    ShieldCheckIcon
} from 'react-native-heroicons/outline'

interface NotificationSetting {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  enabled: boolean
  category: 'general' | 'payments' | 'properties' | 'security'
}

export default function NotificationsScreen() {
  const router = useRouter()
  const { showToast } = useToast()

  const [notifications, setNotifications] = useState<NotificationSetting[]>([
    // General Notifications
    {
      id: '1',
      title: 'Push Notifications',
      description: 'Receive notifications on your device',
      icon: <BellIcon size={20} color="#1E5BF2" />,
      enabled: true,
      category: 'general'
    },
    {
      id: '2',
      title: 'Email Notifications',
      description: 'Receive updates via email',
      icon: <EnvelopeIcon size={20} color="#1E5BF2" />,
      enabled: true,
      category: 'general'
    },
    {
      id: '3',
      title: 'SMS Notifications',
      description: 'Receive text message alerts',
      icon: <PhoneIcon size={20} color="#1E5BF2" />,
      enabled: false,
      category: 'general'
    },
    // Payment Notifications
    {
      id: '4',
      title: 'Payment Reminders',
      description: 'Get reminded about upcoming payments',
      icon: <CreditCardIcon size={20} color="#10B981" />,
      enabled: true,
      category: 'payments'
    },
    {
      id: '5',
      title: 'Payment Confirmations',
      description: 'Confirmations when payments are received',
      icon: <CreditCardIcon size={20} color="#10B981" />,
      enabled: true,
      category: 'payments'
    },
    {
      id: '6',
      title: 'Payment Failures',
      description: 'Alerts when payments fail or are declined',
      icon: <CreditCardIcon size={20} color="#EF4444" />,
      enabled: true,
      category: 'payments'
    },
    // Property Notifications
    {
      id: '7',
      title: 'New Properties',
      description: 'Be notified of new properties matching your criteria',
      icon: <HomeIcon size={20} color="#8B5CF6" />,
      enabled: false,
      category: 'properties'
    },
    {
      id: '8',
      title: 'Property Updates',
      description: 'Updates about properties you\'re interested in',
      icon: <HomeIcon size={20} color="#8B5CF6" />,
      enabled: true,
      category: 'properties'
    },
    // Security Notifications
    {
      id: '9',
      title: 'Security Alerts',
      description: 'Important security and account updates',
      icon: <ShieldCheckIcon size={20} color="#F59E0B" />,
      enabled: true,
      category: 'security'
    },
    {
      id: '10',
      title: 'Login Notifications',
      description: 'Get notified of new login attempts',
      icon: <ShieldCheckIcon size={20} color="#F59E0B" />,
      enabled: false,
      category: 'security'
    }
  ])

  const handleToggle = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, enabled: !notification.enabled }
          : notification
      )
    )
    showToast('Notification settings updated', 'success')
  }

  const getCategoryTitle = (category: string) => {
    switch (category) {
      case 'general':
        return 'GENERAL NOTIFICATIONS'
      case 'payments':
        return 'PAYMENT NOTIFICATIONS'
      case 'properties':
        return 'PROPERTY NOTIFICATIONS'
      case 'security':
        return 'SECURITY NOTIFICATIONS'
      default:
        return 'NOTIFICATIONS'
    }
  }

  const NotificationRow = ({ notification, isLast = false }: { notification: NotificationSetting, isLast?: boolean }) => (
    <View className={`flex-row items-center justify-between py-4 ${!isLast ? 'border-b border-gray-100' : ''}`}>
      <View className="flex-row items-center flex-1">
        <View className="w-6 mr-4">{notification.icon}</View>
        <View className="flex-1">
          <ThemedText className="text-gray-800 font-medium">{notification.title}</ThemedText>
          <ThemedText className="text-gray-500 text-sm mt-1">{notification.description}</ThemedText>
        </View>
      </View>
      <Switch
        checked={notification.enabled}
        onChange={() => handleToggle(notification.id)}
      />
    </View>
  )

  // Group notifications by category
  const groupedNotifications = notifications.reduce((acc, notification) => {
    if (!acc[notification.category]) {
      acc[notification.category] = []
    }
    acc[notification.category].push(notification)
    return acc
  }, {} as Record<string, NotificationSetting[]>)

  const categories = ['general', 'payments', 'properties', 'security']

  return (
    <AppView 
      useSafeArea 
 
      withPadding 
      centered={true}

    >

<Header
          title="Notifications"
          leftComponent={
            <TouchableOpacity onPress={() => router.back()}>
              <ChevronLeftIcon size={24} color="#000" />
            </TouchableOpacity>
          }
          className="bg-white border-b border-gray-100"
        />
      <ScrollView showsVerticalScrollIndicator={false}
       contentContainerStyle={{ flexGrow: 1 }}
       style={{ flex: 1 }} keyboardShouldPersistTaps="handled" 
       className=" py-6"
       refreshControl={<RefreshControl refreshing={false} onRefresh={() => {}} />}>
        {/* Notification Settings by Category */}
        {categories.map((category, categoryIndex) => (
          <View key={category} className={`${categoryIndex > 0 ? 'mt-6' : 'mb-6'}`}>
            <ThemedText className="text-gray-500 text-sm font-semibold mb-3 uppercase tracking-wide">
              {getCategoryTitle(category)}
            </ThemedText>
            <View className="bg-white p-2 rounded-2xl border border-gray-100">
              {groupedNotifications[category].map((notification, index) => (
                <NotificationRow 
                  key={notification.id}
                  notification={notification}
                  isLast={index === groupedNotifications[category].length - 1}
                />
              ))}
            </View>
          </View>
        ))}

        {/* Notification Preferences */}
        <View className="bg-blue-50 rounded-2xl p-4 mt-6 border border-blue-100">
          <View className="flex-row items-center mb-2">
            <BellIcon size={20} color="#1E5BF2" />
            <ThemedText className="text-blue-800 font-semibold ml-2">Notification Preferences</ThemedText>
          </View>
          <ThemedText className="text-blue-700 text-sm mb-3">
            You can customize when and how you receive notifications. Some notifications are important for account security and payments.
          </ThemedText>
          <View className="flex-row items-center">
            <ChatBubbleLeftRightIcon size={16} color="#1E5BF2" />
            <ThemedText className="text-blue-700 text-sm ml-1">
              Quiet Hours: 10:00 PM - 7:00 AM
            </ThemedText>
          </View>
        </View>

        {/* Help Section */}
        <View className="bg-gray-50 rounded-2xl p-4 mt-6 border border-gray-100">
          <ThemedText className="text-gray-800 font-semibold mb-2">Need Help?</ThemedText>
          <ThemedText className="text-gray-600 text-sm mb-3">
            Having trouble with notifications? Our support team can help you configure your preferences.
          </ThemedText>
           <TouchableOpacity 
             className="bg-gray-200 py-2 px-4 rounded-xl items-center"
             onPress={() => router.push('/(others)/settings/help-support')}
           >
            <ThemedText className="text-gray-700 font-medium">Contact Support</ThemedText>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </AppView>
  )
}
