import { AppView } from '@/components/AppView';
import OTPVerification, { OTPVerificationRef } from '@/components/ui/otp-verification';
import { ThemedText } from '@/components/ui/ThemedText';
import { useToast } from '@/context/ToastContext';
import { formatGhanaPhone } from '@/lib/phone';
import { getErrorMessage } from '@/lib/error-handler';
import { useAppDispatch } from '@/store/hooks';
import { useVerifyOTPMutation, useResendOTPMutation } from '@/store/services/authApi';
import { router, useLocalSearchParams } from 'expo-router';
import { useState, useRef } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

// Zod schema for OTP verification
const verifyOTPSchema = z.object({
  otp: z.string().min(6, 'OTP must be 6 digits').max(6, 'OTP must be 6 digits'),
});

type VerifyOTPInput = z.infer<typeof verifyOTPSchema>;

export default function VerifyOTPScreen() {
  const { showToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const { phone, email, otpId: initialOtpId, verificationMethod } = useLocalSearchParams();
  const [currentOtpId, setCurrentOtpId] = useState<string>(initialOtpId as string);
  const [otpError, setOtpError] = useState<string | undefined>(undefined);
  const [verifyOTP] = useVerifyOTPMutation();
  const [resendOTP] = useResendOTPMutation();
  const dispatch = useAppDispatch();
  const otpRef = useRef<OTPVerificationRef>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    clearErrors,
  } = useForm<VerifyOTPInput>({
    resolver: zodResolver(verifyOTPSchema),
    defaultValues: {
      otp: '',
    },
  });

  const handleVerifyOTP = async (data: VerifyOTPInput) => {
    setIsLoading(true);
    setOtpError(undefined);
    
    try {
      const result = await verifyOTP({
        otp_id: currentOtpId,
        otp_code: data.otp,
        ...(phone && { phone: phone as string }),
        ...(email && { email: email as string }),
      }).unwrap();
      
      showToast(result.message, 'success');
      
      // Navigate to reset password screen with OTP code
      router.push({
        pathname: '/(auth)/reset-password',
        params: {
          ...(phone && { phone: phone as string }),
          ...(email && { email: email as string }),
          otpId: currentOtpId,
          otpCode: data.otp,
        }
      });
    } catch (error: any) {
      const message = getErrorMessage(error);
      
      setOtpError(message);
      showToast(message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setIsResending(true);
    
    try {
      const result = await resendOTP({
        otp_id: currentOtpId,
        ...(phone && { phone: phone as string }),
        ...(email && { email: email as string }),
      }).unwrap();
      
      // Update the current OTP ID with the new one from the response
      if (result.otpId) {
        setCurrentOtpId(result.otpId);
      }
      
      showToast(result.message, 'success');
      
      // Reset the timer when resend is successful
      otpRef.current?.resetTimer();
      
    } catch (error: any) {
      const message = getErrorMessage(error);
      
      // Show error toast for all resend errors
      showToast(message, 'error');
      console.error('Resend OTP error:', error);
      
    } finally {
      setIsResending(false);
    }
  };

  return (
    <AppView useSafeArea backgroundColor="#ffffff" avoidKeyboard scrollable withPadding className="flex-1" centered={false}>
      
      <View className="flex-1">
        <OTPVerification
          ref={otpRef}
          onVerify={(otp: string) => {
            // Validate the OTP using Zod schema
            try {
              const validatedData = verifyOTPSchema.parse({ otp });
              handleVerifyOTP(validatedData);
            } catch (error: any) {
              if (error.errors && error.errors[0]) {
                showToast(error.errors[0].message, 'error');
              } else {
                showToast('Please enter a valid 6-digit OTP', 'error');
              }
            }
          }}
          onResend={handleResendOTP}
          loading={isLoading}
          resending={isResending}
          showDemoHint={false}
          showTimer={true}
          timerDuration={120}
          showHeader={true}
          phone={phone ? formatGhanaPhone(phone as string) : undefined}
          email={email as string}
          onBackPress={() => router.back()}
          error={otpError}
          onErrorClear={() => setOtpError(undefined)}
          buttonText="Verify OTP"
          resendText="Resend OTP"
        />
      </View>
    </AppView>
  );
}