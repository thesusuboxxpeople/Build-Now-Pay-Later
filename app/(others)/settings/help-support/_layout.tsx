import { Stack } from 'expo-router'

export default function HelpSupportLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        presentation: 'card',
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{
          title: 'Help & Support',
          headerShown: false,
        }}
      />
      <Stack.Screen 
        name="contact-support" 
        options={{
          title: 'Contact Support',
          headerShown: false,
        }}
      />
      <Stack.Screen 
        name="faq" 
        options={{
          title: 'FAQ',
          headerShown: false,
        }}
      />
      <Stack.Screen 
        name="terms-conditions" 
        options={{
          title: 'Terms & Conditions',
          headerShown: false,
        }}
      />
      <Stack.Screen 
        name="privacy-policy" 
        options={{
          title: 'Privacy Policy',
          headerShown: false,
        }}
      />
    </Stack>
  )
}

