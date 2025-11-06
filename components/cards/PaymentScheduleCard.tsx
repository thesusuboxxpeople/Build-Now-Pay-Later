import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ThemedText } from '../ui/ThemedText';

interface PaymentScheduleCardProps {
  date: string;
  type: string;
  amount: string;
  status: 'completed' | 'pending' | 'upcoming';
  onPress?: () => void;
}

export default function PaymentScheduleCard({
  date,
  type,
  amount,
  status,
  onPress
}: PaymentScheduleCardProps) {
  const getStatusStyles = () => {
    switch (status) {
      case 'completed':
        return {
          bgColor: '#F0FDF4',
          iconColor: '#10B981',
          icon: '✓',
          textColor: '#10B981'
        };
      case 'pending':
        return {
          bgColor: '#FEF3C7',
          iconColor: '#F59E0B',
          icon: '⏰',
          textColor: '#F59E0B'
        };
      case 'upcoming':
        return {
          bgColor: '#F3F4F6',
          iconColor: '#6B7280',
          icon: '📅',
          textColor: '#374151'
        };
      default:
        return {
          bgColor: '#F3F4F6',
          iconColor: '#6B7280',
          icon: '📅',
          textColor: '#374151'
        };
    }
  };

  const statusStyles = getStatusStyles();

  return (
    <TouchableOpacity 
      onPress={onPress}
      className="flex-row items-center p-4 rounded-2xl mb-3"
      style={{ backgroundColor: statusStyles.bgColor }}
      activeOpacity={0.95}
    >
      {/* Status Icon */}
      <View 
        className="w-10 h-10 rounded-full items-center justify-center mr-4"
        style={{ backgroundColor: statusStyles.iconColor }}
      >
        <ThemedText className="text-white text-lg">
          {statusStyles.icon}
        </ThemedText>
      </View>
      
      {/* Payment Info */}
      <View className="flex-1">
        <ThemedText className="text-base font-semibold text-gray-800">
          {date}
        </ThemedText>
        <ThemedText className="text-gray-500 text-sm">
          {type}
        </ThemedText>
      </View>
      
      {/* Amount */}
      <ThemedText 
        className="text-lg font-bold"
        style={{ color: statusStyles.textColor }}
      >
        {amount}
      </ThemedText>
    </TouchableOpacity>
  );
}

