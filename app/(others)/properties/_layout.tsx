import { Stack } from 'expo-router'
import React from 'react'

export default function PropertiesLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="[details]" options={{ title: 'Property Details' }} />
      <Stack.Screen name="lister" options={{ title: 'Lister Profile' }} />
      <Stack.Screen name="check" options={{ title: 'Property Checkout' }} />
 
    </Stack>
  )
}
