import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ThemedText } from './ThemedText';

interface SectionHeaderProps {
  title: string;
  actionText?: string;
  onActionPress?: () => void;
}

export default function SectionHeader({ 
  title, 
  actionText = 'View All',
  onActionPress,
}: SectionHeaderProps) {
  return (
    <View className="flex-row items-end justify-between px-6 mt-8 mb-4">
      <View>
        <ThemedText className="text-2xl font-bold text-gray-900">
          {title}
        </ThemedText>
      </View>
      {actionText && onActionPress ? (
        <TouchableOpacity onPress={onActionPress} activeOpacity={0.8}>
          <ThemedText className="font-semibold" style={{ color: '#1E5BF2' }}>
            {actionText}
          </ThemedText>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}
