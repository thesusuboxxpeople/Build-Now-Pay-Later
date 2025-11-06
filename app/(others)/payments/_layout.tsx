import { Stack } from 'expo-router'
import React from 'react'

export default function PaymentsLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="[details]" options={{ title: 'Payment Details' }} />
      <Stack.Screen name="installment" options={{ title: 'Installment Progress' }} />
    </Stack>
  )
}
