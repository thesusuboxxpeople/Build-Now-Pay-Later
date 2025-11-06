import { AppView } from '@/components/AppView';
import OTPVerification, { OTPVerificationRef } from '@/components/ui/otp-verification';
import { ThemedText } from '@/components/ui/ThemedText';
import { useToast } from '@/context/ToastContext';
import { formatGhanaPhone } from '@/lib/phone';
import { getErrorMessage } from '@/lib/error-handler';
import { useAppDispatch } from '@/store/hooks';
import { useVerifyOTPMutation, useResendOTPMutation } from '@/store/services/authApi';
import { setTokens, setUser } from '@/store/slices/authSlice';
import { router, useLocalSearchParams } from 'expo-router';
import { useState, useRef } from 'react';
import { TouchableOpacity, View } from 'react-native';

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

  const handleVerifyOTP = async (otp: string) => {
    setIsLoading(true);
    setOtpError(undefined);
    
    try {
      console.log('Verifying OTP with data:', {
        otp_id: currentOtpId,
        otp_code: otp,
        ...(phone && { phone: phone as string }),
        ...(email && { email: email as string }),
      });
      
      const result = await verifyOTP({
        otp_id: currentOtpId,
        otp_code: otp,
        ...(phone && { phone: phone as string }),
        ...(email && { email: email as string }),
      }).unwrap();
      
      console.log('OTP verification success:', result);
      showToast(result.message, 'success');
      
      // Navigate to complete registration screen
      router.push({
        pathname: '/(auth)/(authenticated)',
        params: {
          ...(phone && { phone: phone as string }),
          ...(email && { email: email as string }),
          otpId: currentOtpId,
        }
      });
    } catch (error: any) {
      console.error('OTP verification error:', error);
      
      const message = getErrorMessage(error);
      
      setOtpError(message);
      showToast(message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setIsResending(true); // Show loading immediately
    
    try {
      console.log('Resending OTP with data:', {
        otp_id: currentOtpId,
        ...(phone && { phone: phone as string }),
        ...(email && { email: email as string }),
      });
      
      const result = await resendOTP({
        otp_id: currentOtpId,
        ...(phone && { phone: phone as string }),
        ...(email && { email: email as string }),
      }).unwrap();
      
      console.log('Resend OTP success:', result);
      
      // Update the current OTP ID with the new one from the response
      if (result.otpId) {
        setCurrentOtpId(result.otpId);
        console.log('Updated OTP ID to:', result.otpId);
      }
      
      showToast(result.message, 'success');
      
      // Reset the timer when resend is successful
      otpRef.current?.resetTimer();
      
    } catch (error: any) {
      console.error('Resend OTP error:', error);
      
      const message = getErrorMessage(error);
      
      // Show error toast for all resend errors
      showToast(message, 'error');
      
      // Timer will NOT start when there's an error
      // The OTPVerification component will keep the current timer state
      
    } finally {
      setIsResending(false); // Hide loading
    }
  };

  return (
    <AppView useSafeArea backgroundColor="#ffffff" avoidKeyboard scrollable
     withPadding={false} className="flex-1" centered={false}>
  

      {/* White Form Section */}
      <View className="bg-white px-6 py-8">
        {/* Header Section */}
        <View className="mb-6">
          {/* Back Button */}
          <TouchableOpacity
            onPress={() => router.back()}
            className="mb-6"
          >
            <ThemedText className="text-primary-100 text-lg">← Back</ThemedText>
          </TouchableOpacity>

          {/* Main Title */}
          <View className="mb-6">
            <ThemedText className="text-2xl font-bold text-black text-center">
              Verify Your Account
            </ThemedText>
            <ThemedText className="text-xl text-primary-100 text-center mt-2" fontFamily="PlaywriteUSModern">
              Build Now Pay Later
            </ThemedText>
            <ThemedText className="text-base text-gray-600 text-center mt-2">
              Enter the verification code sent to
            </ThemedText>
            <ThemedText className="text-lg font-semibold text-gray-800 text-center mt-1">
              {phone ? formatGhanaPhone((phone as string)) : (email as string) || ''}
            </ThemedText>
          </View>
        </View>

        {/* OTP Component */}
        <OTPVerification
          ref={otpRef}
          onVerify={handleVerifyOTP}
          onResend={handleResendOTP}
          onErrorClear={() => {
            console.log('Clearing OTP error from parent');
            setOtpError(undefined);
          }}
          loading={isLoading}
          showDemoHint={false}
          showTimer={true}
          timerDuration={120}
          showHeader={false}
          phone={phone ? formatGhanaPhone((phone as string)) : undefined}
          email={email ? (email as string) : undefined}
          error={otpError}
          buttonText="Verify OTP"
          resendText={isResending ? "Resending..." : "Resend OTP"}
        />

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
