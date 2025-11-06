import React from 'react';
import { View } from 'react-native';
import { ThemedText } from '../ui/ThemedText';

interface HowItWorksStepProps {
  stepNumber: number;
  title: string;
  description: string;
  color?: string;
}

export default function HowItWorksStep({
  stepNumber,
  title,
  description,
  color = '#4ADE80'
}: HowItWorksStepProps) {
  return (
    <View className="flex-row items-start mb-6">
      {/* Step Number */}
      <View 
        className="w-10 h-10 rounded-full items-center justify-center mr-4"
        style={{ backgroundColor: color }}
      >
        <ThemedText className="text-white text-lg font-bold">
          {stepNumber}
        </ThemedText>
      </View>
      
      {/* Step Content */}
      <View className="flex-1">
        <ThemedText className="text-lg font-bold text-gray-800 mb-1">
          {title}
        </ThemedText>
        <ThemedText className="text-gray-500 text-sm leading-5">
          {description}
        </ThemedText>
      </View>
    </View>
  );
}

