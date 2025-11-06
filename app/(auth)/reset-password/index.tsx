import { AppView } from '@/components/AppView';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import { ThemedText } from '@/components/ui/ThemedText';
import { useToast } from '@/context/ToastContext';
import { formatGhanaPhone } from '@/lib/phone';
import { resetPasswordSchema } from '@/lib/validation/auth';
import { getErrorMessage } from '@/lib/error-handler';
import { useAppDispatch } from '@/store/hooks';
import { useResetPasswordMutation } from '@/store/services/authApi';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

// Zod schema for reset password
const resetPasswordFormSchema = z.object({
  password: z.string().min(8, 'Password must be at least 8 characters'),
  password_confirmation: z.string(),
}).refine((data) => data.password === data.password_confirmation, {
  message: 'Passwords do not match',
  path: ['password_confirmation'],
});

type ResetPasswordFormData = z.infer<typeof resetPasswordFormSchema>;

export default function ResetPasswordScreen() {
  const { showToast } = useToast();
  const dispatch = useAppDispatch();
  const [resetPasswordMutation] = useResetPasswordMutation();
  const { phone, email, otpId, otpCode } = useLocalSearchParams();
  const [isLoading, setIsLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordFormSchema),
    defaultValues: {
      password: '',
      password_confirmation: '',
    },
  });

  const watchedPassword = watch('password');

  const getPasswordStrength = (pwd: string): 'Weak' | 'Medium' | 'Strong' => {
    let score = 0;
    if (pwd.length >= 8) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;
    if (score <= 1) return 'Weak';
    if (score === 2 || score === 3) return 'Medium';
    return 'Strong';
  };

  const handleResetPassword = async (data: ResetPasswordFormData) => {
    setIsLoading(true);
    console.log('data', data);
    console.log('phone', phone);
    console.log('email', email);
    console.log('otpId', otpId);
    console.log('otpCode', otpCode);
    
    try {
      const res = await resetPasswordMutation({
        phone: phone as string,
        email: email as string,
        otp_id: otpId as string,
        otp_code: otpCode as string,
        password: data.password,
        password_confirmation: data.password_confirmation,
      }).unwrap();

      showToast(res.message || 'Password reset successful!', 'success');
      
      // Navigate to login
      router.push('/(auth)/login');
      
    } catch (e: any) {
      const message = getErrorMessage(e);
      console.log('error', e);
      showToast(message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppView useSafeArea backgroundColor="#ffffff" avoidKeyboard keyboardAware scrollable withPadding={false} className="flex-1" centered={false}>
      {/* Header */}
      <View className="px-6 pt-8 pb-4">
        <TouchableOpacity onPress={() => router.back()} className="mb-4">
          <Ionicons name="arrow-back" size={24} color="#6B7280" />
        </TouchableOpacity>
        
        <ThemedText className="text-2xl font-bold text-gray-800 mb-2">
          Reset Password
        </ThemedText>
        <ThemedText className="text-base text-gray-600">
          Create a new password for your account.
        </ThemedText>
      </View>

      {/* Form Section */}
      <View className="px-6 py-4">

        {/* Input Section */}
        <View className="gap-3">
          {/* New Password */}
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, value } }) => (
              <Input
                label="New Password"
                value={value}
                onChangeText={onChange}
                placeholder="Enter new password"
                secureTextEntry
                error={errors.password?.message}
              />
            )}
          />

          {/* Password Strength Indicator */}
          <View className="bg-gray-50 rounded-xl p-4">
            <View className="flex-row items-center justify-between mb-2">
              <ThemedText className="text-gray-600 font-medium">Password Strength</ThemedText>
              <ThemedText className={`font-semibold ${
                getPasswordStrength(watchedPassword) === 'Strong'
                  ? 'text-green-600'
                  : getPasswordStrength(watchedPassword) === 'Medium'
                  ? 'text-orange-500'
                  : 'text-red-500'
              }`}>
                {getPasswordStrength(watchedPassword)}
              </ThemedText>
            </View>
            <View className="flex-row gap-1">
              {[1, 2, 3, 4].map((level) => (
                <View
                  key={level}
                  className={`flex-1 h-2 rounded-full ${
                    level <= (getPasswordStrength(watchedPassword) === 'Strong' ? 4 : 
                             getPasswordStrength(watchedPassword) === 'Medium' ? 3 : 
                             watchedPassword.length > 0 ? 2 : 1)
                      ? getPasswordStrength(watchedPassword) === 'Strong' ? 'bg-green-500' :
                        getPasswordStrength(watchedPassword) === 'Medium' ? 'bg-orange-500' : 'bg-red-500'
                      : 'bg-gray-200'
                  }`}
                />
              ))}
            </View>
          </View>

          {/* Confirm Password Input */}
          <Controller
            control={control}
            name="password_confirmation"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Confirm Password"
                value={value}
                onChangeText={onChange}
                placeholder="Confirm new password"
                secureTextEntry
                error={errors.password_confirmation?.message}
              />
            )}
          />

          {/* Password Requirements */}
          <View className="bg-blue-50 rounded-xl p-4">
            <ThemedText className="text-blue-800 font-semibold mb-2">Password Requirements:</ThemedText>
            <ThemedText className="text-blue-700 text-sm">• At least 8 characters long</ThemedText>
            <ThemedText className="text-blue-700 text-sm">• Mix of uppercase and lowercase letters</ThemedText>
            <ThemedText className="text-blue-700 text-sm">• Include numbers and special characters</ThemedText>
          </View>
        </View>

        {/* Reset Password Button */}
        <View className="mt-6">
          <Button
            title="Reset Password"
            onPress={handleSubmit(handleResetPassword, (errors) => {
              console.log('Form validation errors:', errors);
              showToast('Please fix the form errors before submitting', 'error');
            })}
            loading={isLoading}
            loadingText="Resetting..."
            variant="primary"
            size="lg"
            fullWidth
          />
        </View>

        {/* Back to Login Link */}
        <View className="mt-6 flex-row justify-center items-center">
          <ThemedText className="text-sm text-gray-600">Remember your password? </ThemedText>
          <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
            <ThemedText className="text-sm text-primary-100 font-medium">Sign In</ThemedText>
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