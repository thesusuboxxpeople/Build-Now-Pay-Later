import { Stack } from 'expo-router'

export default function OthersLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="settings" 
        options={{ 
          headerShown: false,

        }} 
      />
   
      <Stack.Screen 
        name="properties" 
        options={{ 
          headerShown: false,
          title: 'Property Details'
        }} 
      />
      <Stack.Screen 
        name="payments" 
        options={{ 
          headerShown: false,
          title: 'Payments'
        }} 
      />
      <Stack.Screen 
        name="notifications" 
        options={{ 
          headerShown: false,
          title: 'Notifications'
        }} 
      />
    </Stack>
  )
}
