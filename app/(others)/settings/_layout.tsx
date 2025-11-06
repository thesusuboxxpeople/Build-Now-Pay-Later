import { Stack } from 'expo-router'
import React from 'react'

export default function SettingsLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="account-verification" options={{ title: 'Account Verification' }} />
      <Stack.Screen name="kyc-documents" options={{ title: 'KYC Documents' }} />
      <Stack.Screen name="personal-information" options={{ title: 'Personal Information' }} />
      <Stack.Screen name="payment-methods" options={{ title: 'Payment Methods' }} />
      <Stack.Screen name="notifications" options={{ title: 'Notifications' }} />
      <Stack.Screen name="help-support" options={{ title: 'Help & Support' }} />
    </Stack>
  )
}

