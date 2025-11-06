import { Stack } from 'expo-router'
import React from 'react'

export default function ListerLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Lister Profile' }} />
      <Stack.Screen name="analytics" options={{ title: 'Property Analytics' }} />
      <Stack.Screen name="buyer" options={{ title: 'Manage Buyers' }} />
      <Stack.Screen name="wallet" options={{ title: 'Wallet' }} />
    </Stack>
  )
}

