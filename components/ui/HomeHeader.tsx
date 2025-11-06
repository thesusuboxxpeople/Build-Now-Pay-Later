import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { CurrencyDollarIcon } from 'react-native-heroicons/outline';
import { ThemedText } from './ThemedText';
import { AppView } from '../AppView';

interface HomeHeaderProps {
  onNotificationPress?: () => void;
  onProfilePress?: () => void;
}

export default function HomeHeader({ 
  onNotificationPress, 
  onProfilePress 
}: HomeHeaderProps) {
  // Mock user data - in real app this would come from user context/state
  const user = {
    name: 'Alex Smith',
    profileImage: null, // null means no profile image uploaded
    monthlyIncome: 'GHS 8,500',
  };

  const getInitials = (fullName: string) => {
    const parts = fullName.trim().split(' ');
    const first = parts[0]?.[0] ?? '';
    const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
    return (first + last).toUpperCase();
  };

  return (
    <AppView useSafeArea className="bg-white">
      {/* Top Row - Logo and Notifications */}
  

      {/* User Profile Section */}
      <View className="px-6 pb-4">
        <View className="flex-row items-center justify-between">
          {/* User Profile */}
          <TouchableOpacity 
            onPress={onProfilePress}
            className="flex-row items-center flex-1 mr-4"
            activeOpacity={0.8}
          >
            {/* Profile Image */}
            <View className="mr-3">
              {user.profileImage ? (
                <Image
                  source={{ uri: user.profileImage }}
                  className="w-12 h-12 rounded-full"
                  resizeMode="cover"
                />
              ) : (
                <View className="w-12 h-12 rounded-full bg-gray-100 items-center justify-center">
                  <ThemedText className="text-gray-600 font-bold text-lg">
                    {getInitials(user.name)}
                  </ThemedText>
                </View>
              )}
            </View>

            {/* User Info */}
            <View className="flex-1">
              <ThemedText className="text-gray-900 font-semibold text-lg">
                {user.name}
              </ThemedText>
              <ThemedText className="text-gray-500 text-sm">
                Welcome back!
              </ThemedText>
            </View>
          </TouchableOpacity>

          {/* Income Info */}
          <View className="bg-primary-50 rounded-xl px-3 py-2 flex-row items-center">
            <CurrencyDollarIcon size={16} color="#1E40AF" />
            <View className="ml-2">
              <ThemedText className="text-primary-100 font-semibold text-sm">
                {user.monthlyIncome}
              </ThemedText>
              <ThemedText className="text-primary-100 text-xs">
                Monthly
              </ThemedText>
            </View>
          </View>
        </View>
      </View>
    </AppView>
  );
}
