import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import ProgressBar from '../ui/ProgressBar';
import { ThemedText } from '../ui/ThemedText';

interface ProgressCardProps {
  percentage?: number;
  amountPaid?: string;
  amountRemaining?: string;
  onPress?: () => void;
}

export default function ProgressCard({ 
  percentage = 65,
  amountPaid = "GHS 45,000 paid",
  amountRemaining = "GHS 25,000 remaining",
  onPress
}: ProgressCardProps) {
  return (
    <TouchableOpacity 
      onPress={onPress}
      className="mx-6 -mt-8 bg-white rounded-2xl p-6"
      activeOpacity={0.95}
      style={{
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.08,
        shadowRadius: 16,
        elevation: 4,
      }}
    >
      <View className="flex-row items-center justify-between mb-3">
        <ThemedText className="text-base font-semibold text-gray-900">
          Your Progress
        </ThemedText>
        <ThemedText className="text-xl font-bold" style={{ color: '#1E5BF2' }}>
          {percentage}%
        </ThemedText>
      </View>
      
      <ProgressBar 
        value={percentage} 
        max={100} 
        height={8}
        color="#FF6B35"
        trackColor="#F3F4F6"
        rounded={true}
      />
      
      <View className="flex-row items-center justify-between mt-3">
        <ThemedText className="text-gray-600">
          {amountPaid}
        </ThemedText>
        <ThemedText className="text-gray-600">
          {amountRemaining}
        </ThemedText>
      </View>
    </TouchableOpacity>
  );
}
