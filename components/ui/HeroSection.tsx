import { useAppSelector } from '@/store/hooks';
import { selectCurrentUser } from '@/store/slices/authSlice';
import React from 'react';
import { View } from 'react-native';
import { ThemedText } from './ThemedText';

export default function HeroSection() {
  const currentUser = useAppSelector(selectCurrentUser);
  const isLister = currentUser?.customerType === 'lister' || currentUser?.role === 'lister';

  return (
    <View className="px-6 py-12 items-center bg-primary-200 rounded-b-3xl">
      <ThemedText 
        className="text-white text-center mb-6"
        style={{ 
          fontSize: 28,
          fontWeight: '700',
          fontFamily: 'PlaywriteUSModern-Regular',
          lineHeight: 40
        }}
      >
        {isLister ? 'Grow Your Real Estate Business' : 'Own Your Dream Home'}
      </ThemedText>
      
      <ThemedText 
        className="text-white text-center leading-relaxed"
        style={{ 
          fontSize: 14,
          fontWeight: '400',
          fontFamily: 'OpenSans-SemiCondensed',
          opacity: 0.95,
          
        }}
      >
        {isLister 
          ? 'Sell, rent, or offer booking spaces,\nmanage clients and grow your business'
          : 'Pay 30% deposit, move in today,\ncomplete payment later'
        }
      </ThemedText>
    </View>
  );
}
