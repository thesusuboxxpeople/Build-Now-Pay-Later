import { AppView } from '@/components/AppView';
import { DatePicker } from '@/components/ui/DatePicker';
import { ThemedText } from '@/components/ui/ThemedText';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import { useToast } from '@/context/ToastContext';
import { getErrorMessage } from '@/lib/error-handler';
import {
  customerTypeSelectionSchema,
  passwordSetupSchema,
  personalInfoSchema
} from '@/lib/validation/onboarding';
import { useAppDispatch } from '@/store/hooks';
import { setTokens, setUser } from '@/store/slices/authSlice';
import { useCompleteRegistrationMutation } from '@/store/services/authApi';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useRef, useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import Swiper from 'react-native-swiper';
import { Controller, useForm } from 'react-hook-form';

export default function AuthenticatedIndexScreen() {
  const { showToast } = useToast();
  const swiperRef = useRef<Swiper | null>(null);
  const dispatch = useAppDispatch();
  const { phone, email, otpId } = useLocalSearchParams();
  const [completeRegistration, { isLoading }] = useCompleteRegistrationMutation();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  type FormValues = {
    full_name: string;
    date_of_birth: string; // YYYY-MM-DD
    gender: string;
    customer_type: 'buyer' | 'lister';
    business_name: string;
    password: string;
    password_confirmation: string;
  };

  const {
    control,
    handleSubmit: rhfHandleSubmit,
    setError,
    clearErrors,
    watch,
    getValues,
    formState: { errors },
    setValue,
  } = useForm<FormValues>({
    defaultValues: {
      full_name: '',
      date_of_birth: '',
      gender: '',
      customer_type: 'buyer',
      business_name: '',
      password: '',
      password_confirmation: '',
    },
  });

  const genderValue = watch('gender');
  const customerType = watch('customer_type');
  const passwordValue = watch('password');
  const dobValue = watch('date_of_birth');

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

  const validateStep1 = (): boolean => {
    clearErrors(['full_name', 'date_of_birth', 'gender']);
    const vals = getValues();
    try {
      personalInfoSchema.parse({
        fullName: vals.full_name,
        dateOfBirth: vals.date_of_birth ? new Date(vals.date_of_birth) : undefined,
        gender: vals.gender,
      });
      return true;
    } catch (e: any) {
      if (e?.issues && Array.isArray(e.issues)) {
        e.issues.forEach((issue: any) => {
          const field = issue.path[0];
          const message = issue.message;
          if (field === 'fullName') setError('full_name', { message });
          else if (field === 'dateOfBirth') setError('date_of_birth', { message });
          else if (field === 'gender') setError('gender', { message });
        });
      }
      showToast('Please fill in all required fields correctly', 'error');
      return false;
    }
  };

  const validateStep3 = (): boolean => {
    clearErrors(['password', 'password_confirmation']);
    const vals = getValues();
    try {
      passwordSetupSchema.parse({
        password: vals.password,
        confirmPassword: vals.password_confirmation,
      });
      return true;
    } catch (e: any) {
      if (e?.issues && Array.isArray(e.issues)) {
        e.issues.forEach((issue: any) => {
          const field = issue.path[0];
          const message = issue.message;
          if (field === 'password') setError('password', { message });
          else if (field === 'confirmPassword') setError('password_confirmation', { message });
        });
      }
      showToast('Please check your password requirements', 'error');
      return false;
    }
  };

  const validateStep2 = (): boolean => {
    const vals = getValues();
    try {
      customerTypeSelectionSchema.parse({
        customerType: vals.customer_type,
      });
      if (vals.customer_type === 'lister') {
        if (!vals.business_name.trim() || vals.business_name.trim().length < 2) {
          setError('business_name', { message: 'Business name must be at least 2 characters' });
          showToast('Please enter a valid business name', 'error');
          return false;
        }
      }
      return true;
    } catch (e: any) {
      showToast('Please select a customer type', 'error');
      return false;
    }
  };

  const goNext = () => {
    if (activeIndex === 0 && !validateStep1()) return;
    if (activeIndex === 1 && !validateStep2()) return;
    if (activeIndex === 2 && !validateStep3()) return;
    swiperRef.current?.scrollBy(1, true);
  };

  const goPrev = () => {
    if (activeIndex === 0) return;
    swiperRef.current?.scrollBy(-1, true);
  };

  const onSubmit = async (form: FormValues) => {
    if (!validateStep3()) return;
    
    setIsSubmitting(true);
    
    try {
      const payload = {
        phone: (phone as string) || '',
        email: (email as string) || '',
        full_name: form.full_name,
        password: form.password,
        password_confirmation: form.password_confirmation,
        gender: form.gender,
        date_of_birth: form.date_of_birth,
        customer_type: form.customer_type,
        business_name: form.customer_type === 'lister' ? form.business_name : '',
        otp_id: (otpId as string) || '',
      } as const;

      const result = await completeRegistration(payload as any).unwrap();

      dispatch(setTokens({ accessToken: result.accessToken, refreshToken: result.refreshToken }));
      dispatch(setUser(result.user as any));

      showToast(result.message || 'Registration completed successfully', 'success');
      router.push('/(tabs)');
    } catch (error: any) {
      const message = getErrorMessage(error);
      showToast(message, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const TabButton: React.FC<{ label: string; selected: boolean; onPress: () => void }> = ({ label, selected, onPress }) => (
    <TouchableOpacity onPress={onPress} className={`flex-1 py-4 rounded-xl border-2 ${selected ? 'bg-primary-100 border-primary-100' : 'bg-gray-100 border-gray-200'}`} activeOpacity={0.8}>
      <ThemedText className={`text-center font-semibold text-base ${selected ? 'text-white' : 'text-gray-800'}`}>{label}</ThemedText>
    </TouchableOpacity>
  );

  return (
    <AppView useSafeArea backgroundColor="#f9fafb" avoidKeyboard keyboardAware withPadding={true} className="flex-1" centered={false}>
      {/* Scrollable Content */}
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className=" pt-16 pb-6 bg-white rounded-b-[40px]">
          <View className="items-center">
            <ThemedText className="text-2xl font-bold text-black text-center" fontFamily="PlaywriteUSModern">
              Build Now Pay Later
            </ThemedText>
            <ThemedText className="text-xl font-semibold text-gray-800 mt-2">Complete your profile</ThemedText>
            <ThemedText className="text-gray-600 mt-2 text-center">We need a few details to get your account ready</ThemedText>
          </View>
        </View>

        {/* Progress Indicator */}
        <View className="flex-row justify-center items-center py-4 bg-white">
          {[0, 1, 2].map((index) => (
            <View key={index} className="flex-row items-center">
              <View className={`w-8 h-8 rounded-full items-center justify-center ${
                index <= activeIndex ? 'bg-primary-100' : 'bg-gray-200'
              }`}>
                <ThemedText className={`text-sm font-semibold ${
                  index <= activeIndex ? 'text-white' : 'text-gray-500'
                }`}>
                  {index + 1}
                </ThemedText>
              </View>
              {index < 2 && (
                <View className={`w-12 h-1 mx-2 ${
                  index < activeIndex ? 'bg-primary-100' : 'bg-gray-200'
                }`} />
              )}
            </View>
          ))}
        </View>

        {/* Swiper Content */}
        <View style={{  }}>
          <Swiper
            ref={(ref) => { swiperRef.current = ref }}
            loop={false}
            showsPagination={false}
            showsButtons={false}
            onIndexChanged={(i) => setActiveIndex(i)}
          >
            {/* Step 1: Basic Info */}
            <View className="flex-1">
              <View className=" py-8">
                <View 
                  className="bg-white rounded-3xl p-8"
                  style={{
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: 0.05,
                    shadowRadius: 2,
                    elevation: 1
                  }}
                >
                  <View className="items-center mb-8">
                    <ThemedText className="text-2xl font-bold text-gray-800 mb-2">Personal Information</ThemedText>
                    <ThemedText className="text-gray-600 text-center">Tell us about yourself</ThemedText>
                  </View>
                  
                  <View className="gap-5">
                    <Controller
                      control={control}
                      name="full_name"
                      render={({ field: { onChange, value } }) => (
                        <Input
                          label="Full Name"
                          value={value}
                          onChangeText={onChange}
                          placeholder="Enter your full name"
                          autoCapitalize="words"
                          error={errors.full_name?.message}
                        />
                      )}
                    />

                    <Controller
                      control={control}
                      name="date_of_birth"
                      render={({ field: { onChange, value } }) => (
                        <DatePicker
                          label="Date of Birth"
                          labelClassName="text-gray-700 "
                          value={value ? new Date(value) : new Date()}
                          onChange={(d) => onChange(d ? d.toISOString().split('T')[0] : '')}
                          placeholder="Select your date of birth"
                          error={errors.date_of_birth?.message}
                        />
                      )}
                    />

                    {/* Gender Selection */}
                    <View>
                      <ThemedText className="text-sm font-medium text-gray-700 mb-2">Gender</ThemedText>
                      <View className="flex-row gap-4">
                        <TouchableOpacity
                          onPress={() => setValue('gender', 'Male')}
                          className={`flex-1 py-4 rounded-xl border-2 ${
                            genderValue === 'Male' ? 'border-primary-100 bg-primary-50' : 'border-gray-200 bg-white'
                          }`}
                          activeOpacity={0.8}
                        >
                          <ThemedText className={`text-center font-medium ${
                            genderValue === 'Male' ? 'text-primary-100' : 'text-gray-700'
                          }`}>
                            Male
                          </ThemedText>
                        </TouchableOpacity>
                        
                        <TouchableOpacity
                          onPress={() => setValue('gender', 'Female')}
                          className={`flex-1 py-4 rounded-xl border-2 ${
                            genderValue === 'Female' ? 'border-primary-100 bg-primary-50' : 'border-gray-200 bg-white'
                          }`}
                          activeOpacity={0.8}
                        >
                          <ThemedText className={`text-center font-medium ${
                            genderValue === 'Female' ? 'text-primary-100' : 'text-gray-700'
                          }`}>
                            Female
                          </ThemedText>
                        </TouchableOpacity>
                      </View>
                      {errors.gender?.message && (
                        <ThemedText className="text-red-500 text-sm mt-1">{errors.gender?.message}</ThemedText>
                      )}
                    </View>
                  </View>
                </View>
              </View>
            </View>

            {/* Step 2: Customer Type */}
            <View className="flex-1">
              <View className=" py-8">
                <View 
                  className="bg-white rounded-3xl p-8"
                  style={{
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: 0.05,
                    shadowRadius: 2,
                    elevation: 1
                  }}
                >
                  <View className="items-center mb-8">
                    <ThemedText className="text-2xl font-bold text-gray-800 mb-2">Choose Your Role</ThemedText>
                    <ThemedText className="text-gray-600 text-center">How will you use our platform?</ThemedText>
                  </View>

                  <View className="flex-row gap-4 mb-6">
                    <TabButton 
                      label="🏠 Home Buyer" 
                      selected={customerType === 'buyer'} 
                      onPress={() => setValue('customer_type', 'buyer')} 
                    />
                    <TabButton 
                      label="🏗️ Property Lister" 
                      selected={customerType === 'lister'} 
                      onPress={() => setValue('customer_type', 'lister')} 
                    />
                  </View>

                  {/* Business Name Field - Only for Listers */}
                  {customerType === 'lister' && (
                    <View className="mb-6">
                      <Controller
                        control={control}
                        name="business_name"
                        render={({ field: { onChange, value } }) => (
                          <Input
                            label="Business Name"
                            value={value}
                            onChangeText={onChange}
                            placeholder="Enter your business/company name"
                            placeholderClassName='text-sm'
                            autoCapitalize="words"
                            error={errors.business_name?.message}
                          />
                        )}
                      />
                      <ThemedText className="text-gray-500 text-xs mt-3">
                        This will be displayed on your property listings
                      </ThemedText>
                    </View>
                  )}

                  {customerType === 'buyer' ? (
                    <View className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                      <View className="flex-row items-center mb-3">
                        <ThemedText className="text-blue-800 font-bold text-lg">🏠 Home Buyer</ThemedText>
                      </View>
                      <ThemedText className="text-blue-700 leading-6">
                        Perfect for individuals who want to own a home with flexible payments. Browse properties, pay a 30% deposit to move in, then complete payments with daily, weekly, or monthly contributions via mobile money or bank deductions.
                      </ThemedText>
                      <View className="mt-4">
                        <ThemedText className="text-blue-600 font-semibold mb-1">Benefits:</ThemedText>
                        <ThemedText className="text-blue-700 text-sm">• Flexible payment schedules</ThemedText>
                        <ThemedText className="text-blue-700 text-sm">• Move in after 30% deposit</ThemedText>
                        <ThemedText className="text-blue-700 text-sm">• Track payment progress</ThemedText>
                      </View>
                    </View>
                  ) : (
                    <View className="bg-green-50 rounded-2xl p-6 border border-green-100">
                      <View className="flex-row items-center mb-3">
                        <ThemedText className="text-green-800 font-bold text-lg">🏗️ Property Lister</ThemedText>
                      </View>
                      <ThemedText className="text-green-700 leading-6">
                        Ideal for real estate developers and agents. List your properties, manage potential buyers, track cash inflows, and access comprehensive analytics from your developer dashboard.
                      </ThemedText>
                      <View className="mt-4">
                        <ThemedText className="text-green-600 font-semibold mb-1">Benefits:</ThemedText>
                        <ThemedText className="text-green-700 text-sm">• List and manage properties</ThemedText>
                        <ThemedText className="text-green-700 text-sm">• Track buyer engagement</ThemedText>
                        <ThemedText className="text-green-700 text-sm">• Access detailed analytics</ThemedText>
                      </View>
                    </View>
                  )}
                </View>
              </View>
            </View>

            {/* Step 3: Password Setup */}
            <View className="flex-1">
              <View className=" py-8">
                <View 
                  className="bg-white rounded-3xl p-8"
                  style={{
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: 0.05,
                    shadowRadius: 2,
                    elevation: 1
                  }}
                >
                  <View className="items-center mb-8">
                    <ThemedText className="text-2xl font-bold text-gray-800 mb-2">Secure Your Account</ThemedText>
                    <ThemedText className="text-gray-600 text-center">Create a strong password</ThemedText>
                  </View>

                  <View className="gap-5">
                    <Controller
                      control={control}
                      name="password"
                      render={({ field: { onChange, value } }) => (
                        <Input
                          label="Password"
                          value={value}
                          onChangeText={onChange}
                          placeholder="Enter a strong password"
                          secureTextEntry
                          error={errors.password?.message}
                        />
                      )}
                    />

                    <View className="bg-gray-50 rounded-xl p-4">
                      <View className="flex-row items-center justify-between mb-2">
                        <ThemedText className="text-gray-600 font-medium">Password Strength</ThemedText>
                        <ThemedText className={`font-semibold ${
                          getPasswordStrength(passwordValue) === 'Strong'
                            ? 'text-green-600'
                            : getPasswordStrength(passwordValue) === 'Medium'
                            ? 'text-orange-500'
                            : 'text-red-500'
                        }`}>
                          {getPasswordStrength(passwordValue)}
                        </ThemedText>
                      </View>
                      <View className="flex-row gap-1">
                        {[1, 2, 3, 4].map((level) => (
                          <View
                            key={level}
                            className={`flex-1 h-2 rounded-full ${
                              level <= (getPasswordStrength(passwordValue) === 'Strong' ? 4 : 
                                       getPasswordStrength(passwordValue) === 'Medium' ? 3 : 
                                       (passwordValue?.length || 0) > 0 ? 2 : 1)
                                ? getPasswordStrength(passwordValue) === 'Strong' ? 'bg-green-500' :
                                  getPasswordStrength(passwordValue) === 'Medium' ? 'bg-orange-500' : 'bg-red-500'
                                : 'bg-gray-200'
                            }`}
                          />
                        ))}
                      </View>
                    </View>

                    <Controller
                      control={control}
                      name="password_confirmation"
                      render={({ field: { onChange, value } }) => (
                        <Input
                          label="Confirm Password"
                          value={value}
                          onChangeText={onChange}
                          placeholder="Re-enter your password"
                          secureTextEntry
                          error={errors.password_confirmation?.message}
                        />
                      )}
                    />

                    <View className="bg-blue-50 rounded-xl p-4">
                      <ThemedText className="text-blue-800 font-semibold mb-2">Password Requirements:</ThemedText>
                      <ThemedText className="text-blue-700 text-sm">• At least 8 characters long</ThemedText>
                      <ThemedText className="text-blue-700 text-sm">• Mix of uppercase and lowercase letters</ThemedText>
                      <ThemedText className="text-blue-700 text-sm">• Include numbers and special characters</ThemedText>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </Swiper>
        </View>
      </ScrollView>

      {/* Fixed Controls at Bottom */}
      <View className="bg-white px-6 py-6 border-t border-gray-100">
        <View className="flex-row items-center justify-between">
          <TouchableOpacity 
            onPress={goPrev} 
            disabled={activeIndex === 0 || isSubmitting}
            className={`px-6 py-3 rounded-xl ${activeIndex === 0 ? 'bg-gray-100' : 'bg-gray-100'}`}
            style={activeIndex === 0 || isSubmitting ? { opacity: 0.3 } : {}}
          >
            <ThemedText className={`font-semibold ${activeIndex === 0 || isSubmitting ? 'text-gray-400' : 'text-gray-700'}`}>
              Back
            </ThemedText>
          </TouchableOpacity>

          {activeIndex < 2 ? (
            <Button title="Continue" onPress={goNext} variant="primary" size="lg" />
          ) : (
            <Button 
              title={isSubmitting || isLoading ? "Setting up..." : "Complete Setup"} 
              onPress={rhfHandleSubmit(onSubmit)} 
              loading={isSubmitting || isLoading} 
              variant="primary" 
              size="lg" 
            />
          )}
        </View>
      </View>
    </AppView>
  );
}
