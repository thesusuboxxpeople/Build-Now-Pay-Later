import {
    BounceIn,
    FadeIn
} from '@/components/Animation';
import BackArrow from '@/components/ui/back-arrow';
import { ThemedText } from '@/components/ui/ThemedText';
import { useToast } from '@/context/ToastContext';
import React, { useEffect, useRef, useState, forwardRef, useImperativeHandle } from 'react';
import { TextInput, TouchableOpacity, Vibration, View } from 'react-native';
import Button from './button';

export interface OTPVerificationRef {
  resetTimer: () => void;
}

interface OTPVerificationProps {
  // OTP Configuration
  length?: number;
  autoFocus?: boolean;
  secureTextEntry?: boolean;
  
  // Styling
  className?: string;
  inputClassName?: string;
  containerClassName?: string;
  
  // Labels and Messages
  title?: string;
  subtitle?: string;
  description?: string;
  showHeader?: boolean;
  phone?: string;
  email?: string;
  onBackPress?: () => void;
  
  // Button Configuration
  buttonText?: string;
  resendText?: string;
  loadingText?: string;
  
  // Validation
  onVerify: (otp: string) => void;
  onResend?: () => void;
  
  // State
  loading?: boolean;
  resending?: boolean;
  disabled?: boolean;
  
  // Custom OTP Logic
  customOTP?: string; // For demo/testing purposes
  showDemoHint?: boolean;
  
  // Error Handling
  error?: string;
  maxAttempts?: number;
  onErrorClear?: () => void;
  
  // Timer
  showTimer?: boolean;
  timerDuration?: number; // in seconds
  onTimerExpire?: () => void;
  onTimerReset?: () => void; // Callback when timer resets
}

