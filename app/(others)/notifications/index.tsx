import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import { ThemedText } from '@/components/ui/ThemedText'
import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Dimensions, ScrollView, TouchableOpacity, View } from 'react-native'
import { RefreshControl } from 'react-native-gesture-handler'
import {
  BellIcon,
  CalendarIcon,
  CheckCircleIcon,
  ChevronLeftIcon,
  ClockIcon,
  CreditCardIcon,
  ExclamationTriangleIcon,
  HomeIcon,
  InformationCircleIcon,
  XCircleIcon
} from 'react-native-heroicons/outline'

const { width } = Dimensions.get('window')

interface Notification {
  id: string
  type: 'payment' | 'property' | 'system'
  title: string
  message: string
  time: string
  date: string
  read: boolean
  icon: React.ReactNode
  status?: 'success' | 'warning' | 'error' | 'info'
  actionUrl?: string
}

export default function NotificationsScreen() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'all' | 'payment' | 'property' | 'system'>('all')

  // Mock notifications data
  const notifications: Notification[] = [
    // Payment Notifications
    {
      id: '1',
      type: 'payment',
      title: 'Payment Received',
      message: 'Your monthly payment of GHS 6,000 has been successfully processed.',
      time: '2:30 PM',
      date: 'Today',
      read: false,
      status: 'success',
      icon: <CreditCardIcon size={24} color="#10B981" />,
      actionUrl: '/(others)/payments/[details]'
    },
    {
      id: '2',
      type: 'payment',
      title: 'Payment Reminder',
      message: 'Your next payment of GHS 6,000 is due in 3 days.',
      time: '9:15 AM',
      date: 'Today',
      read: false,
      status: 'warning',
      icon: <CalendarIcon size={24} color="#F59E0B" />,
      actionUrl: '/(others)/payments/[details]'
    },
    {
      id: '3',
      type: 'payment',
      title: 'Payment Failed',
      message: 'Your payment of GHS 6,000 failed due to insufficient funds.',
      time: '11:45 PM',
      date: 'Yesterday',
      read: true,
      status: 'error',
      icon: <XCircleIcon size={24} color="#EF4444" />,
      actionUrl: '/(others)/payments/[details]'
    },
    // Property Notifications
    {
      id: '4',
      type: 'property',
      title: 'New Property Match',
      message: '3 new properties in East Legon match your search criteria.',
      time: '4:20 PM',
      date: 'Yesterday',
      read: false,
      status: 'info',
      icon: <HomeIcon size={24} color="#8B5CF6" />,
      actionUrl: '/(tabs)/browse'
    },
    {
      id: '5',
      type: 'property',
      title: 'Property Update',
      message: 'The property "Modern 3-Bedroom Villa" has been updated with new photos.',
      time: '1:15 PM',
      date: 'Yesterday',
      read: true,
      status: 'info',
      icon: <HomeIcon size={24} color="#8B5CF6" />,
      actionUrl: '/(others)/properties/[details]'
    },
    {
      id: '6',
      type: 'property',
      title: 'Viewing Confirmed',
      message: 'Your property viewing for "Luxury Apartment Complex" is confirmed for tomorrow at 2:00 PM.',
      time: '10:30 AM',
      date: 'Yesterday',
      read: false,
      status: 'success',
      icon: <CheckCircleIcon size={24} color="#10B981" />,
      actionUrl: '/(others)/properties/[details]'
    },
    // System Notifications
    {
      id: '7',
      type: 'system',
      title: 'Account Verified',
      message: 'Congratulations! Your account has been successfully verified.',
      time: '3:45 PM',
      date: '2 days ago',
      read: true,
      status: 'success',
      icon: <CheckCircleIcon size={24} color="#10B981" />,
      actionUrl: '/(others)/settings/account-verification'
    },
    {
      id: '8',
      type: 'system',
      title: 'Maintenance Notice',
      message: 'The app will undergo maintenance on Sunday from 2:00 AM to 4:00 AM.',
      time: '6:00 PM',
      date: '3 days ago',
      read: true,
      status: 'info',
      icon: <InformationCircleIcon size={24} color="#1E5BF2" />,
    },
    {
      id: '9',
      type: 'system',
      title: 'Security Alert',
      message: 'New login detected from a new device. If this wasn\'t you, please secure your account.',
      time: '8:20 AM',
      date: '3 days ago',
      read: true,
      status: 'warning',
      icon: <ExclamationTriangleIcon size={24} color="#F59E0B" />,
      actionUrl: '/(others)/settings/account-verification'
    }
  ]

  const filteredNotifications = notifications.filter(notification => 
    activeTab === 'all' || notification.type === activeTab
  )

  const unreadCount = notifications.filter(n => !n.read).length
  const paymentUnreadCount = notifications.filter(n => n.type === 'payment' && !n.read).length
  const propertyUnreadCount = notifications.filter(n => n.type === 'property' && !n.read).length
  const systemUnreadCount = notifications.filter(n => n.type === 'system' && !n.read).length

  const handleNotificationPress = (notification: Notification) => {
    if (notification.actionUrl) {
      router.push(notification.actionUrl as any)
    }
  }

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'success': return '#10B981'
      case 'warning': return '#F59E0B'
      case 'error': return '#EF4444'
      case 'info': return '#1E5BF2'
      default: return '#6B7280'
    }
  }

  const NotificationCard = ({ notification }: { notification: Notification }) => (
    <TouchableOpacity
      onPress={() => handleNotificationPress(notification)}
      className="bg-white rounded-xl p-4 mb-3 border border-gray-100"
  
      activeOpacity={0.8}
    >
      <View className="flex-row items-start">
        <View className="w-12 h-12 rounded-full bg-gray-100 items-center justify-center mr-3">
          {notification.icon}
        </View>
        <View style={{ flex: 1 }}>
          <View className="flex-row items-start justify-between mb-1">
            <ThemedText className="text-gray-900 font-semibold text-base" style={{ flex: 1 }}>
              {notification.title}
            </ThemedText>
            {!notification.read && (
              <View className="w-2 h-2 rounded-full bg-primary-100 ml-2 mt-1" />
            )}
          </View>
          <ThemedText className="text-gray-700 text-sm mb-2 leading-5">
            {notification.message}
          </ThemedText>
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <ClockIcon size={14} color="#6B7280" />
              <ThemedText className="text-gray-500 text-xs ml-1">
                {notification.date} • {notification.time}
              </ThemedText>
            </View>
            {notification.status && (
              <View 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: getStatusColor(notification.status) }}
              />
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  )

   const TabButton = ({ 
     tab, 
     label, 
     count, 
     isActive 
   }: { 
     tab: string, 
     label: string, 
     count: number, 
     isActive: boolean 
   }) => (
     <TouchableOpacity
       onPress={() => setActiveTab(tab as any)}
       className={`py-3 px-4 rounded-xl mx-1 ${isActive ? 'bg-primary-100' : 'bg-gray-100'}`}
       activeOpacity={0.8}
     >
       <View className="flex-row items-center">
         <ThemedText className={`text-sm font-medium ${isActive ? 'text-white' : 'text-gray-700'}`}>
           {label}
         </ThemedText>
         {count > 0 && (
           <View className={`w-5 h-5 rounded-full items-center justify-center ml-2 ${isActive ? 'bg-white' : 'bg-primary-100'}`}>
             <ThemedText className={`text-xs font-bold ${isActive ? 'text-primary-100' : 'text-white'}`}>
               {count}
             </ThemedText>
           </View>
         )}
       </View>
     </TouchableOpacity>
   )

  return (
   
    <AppView useSafeArea backgroundColor="#ffffff" avoidKeyboard  withPadding={false} className="flex-1" centered={false}>
   
          
          <Header
            title="Notifications"
            leftComponent={
              <TouchableOpacity onPress={() => router.back()}>
                <ChevronLeftIcon size={24} color="#000" />
              </TouchableOpacity>
            }
            rightComponent={
              <View className="flex-row items-center">
                <BellIcon size={20} color="#1E5BF2" />
                {unreadCount > 0 && (
                  <View className="w-5 h-5 rounded-full bg-red-500 items-center justify-center -ml-2 -mt-2">
                    <ThemedText className="text-white text-xs font-bold">
                      {unreadCount}
                    </ThemedText>
                  </View>
                )}
              </View>
            }
            className="bg-white border-b px-3 border-gray-100"
          />

           {/* Mark All as Read Button */}
           {filteredNotifications.length > 0 && (
             <View className="px-6 py-4">
               <TouchableOpacity 
                 className="bg-gray-200 py-3 rounded-xl items-center"
                 activeOpacity={0.8}
               >
                 <ThemedText className="text-gray-700 font-medium">Mark All as Read</ThemedText>
               </TouchableOpacity>
             </View>
           )}

           {/* Tabs */}
           <View className="py-4">
             <ScrollView 
               horizontal 
               showsHorizontalScrollIndicator={false}
               contentContainerStyle={{ paddingHorizontal: 24 }}
             >
               <TabButton 
                 tab="all" 
                 label="All" 
                 count={unreadCount} 
                 isActive={activeTab === 'all'} 
               />
               <TabButton 
                 tab="payment" 
                 label="Payment" 
                 count={paymentUnreadCount} 
                 isActive={activeTab === 'payment'} 
               />
               <TabButton 
                 tab="property" 
                 label="Property" 
                 count={propertyUnreadCount} 
                 isActive={activeTab === 'property'} 
               />
               <TabButton 
                 tab="system" 
                 label="System" 
                 count={systemUnreadCount} 
                 isActive={activeTab === 'system'} 
               />
             </ScrollView>
           </View>

          {/* Notifications List */}
          <ScrollView 
            className="px-6"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ flexGrow: 1 }}
            style={{ flex: 1 }}
            keyboardShouldPersistTaps="handled"
            refreshControl={<RefreshControl refreshing={false} onRefresh={() => {}} />}
          >
            {filteredNotifications.length === 0 ? (
              <View className="items-center py-12">
                <BellIcon size={48} color="#D1D5DB" />
                <ThemedText className="text-gray-500 text-lg font-medium mt-4">No notifications</ThemedText>
                <ThemedText className="text-gray-400 text-sm text-center mt-2">
                  {activeTab === 'all' 
                    ? 'You\'re all caught up!' 
                    : `No ${activeTab} notifications at the moment`
                  }
                </ThemedText>
              </View>
            ) : (
              filteredNotifications.map((notification) => (
                <NotificationCard key={notification.id} notification={notification} />
              ))
            )}
          </ScrollView>

      
      </AppView>

  )
}
