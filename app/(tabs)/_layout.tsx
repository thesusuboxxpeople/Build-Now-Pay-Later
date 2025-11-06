import { Tabs } from 'expo-router';
import React from 'react';
import { Animated, Platform } from 'react-native';
import { CreditCardIcon as CardOutline, ChartBarIcon as ChartOutline, HomeIcon as HomeOutline, MagnifyingGlassIcon as SearchOutline, UserIcon as UserOutline } from 'react-native-heroicons/outline';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HapticTab } from '@/components/haptic-tab';
// Using heroicons outline across platforms
import { useColorScheme } from '@/hooks/use-color-scheme';

type AnimatedTabIconProps = { render: (props: { color: string }) => React.ReactNode; color: string; focused: boolean };

const AnimatedTabIcon: React.FC<AnimatedTabIconProps> = ({ render, color, focused }) => {
  const scale = React.useRef(new Animated.Value(1)).current;
  const opacity = React.useRef(new Animated.Value(0.8)).current;
  const translateY = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: focused ? 1.15 : 1,
        useNativeDriver: true,
        friction: 6,
        tension: 120,
      }),
      Animated.timing(opacity, {
        toValue: focused ? 1 : 0.8,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: focused ? -2 : 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, [focused]);

  return (
    <Animated.View style={{ transform: [{ scale }, { translateY }], opacity }}>
      {render({ color })}
    </Animated.View>
  );
};

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarButton: HapticTab,
        tabBarActiveTintColor: '#1E40AF',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarLabelStyle: {
          fontSize: 12,
        },
        tabBarStyle: {
          position: 'absolute',
          left: 12,
          right: 12,
          bottom: Platform.OS === 'ios' ? Math.max(insets.bottom, 12) : Math.max(insets.bottom, 10),
          height: 60,
          backgroundColor: '#ffffff',

          borderWidth: 1,
          borderColor: '#E5E7EB',
          paddingBottom: Platform.OS === 'ios' ? 6 : 8,
          paddingTop: 6,
       
          marginBottom: 0,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <AnimatedTabIcon color={color} focused={focused} render={({ color }) => (
              <HomeOutline size={26} color={color as string} />
            )} />
          ),
        }}
      />
      <Tabs.Screen
        name="browse"
        options={{
          title: 'Browse',
          tabBarIcon: ({ color, focused }) => (
            <AnimatedTabIcon color={color} focused={focused} render={({ color }) => (
              <SearchOutline size={26} color={color as string} />
            )} />
          ),
        }}
      />
      <Tabs.Screen
        name="payments"
        options={{
          title: 'Payments',
          tabBarIcon: ({ color, focused }) => (
            <AnimatedTabIcon color={color} focused={focused} render={({ color }) => (
              <CardOutline size={26} color={color as string} />
            )} />
          ),
        }}
      />
      <Tabs.Screen
        name="progress"
        options={{
          title: 'Progress',
          tabBarIcon: ({ color, focused }) => (
            <AnimatedTabIcon color={color} focused={focused} render={({ color }) => (
              <ChartOutline size={26} color={color as string} />
            )} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <AnimatedTabIcon color={color} focused={focused} render={({ color }) => (
              <UserOutline size={26} color={color as string} />
            )} />
          ),
        }}
      />
    </Tabs>
  );
}