const OTPVerification = forwardRef<OTPVerificationRef, OTPVerificationProps>(({
  length = 6,
  autoFocus = true,
  secureTextEntry = false,
  className = '',
  inputClassName = '',
  containerClassName = '',
  title = 'Verify OTP',
  subtitle = 'Enter the code',
  description = 'We sent a verification code to your registered number/email',
  showHeader = true,
  phone,
  email,
  onBackPress,
  buttonText = 'Verify OTP',
  resendText = 'Resend OTP',
  loadingText = 'Verifying...',
  onVerify,
  onResend,
  loading = false,
  resending = false,
  disabled = false,
  customOTP = '123456',
  showDemoHint = false,
  error,
  maxAttempts = 3,
  onErrorClear,
  showTimer = true,
  timerDuration = 300, // 5 minutes
  onTimerExpire,
  onTimerReset,
}, ref) => {
  const [otp, setOtp] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [timeLeft, setTimeLeft] = useState(timerDuration);
  const [canResend, setCanResend] = useState(false);
  const [hasClearedError, setHasClearedError] = useState(false);
  const inputRefs = useRef<TextInput[]>([]);
  const { showToast } = useToast();

  // Timer countdown
  useEffect(() => {
    if (!showTimer || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          onTimerExpire?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, showTimer, onTimerExpire]);

  // Format time display
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Handle OTP input
  const handleOTPChange = (text: string, index: number) => {
    // Only allow numbers
    const numericText = text.replace(/[^0-9]/g, '');
    
    if (numericText.length <= 1) {
      const newOtp = otp.split('');
      newOtp[index] = numericText;
      const updatedOtp = newOtp.join('');
      setOtp(updatedOtp);

      // Clear any existing error when user starts typing (even if they clear a field)
      if (error && !hasClearedError) {
        console.log('Clearing error on input change');
        setHasClearedError(true);
        onErrorClear?.();
      }

      // Auto-focus next input
      if (numericText && index < length - 1) {
        inputRefs.current[index + 1]?.focus();
      }

      // Auto-verify when all digits are entered
      const digitsOnly = updatedOtp.replace(/[^0-9]/g, '');
      if (digitsOnly.length === length) {
        handleVerify(digitsOnly);
      }
    }
  };

  // Handle backspace
  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace') {
      // Clear any existing error when user presses backspace
      if (error && !hasClearedError) {
        console.log('Clearing error on backspace');
        setHasClearedError(true);
        onErrorClear?.();
      }
      
      // If current field has content, clear it immediately
      if (otp[index]) {
        const newOtp = otp.split('');
        newOtp[index] = '';
        setOtp(newOtp.join(''));
        // Don't move to previous field, stay in current
        return;
      } else {
        // If current field is empty, move to previous field and clear it
        if (index > 0) {
          const newOtp = otp.split('');
          newOtp[index - 1] = ''; // Clear the previous field
          setOtp(newOtp.join(''));
          inputRefs.current[index - 1]?.focus();
        }
      }
    }
  };

  // Handle focus to clear selection
  const handleFocus = (index: number) => {
    // Clear any existing selection when focusing
    inputRefs.current[index]?.setSelection(0, 0);
    
    // Clear any existing error when user focuses on input
    if (error && !hasClearedError) {
      console.log('Clearing error on focus');
      setHasClearedError(true);
      onErrorClear?.();
    }
  };

  // Helper: strong vibration + backward clear
  const vibrateAndClearBackwards = () => {
    // strong vibration pattern
    Vibration.vibrate([0, 80, 40, 120], false);
    const chars = otp.split('');
    for (let i = chars.length - 1; i >= 0; i--) {
      setTimeout(() => {
        setOtp((prev) => {
          const arr = prev.split('');
          arr[i] = '';
          return arr.join('');
        });
      }, (chars.length - 1 - i) * 50);
    }
    setTimeout(() => inputRefs.current[0]?.focus(), chars.length * 55 + 20);
  };

  // If parent passes an error string (e.g., invalid OTP), trigger vibration + clear
  useEffect(() => {
    if (error) {
      setHasClearedError(false); // Reset the cleared error flag when new error occurs
      vibrateAndClearBackwards();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [error]);

  // Verify OTP
  const handleVerify = (otpToVerify?: string) => {
    const otpValue = otpToVerify || otp;
    
    if (otpValue.length !== length) {
      showToast(`Please enter a ${length}-digit OTP`, 'error');
      vibrateAndClearBackwards();
      return;
    }

    // Check max attempts
    if (attempts >= maxAttempts) {
      showToast('Maximum verification attempts exceeded. Please try again later.', 'error');
      vibrateAndClearBackwards();
      return;
    }

    // Demo mode check
    if (showDemoHint && otpValue !== customOTP) {
      setAttempts(prev => prev + 1);
      showToast(`Invalid OTP. Demo OTP is ${customOTP}`, 'error');
      vibrateAndClearBackwards();
      return;
    }

    onVerify(otpValue);
  };

  // Resend OTP
  const handleResend = () => {
    if (!canResend && !resending) {
      showToast(`Please wait ${formatTime(timeLeft)} before resending`, 'error');
      return;
    }

    // Don't reset timer here - let the parent component handle it
    // Only clear OTP and focus first input
    setOtp('');
    setAttempts(0);
    inputRefs.current[0]?.focus();
    
    // Call the parent's onResend function
    onResend?.();
  };

  // Clear OTP
  const clearOTP = () => {
    setOtp('');
    inputRefs.current[0]?.focus();
  };

  // Reset timer (exposed method)
  const resetTimer = () => {
    setTimeLeft(timerDuration);
    setCanResend(false);
    onTimerReset?.(); // Notify parent that timer was reset
  };

  // Expose resetTimer to parent component via ref
  useImperativeHandle(ref, () => ({
    resetTimer
  }));

  return (
    <View className={`w-full ${containerClassName}`}>
      {/* Header */}
      {showHeader && (
        <FadeIn duration={800} delay={200}>
          <View className="my-8">
            {/* Back Button */}
            {onBackPress && (
              <BackArrow 
                onPress={onBackPress}
                size={28}
                color="#6B7280"
              />
            )}

            {/* Title Section */}
            <View className="my-8">
              <ThemedText className="text-3xl font-bold text-gray-800 mb-4 text-left">
                Verification OTP Sent
              </ThemedText>
              <ThemedText className="text-gray-600 text-base mb-2 text-left">
                Please enter the OTP code sent to
              </ThemedText>
              <ThemedText className="text-lg font-semibold text-gray-800 text-left">
                {phone || email || '0000000000'}
              </ThemedText>
            </View>
          </View>
        </FadeIn>
      )}

      {/* OTP Input Fields */}
      <BounceIn duration={600} delay={400}>
        <View className={`flex-row justify-between gap-3 mb-6 ${className}`}>
          {Array.from({ length }, (_, index) => (
            <TextInput
              key={index}
              ref={(ref) => {
                if (ref) inputRefs.current[index] = ref;
              }}
              className={`
                w-12 h-14 text-center text-2xl font-bold
                border-2 rounded-xl
                ${error ? 'border-red-500' : 'border-gray-300'}
                ${otp[index] ? 'border-green-800  ' : 'bg-white'}
                ${disabled ? 'bg-gray-100' : ''}
                ${inputClassName}
              `}
              value={otp[index] || ''}
              onChangeText={(text) => handleOTPChange(text, index)}
              onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
              onFocus={() => handleFocus(index)}
              keyboardType="number-pad"
              maxLength={1}
              secureTextEntry={secureTextEntry}
              editable={!disabled}
              autoFocus={autoFocus && index === 0}
            />
          ))}
        </View>
      </BounceIn>

      {/* Error Message */}
      {error && (
        <FadeIn duration={300}>
          <ThemedText className="text-red-500 text-sm text-center mb-4">
            {error}
          </ThemedText>
        </FadeIn>
      )}

      {/* Timer and Resend */}
      <FadeIn duration={500} delay={600}>
        <View className="flex-row justify-center items-center mb-8">
          {showTimer && timeLeft > 0 && !resending ? (
            <ThemedText className="text-center">
              <ThemedText className="text-gray-600 text-base">Didn't receive OTP? </ThemedText>
              <ThemedText className="text-primary-100 text-base font-medium">Resend in {timeLeft}s</ThemedText>
            </ThemedText>
          ) : (
            <TouchableOpacity onPress={handleResend} disabled={!canResend && !resending}>
              <ThemedText className={`font-medium ${
                (canResend || resending) ? 'text-primary-100' : 'text-gray-400'
              }`}>
                {resending ? 'Resending...' : resendText}
              </ThemedText>
            </TouchableOpacity>
          )}
        </View>
      </FadeIn>

      {/* Demo Hint */}
      {showDemoHint && (
        <FadeIn duration={500} delay={700}>
          <View className="bg-gray-100 rounded-xl p-3 mb-6">
            <ThemedText className="text-gray-600 text-xs text-center">
              Demo: Use OTP <ThemedText className="font-bold">{customOTP}</ThemedText> to continue
            </ThemedText>
          </View>
        </FadeIn>
      )}

      {/* Spacer to push button down */}
      <View className="flex-1" />

      {/* Verify Button (hidden because auto-submit is enabled) */}
   
        <BounceIn duration={600} delay={800}>
          <Button
            title={buttonText}
            onPress={() => handleVerify()}
            loading={loading}
            loadingText={loadingText}
            disabled={disabled || otp.length !== length}
            variant="primary"
            size="lg"
            fullWidth
          />
        </BounceIn>
      

      {/* Clear Button */}
      {otp.length > 0 && (
        <FadeIn duration={300} delay={900}>
          <TouchableOpacity 
            onPress={clearOTP}
            className="self-center mt-4"
            disabled={disabled}
          >
            <ThemedText className="text-gray-500 text-sm">
              Clear
            </ThemedText>
          </TouchableOpacity>
        </FadeIn>
      )}

      {/* Attempts Counter */}
      {maxAttempts > 0 && attempts > 0 && (
        <FadeIn duration={300} delay={1000}>
          <ThemedText className="text-orange-600 text-sm text-center mt-4">
            Attempts: {attempts}/{maxAttempts}
          </ThemedText>
        </FadeIn>
      )}
    </View>
  );
});

OTPVerification.displayName = 'OTPVerification';

export default OTPVerification;

// Export convenience components for common use cases
export const PasswordResetOTP = (props: Omit<OTPVerificationProps, 'title' | 'subtitle' | 'description' | 'buttonText' | 'resendText' | 'showDemoHint' | 'customOTP'>) => (
  <OTPVerification
    title="Verify OTP"
    subtitle="Enter the code"
    description="We sent a 6-digit code to your registered number/email"
    buttonText="Verify OTP"
    resendText="Resend OTP"
    showDemoHint={true}
    customOTP="123456"
    {...props}
  />
);

export const LoginOTP = (props: Omit<OTPVerificationProps, 'title' | 'subtitle' | 'description' | 'buttonText' | 'resendText' | 'showTimer' | 'timerDuration'>) => (
  <OTPVerification
    title="Two-Factor Authentication"
    subtitle="Enter verification code"
    description="We sent a code to your registered device"
    buttonText="Verify & Login"
    resendText="Resend Code"
    showTimer={true}
    timerDuration={180}
    {...props}
  />
);

export const RegistrationOTP = (props: Omit<OTPVerificationProps, 'title' | 'subtitle' | 'description' | 'buttonText' | 'resendText' | 'showDemoHint' | 'customOTP'>) => (
  <OTPVerification
    title="Verify Phone Number"
    subtitle="Enter verification code"
    description="We sent a 6-digit code to your phone number"
    buttonText="Verify Phone"
    resendText="Resend Code"
    showDemoHint={true}
    customOTP="123456"
    {...props}
  />
);
