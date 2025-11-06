import { Stack } from 'expo-router'

export default function PersonalInformationLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ 
          headerShown: false,
          title: 'Personal Information'
        }} 
      />
      <Stack.Screen 
        name="change-personal-information" 
        options={{ 
          headerShown: false,
          title: 'Change Personal Information'
        }} 
      />
      <Stack.Screen 
        name="change-address" 
        options={{ 
          headerShown: false,
          title: 'Change Address'
        }} 
      />
      <Stack.Screen 
        name="change-password" 
        options={{ 
          headerShown: false,
          title: 'Change Password'
        }} 
      />
    </Stack>
  )
}




