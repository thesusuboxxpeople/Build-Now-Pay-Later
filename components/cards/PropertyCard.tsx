import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { HeartIcon } from 'react-native-heroicons/solid';
import { ThemedText } from '../ui/ThemedText';

interface PropertyCardProps {
  title: string;
  location: string;
  price: string;
  deposit: string;
  bedrooms: number;
  bathrooms: number;
  garage: number;
  image?: string;
  type?: 'rent' | 'sell' | 'booking';
  liked?: boolean;
  onToggleLike?: () => void;
  onPress?: () => void;
  onApplyPress?: () => void;
}

export default function PropertyCard({
  title,
  location,
  price,
  deposit,
  bedrooms,
  bathrooms,
  garage,
  image,
  type,
  liked,
  onToggleLike,
  onPress,
  onApplyPress
}: PropertyCardProps) {
  const getTypeBadge = (value?: 'rent' | 'sell' | 'booking') => {
    if (!value) return null;
    const label = value === 'rent' ? 'For Rent' : value === 'sell' ? 'For Sale' : 'Booking';
    const bg = value === 'rent' ? '#10B981' : value === 'sell' ? '#1E5BF2' : '#8B5CF6';
    return (
      <View className="px-2 py-1 rounded-full" style={{ backgroundColor: bg }}>
        <ThemedText className="text-white text-xs font-semibold">{label}</ThemedText>
      </View>
    );
  };

  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress} className="bg-white rounded-2xl overflow-hidden h-80 mb-2" style={{
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.07,
      shadowRadius: 16,
      elevation: 4,
    }}>
      {/* Property Image */}
      <View className="h-48 bg-gray-100">
        {image ? (
          <Image source={{ uri: image }} className="w-full h-full" resizeMode="cover" />
        ) : (
          <View className="flex-1 bg-gray-200 items-center justify-center">
            <ThemedText className="text-gray-400 text-6xl">🏠</ThemedText>
          </View>
        )}
        {/* Overlay Controls */}
        <View className="absolute top-3 left-3 right-3 p-3  flex-row items-center justify-between">
          {getTypeBadge(type)}
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation();
              onToggleLike?.();
            }}
            className="w-9 h-9 rounded-full bg-white/95 items-center justify-center"
            activeOpacity={0.85}
          >
            <HeartIcon size={24} color={liked ? '#EF4444' : '#6B7280'} />
          </TouchableOpacity>
        </View>
      </View>
      
      {/* Property Details */}
      <View className="p-4 flex-1 justify-between">
        {/* Title and Price Row */}
        <View className="flex-row items-start justify-between mb-2">
          <View className="flex-1 pr-2">
            <ThemedText className="text-base font-bold text-gray-900" numberOfLines={1}>
              {title}
            </ThemedText>
            <ThemedText className="text-gray-600 text-xs mt-1" numberOfLines={1}>
              {location}
            </ThemedText>
          </View>
          <View className="items-end">
            <ThemedText className="text-base font-bold" style={{ color: '#1E5BF2' }}>
              {price}
            </ThemedText>
            <ThemedText className="text-gray-500 text-xs">
              {deposit}
            </ThemedText>
          </View>
        </View>
        
        {/* Bottom Section with Amenities and Button */}
        <View className="flex-row items-center justify-between mt-auto">
          {/* Amenities */}
          <View className="flex-row items-center" style={{ gap: 12 }}>
            <View className="flex-row items-center">
              <ThemedText className="text-gray-500 mr-1 text-sm">🛏️</ThemedText>
              <ThemedText className="text-gray-700 font-medium text-xs">{bedrooms}</ThemedText>
            </View>
            <View className="flex-row items-center">
              <ThemedText className="text-gray-500 mr-1 text-sm">🚿</ThemedText>
              <ThemedText className="text-gray-700 font-medium text-xs">{bathrooms}</ThemedText>
            </View>
            <View className="flex-row items-center">
              <ThemedText className="text-gray-500 mr-1 text-sm">🚗</ThemedText>
              <ThemedText className="text-gray-700 font-medium text-xs">{garage}</ThemedText>
            </View>
          </View>
          
          {/* Apply Button */}
          <TouchableOpacity
          onPress={onPress}
            className="bg-blue-600 px-4 py-2 rounded-lg"
            activeOpacity={0.8}
          >
            <ThemedText className="text-white font-semibold text-xs">
              Check
            </ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}
