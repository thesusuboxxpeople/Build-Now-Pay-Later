import { useAppSelector } from '@/store/hooks';
import { selectCurrentUser, selectIsAuthenticated } from '@/store/slices/authSlice';
import { Redirect } from "expo-router";

export default function WelcomeScreen() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const currentUser = useAppSelector(selectCurrentUser);

  // If user is authenticated and profile is complete, go to tabs
  if (isAuthenticated && currentUser?.profileComplete) {
    return <Redirect href="/(tabs)" />;
  }
  
  // If user is authenticated but profile not complete, go to onboarding
  if (isAuthenticated && !currentUser?.profileComplete) {
    return <Redirect href="/(auth)/(authenticated)" />;
  }

  // If not authenticated, go to login (not register)
  return <Redirect href="/(auth)/login" />;
}