import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export const PromoCard = () => (
  <TouchableOpacity 
    onPress={() => router.push('/(others)/tracker')}
    className="rounded-2xl p-5 mt-4 flex-row items-center justify-between border border-primary-100"
    activeOpacity={0.8}
  >
    <View className="flex-1 pr-4">
      <Text className="text-black text-xl font-semibold">Savings Tracker</Text>
      <Text className="text-black/70 mt-1">Track all your savings progress!</Text>
    </View>
    <MaterialIcons name="track-changes" size={40} color="#8A0303" />
  </TouchableOpacity>
);
