import { Stack } from 'expo-router'

export default function CreatePropertyLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ 
          headerShown: false,
          title: 'Create Property'
        }} 
      />
    </Stack>
  )
}


