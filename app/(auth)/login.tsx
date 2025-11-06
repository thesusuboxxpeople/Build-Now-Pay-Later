import { AppView } from '@/components/AppView';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import { ThemedText } from '@/components/ui/ThemedText';
import { useToast } from '@/context/ToastContext';
import { handleGhanaPhoneChange, unformatGhanaPhone } from '@/lib/phone';
import { loginWithPhoneSchema, loginWithEmailSchema } from '@/lib/validation/auth';
import { getErrorMessage } from '@/lib/error-handler';
import { useAppDispatch } from '@/store/hooks';
import { useLoginMutation } from '@/store/services/authApi';
import { setTokens, setUser } from '@/store/slices/authSlice';
import { Ionicons } from '@expo/vector-icons';
import * as LocalAuthentication from 'expo-local-authentication';
import { Link, router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

type LoginFormData = {
  phone: string;
  email: string;
  password: string;
};

export default function LoginScreen() {
  const { showToast } = useToast();
  const dispatch = useAppDispatch();
  const [loginMutation] = useLoginMutation();
  const [inputType, setInputType] = useState<'phone' | 'email'>('phone');
  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    clearErrors,
  } = useForm<LoginFormData>({
    defaultValues: {
      phone: '+233 ',
      email: '',
      password: '',
    },
  });

  const watchedPhone = watch('phone');
  const watchedEmail = watch('email');
  const watchedPassword = watch('password');

  useEffect(() => {
    checkBiometricAvailability();
  }, []);

  const checkBiometricAvailability = async () => {
    try {
      const compatible = await LocalAuthentication.hasHardwareAsync();
      const enrolled = await LocalAuthentication.isEnrolledAsync();
      setBiometricAvailable(compatible && enrolled);
    } catch (error) {
      console.log('Error checking biometric availability:', error);
      setBiometricAvailable(false);
    }
  };

  const handleBiometricLogin = async () => {
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Authenticate to sign in',
        fallbackLabel: 'Use password instead',
        cancelLabel: 'Cancel',
      });

      if (result.success) {
        setIsLoading(true);
        showToast('Biometric authentication successful!', 'success');
        
        // Simulate login process
        setTimeout(() => {
          setIsLoading(false);
          router.push('/(tabs)');
        }, 1500);
      } else if (result.error === 'user_cancel') {
        showToast('Biometric authentication cancelled', 'info');
      } else {
        showToast('Biometric authentication failed', 'error');
      }
    } catch (error) {
      console.log('Biometric authentication error:', error);
      showToast('Biometric authentication not available', 'error');
    }
  };

  const handleLogin = async (data: LoginFormData) => {
    try {
      // Validate input based on type
      if (inputType === 'phone') {
        loginWithPhoneSchema.parse({ phone: unformatGhanaPhone(data.phone), password: data.password });
      } else {
        loginWithEmailSchema.parse({ email: data.email, password: data.password });
      }

      setIsLoading(true);
      

      
      const res = await loginMutation({
        phone: inputType === 'phone' ? unformatGhanaPhone(data.phone) : undefined,
        email: inputType === 'email' ? data.email : undefined,
        password: data.password,
      }).unwrap();

      console.log('Login success:', res);

      dispatch(setTokens({ accessToken: res.accessToken, refreshToken: res.refreshToken }));
      dispatch(setUser(res.user as any));
      setIsLoading(false);
      
      showToast(res.message || 'Login successful!', 'success');
      
      // Navigate to main app
      router.push('/(tabs)');
      
    } catch (e: any) {
      console.error('Login error:', e);
      setIsLoading(false);
      
      const message = getErrorMessage(e);
      showToast(message, 'error');
    }
  };

  const handleEmailPress = () => {
    setInputType('email');
    clearErrors();
  };

  const handlePhonePress = () => {
    setInputType('phone');
    clearErrors();
  };

  return (
    <AppView useSafeArea  backgroundColor="#ffffff" avoidKeyboard keyboardAware scrollable
     withPadding={false} className="flex-1" centered={false}>
      {/* Full Screen Hero Background */}
      <View className="flex-1 relative">
        {/* Skip Button Overlay */}
        {/* <TouchableOpacity
          onPress={() => router.push('/(tabs)')}
          className="absolute top-16 right-6 bg-gray-800 px-4 py-2 rounded-full z-10"
        >
          <ThemedText className="text-white text-sm">Skip</ThemedText>
        </TouchableOpacity> */}

        {/* Hero Image Background */}
        <Image
          source={require('@/assets/images/icons/h2.jpg')}
          className="absolute rounded-b-[50px] inset-0 w-full h-[100%]"
          resizeMode="cover"
        />
      </View>

      {/* White Form Section */}
      <View className="bg-white px-6 py-8">
        {/* Main Tagline */}
        <View className="mb-6">
          <ThemedText className="text-2xl font-bold text-black text-center">
            Welcome Back
          </ThemedText>
          <ThemedText className="text-xl text-primary-100 text-center mt-2" fontFamily="PlaywriteUSModern">
            Build Now Pay Later
          </ThemedText>
          <ThemedText className="text-base text-gray-600 text-center mt-2">
            Sign in to your account
          </ThemedText>
        </View>

        {/* Input Section */}
        <View className="gap-3">
          <ThemedText className="text-base text-gray-700">
            {inputType === 'phone' ? 'Phone Number' : 'Email Address'}
          </ThemedText>
          
          {inputType === 'phone' ? (
            <Controller
              control={control}
              name="phone"
              render={({ field: { onChange, value } }) => (
                <Input
                  value={value}
                  onChangeText={(text) => onChange(handleGhanaPhoneChange(value, text))}
                  placeholder="+233 (000) 000-0000"
                  keyboardType="phone-pad"
                  error={errors.phone?.message}
                  leftIcon={
                    <TouchableOpacity onPress={handlePhonePress} className="flex-row items-center">
                      <Text className="text-2xl mr-2">🇬🇭</Text>
                      <Text className="text-gray-700">▾</Text>
                    </TouchableOpacity>
                  }
                  leftDivider
                />
              )}
            />
          ) : (
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, value } }) => (
                <Input
                  value={value}
                  onChangeText={onChange}
                  placeholder="Enter your email address"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  error={errors.email?.message}
                  leftIcon={
                    <TouchableOpacity onPress={handleEmailPress}>
                      <Ionicons name="mail-outline" size={20} color="#6B7280" />
                    </TouchableOpacity>
                  }
                  leftDivider
                />
              )}
            />
          )}

          {/* Password Input */}
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Password"
                value={value}
                onChangeText={onChange}
                placeholder="Enter your password"
                secureTextEntry
                error={errors.password?.message}
              />
            )}
          />

          {/* Forgot Password */}
          <Link href="/forget-password" asChild>
            <TouchableOpacity className="self-end">
              <ThemedText className="text-primary-100 font-medium">
                Forgot Password?
              </ThemedText>
            </TouchableOpacity>
          </Link>
        </View>

        {/* Sign In Button */}
        <View className="mt-6">
          <View className="flex-row items-center gap-3">
            <View className="flex-1">
              <Button
                title="Sign In"
                onPress={handleSubmit(handleLogin, (errors) => {
                  console.log('Form validation errors:', errors);
                  showToast('Please fix the form errors before submitting', 'error');
                })}
                loading={isLoading}
                loadingText="Signing In..."
                variant="primary"
                size="lg"
                fullWidth
              />
            </View>
            
            {/* Biometric Authentication Button */}
            {biometricAvailable && (
              <TouchableOpacity
                onPress={handleBiometricLogin}
                disabled={isLoading}
                className="w-14 h-14 rounded-2xl bg-primary-100 items-center justify-center"
                activeOpacity={0.8}
              >
                <Ionicons 
                  name="finger-print" 
                  size={28} 
                  color="#FFFFFF" 
                />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* OR Divider */}
        <View className="flex-row items-center my-6">
          <View className="flex-1 h-px bg-gray-200" />
          <ThemedText className="mx-3 text-gray-500">or</ThemedText>
          <View className="flex-1 h-px bg-gray-200" />
        </View>

        {/* Social Auth Icons */}
        <View className="flex-row justify-center items-center gap-6">
          <TouchableOpacity
            accessibilityLabel="Continue with Google"
            onPress={() => showToast('Google sign-in coming soon', 'info')}
            className="w-14 h-14 rounded-2xl border border-gray-200 items-center justify-center"
            activeOpacity={0.8}
          >
            <Image
              source={{ uri: 'https://developers.google.com/identity/images/g-logo.png' }}
              style={{ width: 24, height: 24 }}
              resizeMode="contain"
            />
          </TouchableOpacity>
       
          <TouchableOpacity
            accessibilityLabel={inputType === 'email' ? "Switch to Phone" : "Switch to Email"}
            onPress={inputType === 'email' ? handlePhonePress : handleEmailPress}
            className="w-14 h-14 rounded-2xl border border-gray-200 items-center justify-center"
            activeOpacity={0.8}
          >
            <Ionicons 
              name={inputType === 'email' ? "call-outline" : "mail-outline"} 
              size={26} 
              color="#6B7280" 
            />
          </TouchableOpacity>
        </View>

        {/* Sign Up Link */}
        <View className="mt-6 flex-row justify-center items-center">
          <ThemedText className="text-sm text-gray-600">Don't have an account? </ThemedText>
          <Link href="/register" asChild>
            <TouchableOpacity>
              <ThemedText className="text-sm text-primary-100">Sign Up</ThemedText>
            </TouchableOpacity>
          </Link>
        </View>

        {/* Legal */}
        <View className="mt-6">
          <ThemedText className="text-xs text-gray-400 text-center">
            By continuing, you agree to our <ThemedText className="text-primary-100">Terms of Service</ThemedText> and <ThemedText className="text-primary-100">Privacy Policy</ThemedText>.
          </ThemedText>
        </View>
      </View>
    </AppView>
  );
}