import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { ThemedText } from './ThemedText';

interface ProfileIconProps {
  onPress?: () => void;
  name?: string;
  profileImage?: string | null;
  size?: number;
}

export default function ProfileIcon({ 
  onPress, 
  name = 'Alex Smith',
  profileImage = null,
  size = 12
}: ProfileIconProps) {
  const getInitials = (fullName: string) => {
    const parts = fullName.trim().split(' ');
    const first = parts[0]?.[0] ?? '';
    const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
    return (first + last).toUpperCase();
  };

  return (
    <TouchableOpacity 
      onPress={onPress}
      className={`w-${size} h-${size} rounded-full overflow-hidden`}
      activeOpacity={0.8}
    >
      {profileImage ? (
        <Image
          source={{ uri: profileImage }}
          className={`w-${size} h-${size} rounded-full`}
          resizeMode="cover"
        />
      ) : (
        <View className={`w-${size} h-${size} rounded-full bg-gray-100 items-center justify-center`}>
          <ThemedText className="text-gray-600 font-bold text-lg">
            {getInitials(name)}
          </ThemedText>
        </View>
      )}
    </TouchableOpacity>
  );
}




