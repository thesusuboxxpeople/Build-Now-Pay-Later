import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ThemedText } from '../ui/ThemedText';

interface ActionCardProps {
  title: string;
  description: string;
  icon: string;
  iconBgColor?: string;
  onPress?: () => void;
}

export default function ActionCard({ 
  title, 
  description, 
  icon, 
  iconBgColor = "#F3F4F6",
  onPress 
}: ActionCardProps) {
  return (
    <TouchableOpacity 
      onPress={onPress}
      className="flex-1 bg-white rounded-2xl p-6"
      activeOpacity={0.9}
      style={{
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 3,
      }}
    >
      <View className="items-start">
        <View 
          className="w-16 h-16 rounded-2xl items-center justify-center mb-4"
          style={{ backgroundColor: iconBgColor }}
        >
          <View className="w-12 h-12 bg-white rounded-xl items-center justify-center" style={{
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.08,
            shadowRadius: 8,
            elevation: 2,
          }}>
            <ThemedText className="text-2xl">{icon}</ThemedText>
          </View>
        </View>
        
        <ThemedText className="text-lg font-bold text-gray-900 mb-1">
          {title}
        </ThemedText>
        
        <ThemedText className="text-gray-600 text-sm leading-5">
          {description}
        </ThemedText>
      </View>
    </TouchableOpacity>
  );
}
