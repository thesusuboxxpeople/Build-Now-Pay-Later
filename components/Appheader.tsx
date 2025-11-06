
import { useAppSelector } from '@/store/hooks';
import { selectCurrentUser } from '@/store/slices/authSlice';
import { router } from "expo-router";
import { View } from "react-native";
import Bell from "./ui/Bell";
import ProfileIcon from "./ui/ProfileIcon";
import { ThemedText } from "./ui/ThemedText";


export function AppHeader() {
  const user = useAppSelector(selectCurrentUser);
  
  // Add proper null checks to prevent undefined errors
  if (!user) {
    return null; // Don't render the header if no user data
  }
  
  const displayName = user?.businessName || user?.fullName || user?.phone || user?.email || 'User';
  const userRole = user?.customerType || user?.role;

  return (
    <View className="flex-row items-center justify-between p-2 px-6  pt-5  bg-primary-200">
    {/* Logo and Brand */}
    <View className="flex-row items-center">
    <ProfileIcon
        onPress={()=>router.push('/(tabs)/profile')}
        name={displayName}
        profileImage={null}
        size={12}
      />
      <View className="ml-3">
        <ThemedText style={{fontFamily: 'PlaywriteUSModern-Regular'}} className="text-base font-bold text-white">
          Welcome, {displayName.split(' ')[0]}
        </ThemedText>
        {userRole && (
          <ThemedText className="text-xs text-white opacity-80 capitalize">
            {userRole === 'lister' ? '🏗️ Property Lister' : '🏠 Home Buyer'}
          </ThemedText>
        )}
      </View>
    </View>

    {/* Right side - Notifications and Profile */}
    <View className="flex-row items-center gap-4">
      <Bell 
        size={30} 
        color="#ffffff" 
        badgeCount={5}
        onPress={()=>router.push('/(others)/notifications')}
      />
      
   
    </View>
  </View>
  );
}
