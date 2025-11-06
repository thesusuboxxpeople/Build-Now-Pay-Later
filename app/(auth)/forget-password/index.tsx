import { AppView } from '@/components/AppView';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import { ThemedText } from '@/components/ui/ThemedText';
import { useToast } from '@/context/ToastContext';
import { handleGhanaPhoneChange, unformatGhanaPhone } from '@/lib/phone';
import { getErrorMessage } from '@/lib/error-handler';
import { useAppDispatch } from '@/store/hooks';
import { useForgotPasswordMutation } from '@/store/services/authApi';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

// Zod schema for forgot password
const forgotPasswordSchema = z.object({
  phone: z.string().optional().refine((val) => !val || val.length >= 7, {
    message: 'Phone number is too short',
  }),
  email: z.string().optional().refine((val) => !val || z.string().email().safeParse(val).success, {
    message: 'Please enter a valid email address',
  }),
}).refine((data) => data.phone || data.email, {
  message: 'Either phone or email is required',
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export default function ForgetPasswordScreen() {
  const { showToast } = useToast();
  const dispatch = useAppDispatch();
  const [forgotPasswordMutation] = useForgotPasswordMutation();
  const [inputType, setInputType] = useState<'phone' | 'email'>('phone');
  const [isLoading, setIsLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    clearErrors,
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      phone: '+233 ',
      email: '',
    },
  });

  const watchedPhone = watch('phone');
  const watchedEmail = watch('email');

  const handleSendOTP = async (data: ForgotPasswordFormData) => {
    setIsLoading(true);
    
    try {
      const res = await forgotPasswordMutation({
        phone: inputType === 'phone' && data.phone ? unformatGhanaPhone(data.phone) : undefined,
        email: inputType === 'email' && data.email ? data.email : undefined,
      }).unwrap();

      showToast(res.message || 'Password reset code sent!', 'success');
      
      // Navigate directly to verify OTP page
      router.push({
        pathname: '/(auth)/forget-password/verify-otp',
        params: {
          phone: inputType === 'phone' ? watchedPhone || undefined : undefined,
          email: inputType === 'email' ? watchedEmail || undefined : undefined,
          otpId: res.otpId,
          verificationMethod: inputType,
        }
      });
      
    } catch (e: any) {
      const message = getErrorMessage(e);
      showToast(message, 'error');
    } finally {
      setIsLoading(false);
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
    <AppView useSafeArea backgroundColor="#ffffff" avoidKeyboard keyboardAware scrollable withPadding={false} className="flex-1" centered={false}>
      {/* Full Screen Hero Background */}
      <View className="flex-1 relative">
        {/* Back Button Overlay */}
        <TouchableOpacity
          onPress={() => router.back()}
          className="absolute top-16 right-6 bg-gray-800 px-4 py-2 rounded-full z-10"
        >
          <ThemedText className="text-white text-sm">← Back</ThemedText>
        </TouchableOpacity>

        {/* Hero Image Background */}
        <Image
          source={require('@/assets/images/icons/h3.jpg')}
          className="absolute rounded-b-[50px] inset-0 w-full h-[100%]"
          resizeMode="cover"
        />
      </View>

      {/* White Form Section */}
      <View className="bg-white px-6 py-8">
        {/* Header Section */}
        <View className="mb-6">

          {/* Main Title */}
          <View className="mb-6">
            <ThemedText className="text-2xl font-bold text-black text-center">
              Forgot Password?
            </ThemedText>
            <ThemedText className="text-xl text-primary-100 text-center mt-2" fontFamily="PlaywriteUSModern">
              Build Now Pay Later
            </ThemedText>
            <ThemedText className="text-base text-gray-600 text-center mt-2">
              No worries! We'll send you an OTP to reset your password
            </ThemedText>
          </View>
        </View>

        {/* Input Section */}
        <View className="gap-3 mb-6">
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
                      <ThemedText className="text-2xl mr-2">🇬🇭</ThemedText>
                      <ThemedText className="text-gray-700">▾</ThemedText>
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

        {/* Send OTP Button */}
        <View className="mb-6">
          <Button
            title="Send OTP"
            onPress={handleSubmit(handleSendOTP, (errors) => {
              console.log('Form validation errors:', errors);
              showToast('Please fix the form errors before submitting', 'error');
            })}
            loading={isLoading}
            loadingText="Sending..."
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

        {/* Back to Login Link */}
        <View className="flex-row justify-center mt-6">
          <ThemedText className="text-gray-600">
            Remember your password?{' '}
          </ThemedText>
          <TouchableOpacity onPress={() => router.back()}>
            <ThemedText className="text-primary-100 font-semibold">
              Sign In
            </ThemedText>
          </TouchableOpacity>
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
