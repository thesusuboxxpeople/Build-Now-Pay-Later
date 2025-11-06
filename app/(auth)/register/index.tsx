import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import { useToast } from '@/context/ToastContext';
import { handleGhanaPhoneChange, unformatGhanaPhone } from '@/lib/phone';
import { getErrorMessage } from '@/lib/error-handler';
import { initiateRegistrationSchema, type InitiateRegistrationInput } from '@/lib/validation/auth';
import { Ionicons } from '@expo/vector-icons';
import { AppView } from '@/components/AppView';
import { ThemedText } from '@/components/ui/ThemedText';
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useInitiateRegistrationMutation } from '@/store/services/authApi';

export default function RegisterScreen() {
  const { showToast } = useToast();
  const [initiateRegistration, { isLoading }] = useInitiateRegistrationMutation();
  const [inputType, setInputType] = useState<'phone' | 'email'>('phone');

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    clearErrors,
  } = useForm<InitiateRegistrationInput>({
    resolver: zodResolver(initiateRegistrationSchema),
    defaultValues: {
      phone: '+233 ',
      email: '',
    },
  });

  const watchedPhone = watch('phone');
  const watchedEmail = watch('email');

  // Fonts are loaded globally in _layout.tsx

  const handleContinue = async (data: InitiateRegistrationInput) => {
    try {
      console.log('Form data:', data);
      console.log('Input type:', inputType);
      
      // Prepare the data for API call - only send the relevant field
      const requestData: any = {};
      
      if (inputType === 'phone') {
        if (data.phone && data.phone.trim() !== '+233 ' && data.phone.length > 7) {
          requestData.phone = unformatGhanaPhone(data.phone);
        }
      } else if (inputType === 'email') {
        if (data.email && data.email.trim()) {
          requestData.email = data.email;
        }
      }

      console.log('Request data:', requestData);

      // Call the API
      const result = await initiateRegistration(requestData).unwrap();
      
      console.log('Registration result:', result);
      
      // Show success message
      showToast(result.message, 'success');
      
      // Navigate to OTP verification screen with the OTP ID
      const navigationParams: any = {
        otpId: result.otpId,
        verificationMethod: result.verificationMethod,
      };
      
      if (inputType === 'phone' && requestData.phone) {
        navigationParams.phone = requestData.phone;
      } else if (inputType === 'email' && requestData.email) {
        navigationParams.email = requestData.email;
      }
      
      router.push({
        pathname: '/register/verify-otp',
        params: navigationParams
      });
    } catch (error: any) {
      console.error('Registration error:', error);
      
      const message = getErrorMessage(error);
      
      showToast(message, 'error');
    }
  };

  const handleEmailPress = () => {
    setInputType('email');
    clearErrors();
    setValue('phone', '+233 ');
  };

  const handlePhonePress = () => {
    setInputType('phone');
    clearErrors();
    setValue('email', '');
    setValue('phone', '+233 ');
  };

  // Fonts are loaded globally in _layout.tsx

  return (
    <AppView 
      useSafeArea 
      backgroundColor="#ffffff" 
      avoidKeyboard 
      scrollable
      keyboardAware
      withPadding={false} 
      className="flex-1" 
      centered={false}
    >
      {/* Full Screen Red Background with Hero Image */}
      <View className="flex-1 relative">
        {/* Status Bar Area */}
      
        {/* Skip Button Overlay */}
        {/* <TouchableOpacity
          onPress={() => router.push('/(tabs)')}
          className="absolute top-16 right-6 bg-gray-800 px-4 py-2 rounded-full z-10"
        >
          <ThemedText className="text-white text-sm">Skip</ThemedText>
        </TouchableOpacity> */}

        {/* Hero Image Background */}
        <Image
          source={require('@/assets/images/icons/h1.png')}
          className="absolute rounded-b-[50px] inset-0 w-full h-full"
          // style={{ opacity: 0.9 }}
          resizeMode="cover"
        />

      </View>

      {/* White Form Section */}
      <View className="bg-white px-6 py-8 min-h-[400px]">
        {/* Main Tagline */}
        <View className="mb-6">
          <ThemedText className="text-2xl font-bold text-black text-center" >
            Flexible Home Ownership Platform
          </ThemedText>
          <ThemedText className="text-xl text-primary-100 text-center mt-2" fontFamily="PlaywriteUSModern">
            Build Now Pay Later
          </ThemedText>
          <ThemedText className="text-base text-gray-600 text-center mt-2">
            Log in or sign up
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
                  onChangeText={(text) => onChange(handleGhanaPhoneChange(value || '+233 ', text))}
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
        </View>

        {/* Continue Button */}
        <View className="mt-6">
          <Button
            title="Continue"
            onPress={handleSubmit(handleContinue, (errors) => {
              console.log('Form validation errors:', errors);
              showToast('Please fix the form errors before submitting', 'error');
            })}
            loading={isLoading}
            variant="primary"
            size="lg"
            fullWidth
          />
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
          {/* <TouchableOpacity
            accessibilityLabel="Continue with Apple"
            onPress={() => showToast('Apple sign-in coming soon', 'info')}
            className="w-14 h-14 rounded-2xl border border-gray-200 items-center justify-center"
            activeOpacity={0.8}
          >
            <Ionicons name="logo-apple" size={28} color="#000000" />
          </TouchableOpacity> */}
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

        {/* Login Link */}
        <View className="mt-6 flex-row justify-center items-center">
          <ThemedText className="text-sm text-gray-600">Already have an account? </ThemedText>
          <Link href="/login" asChild>
            <TouchableOpacity>
              <ThemedText className="text-sm text-primary-100">Login</ThemedText>
            </TouchableOpacity>
          </Link>
        </View>

        {/* Legal */}
        <View className="mt-6 mb-8">
          <ThemedText className="text-xs text-gray-400 text-center">
            By continuing, you agree to our <ThemedText className="text-primary-100">Terms of Service</ThemedText> and <ThemedText className="text-primary-100">Privacy Policy</ThemedText>.
          </ThemedText>
        </View>
      </View>
    </AppView>
  );
}
