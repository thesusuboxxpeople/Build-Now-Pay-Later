import { AppView } from '@/components/AppView';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import { DatePicker } from '@/components/ui/DatePicker';
import { ThemedText } from '@/components/ui/ThemedText';
import { useToast } from '@/context/ToastContext';
import { formatGhanaPhone } from '@/lib/phone';
import { getErrorMessage } from '@/lib/error-handler';
import { completeRegistrationSchema, type CompleteRegistrationInput } from '@/lib/validation/auth';
import { useCompleteRegistrationMutation } from '@/store/services/authApi';
import { useAppDispatch } from '@/store/hooks';
import { setTokens, setUser } from '@/store/slices/authSlice';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

export default function CompleteRegistrationScreen() {
  const { showToast } = useToast();
  const { phone, email, otpId } = useLocalSearchParams();
  const [completeRegistration, { isLoading }] = useCompleteRegistrationMutation();
  const dispatch = useAppDispatch();
  const [customerType, setCustomerType] = useState<'buyer' | 'lister'>('buyer');

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<CompleteRegistrationInput>({
    resolver: zodResolver(completeRegistrationSchema),
    defaultValues: {
      phone: phone as string || '',
      email: email as string || '',
      full_name: '',
      password: '',
      password_confirmation: '',
      gender: 'Male',
      date_of_birth: '',
      customer_type: 'buyer',
      business_name: '',
      otp_id: otpId as string || '',
    },
  });

  const watchedCustomerType = watch('customer_type');

  const handleCompleteRegistration = async (data: CompleteRegistrationInput) => {
    try {
      const result = await completeRegistration(data).unwrap();

      // Store user data and tokens
      dispatch(setTokens({ 
        accessToken: result.accessToken, 
        refreshToken: result.refreshToken 
      }));
      dispatch(setUser(result.user as any));

      showToast(result.message, 'success');
      
      // Navigate to the main app after a short delay to ensure state is updated
      setTimeout(() => {
        router.push('/(tabs)');
      }, 100);
    } catch (error: any) {
      console.error('Complete registration error:', error);
      
      const message = getErrorMessage(error);
      
      showToast(message, 'error');
    }
  };

  return (
    <AppView useSafeArea backgroundColor="#ffffff" avoidKeyboard keyboardAware scrollable
     withPadding={false} className="flex-1" centered={false}>
      
      {/* Header Background */}
      <View className="h-48 relative">
        <Image
          source={require('@/assets/images/icons/h2.jpg')}
          className="absolute inset-0 w-full h-full"
          resizeMode="cover"
        />
        
        {/* Back Button */}
        <TouchableOpacity
          onPress={() => router.back()}
          className="absolute top-16 left-6 bg-white/20 px-4 py-2 rounded-full"
        >
          <ThemedText className="text-white text-lg">← Back</ThemedText>
        </TouchableOpacity>
      </View>

      {/* Form Section */}
      <ScrollView className="flex-1 bg-white px-6 py-8">
        <View className="mb-6">
          <ThemedText className="text-2xl font-bold text-black text-center">
            Complete Your Profile
          </ThemedText>
          <ThemedText className="text-xl text-primary-100 text-center mt-2" fontFamily="PlaywriteUSModern">
            Build Now Pay Later
          </ThemedText>
          <ThemedText className="text-base text-gray-600 text-center mt-2">
            {phone ? `Phone: ${formatGhanaPhone(phone as string)}` : `Email: ${email}`}
          </ThemedText>
        </View>

        <View className="gap-4">
          {/* Full Name */}
          <View>
            <ThemedText className="text-base text-gray-700 mb-2">Full Name</ThemedText>
            <Controller
              control={control}
              name="full_name"
              render={({ field: { onChange, value } }) => (
                <Input
                  value={value}
                  onChangeText={onChange}
                  placeholder="Enter your full name"
                  error={errors.full_name?.message}
                />
              )}
            />
          </View>

          {/* Gender */}
          <View>
            <ThemedText className="text-base text-gray-700 mb-2">Gender</ThemedText>
            <View className="flex-row gap-4">
              <Controller
                control={control}
                name="gender"
                render={({ field: { onChange, value } }) => (
                  <>
                    <TouchableOpacity
                      onPress={() => onChange('Male')}
                      className={`flex-1 py-3 px-4 rounded-lg border ${
                        value === 'Male' ? 'border-primary-100 bg-primary-50' : 'border-gray-200'
                      }`}
                    >
                      <Text className={`text-center ${value === 'Male' ? 'text-primary-100 font-semibold' : 'text-gray-600'}`}>
                        Male
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => onChange('Female')}
                      className={`flex-1 py-3 px-4 rounded-lg border ${
                        value === 'Female' ? 'border-primary-100 bg-primary-50' : 'border-gray-200'
                      }`}
                    >
                      <Text className={`text-center ${value === 'Female' ? 'text-primary-100 font-semibold' : 'text-gray-600'}`}>
                        Female
                      </Text>
                    </TouchableOpacity>
                  </>
                )}
              />
            </View>
            {errors.gender && (
              <Text className="text-red-500 text-sm mt-1">{errors.gender.message}</Text>
            )}
          </View>

          {/* Date of Birth */}
          <View>
            <ThemedText className="text-base text-gray-700 mb-2">Date of Birth</ThemedText>
            <Controller
              control={control}
              name="date_of_birth"
              render={({ field: { onChange, value } }) => (
                <DatePicker
                  value={value ? new Date(value) : new Date()}
                  onChange={(date) => onChange(date?.toISOString().split('T')[0])}
                  placeholder="Select your date of birth"
                  error={errors.date_of_birth?.message}
                />
              )}
            />
          </View>

          {/* Customer Type */}
          <View>
            <ThemedText className="text-base text-gray-700 mb-2">Account Type</ThemedText>
            <Controller
              control={control}
              name="customer_type"
              render={({ field: { onChange, value } }) => (
                <View className="flex-row gap-4">
                  <TouchableOpacity
                    onPress={() => {
                      onChange('buyer');
                      setCustomerType('buyer');
                    }}
                    className={`flex-1 py-3 px-4 rounded-lg border ${
                      value === 'buyer' ? 'border-primary-100 bg-primary-50' : 'border-gray-200'
                    }`}
                  >
                    <Text className={`text-center ${value === 'buyer' ? 'text-primary-100 font-semibold' : 'text-gray-600'}`}>
                      Buyer
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      onChange('lister');
                      setCustomerType('lister');
                    }}
                    className={`flex-1 py-3 px-4 rounded-lg border ${
                      value === 'lister' ? 'border-primary-100 bg-primary-50' : 'border-gray-200'
                    }`}
                  >
                    <Text className={`text-center ${value === 'lister' ? 'text-primary-100 font-semibold' : 'text-gray-600'}`}>
                      Lister
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            />
            {errors.customer_type && (
              <Text className="text-red-500 text-sm mt-1">{errors.customer_type.message}</Text>
            )}
          </View>

          {/* Business Name - Only for Lister */}
          {customerType === 'lister' && (
            <View>
              <ThemedText className="text-base text-gray-700 mb-2">Business Name</ThemedText>
              <Controller
                control={control}
                name="business_name"
                render={({ field: { onChange, value } }) => (
                  <Input
                    value={value}
                    onChangeText={onChange}
                    placeholder="Enter your business name"
                    error={errors.business_name?.message}
                  />
                )}
              />
            </View>
          )}

          {/* Password */}
          <View>
            <ThemedText className="text-base text-gray-700 mb-2">Password</ThemedText>
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, value } }) => (
                <Input
                  value={value}
                  onChangeText={onChange}
                  placeholder="Enter your password"
                  secureTextEntry
                  error={errors.password?.message}
                />
              )}
            />
          </View>

          {/* Confirm Password */}
          <View>
            <ThemedText className="text-base text-gray-700 mb-2">Confirm Password</ThemedText>
            <Controller
              control={control}
              name="password_confirmation"
              render={({ field: { onChange, value } }) => (
                <Input
                  value={value}
                  onChangeText={onChange}
                  placeholder="Confirm your password"
                  secureTextEntry
                  error={errors.password_confirmation?.message}
                />
              )}
            />
          </View>
        </View>

        {/* Submit Button */}
        <View className="mt-8">
          <Button
            title="Complete Registration"
            onPress={handleSubmit(
              handleCompleteRegistration,
              (errors) => {
                showToast('Please fix the form errors before submitting', 'error');
              }
            )}
            loading={isLoading}
            variant="primary"
            size="lg"
            fullWidth
          />
        </View>


        {/* Legal */}
        <View className="mt-6">
          <ThemedText className="text-xs text-gray-400 text-center">
            By continuing, you agree to our <ThemedText className="text-primary-100">Terms of Service</ThemedText> and <ThemedText className="text-primary-100">Privacy Policy</ThemedText>.
          </ThemedText>
        </View>
      </ScrollView>
    </AppView>
  );
}

