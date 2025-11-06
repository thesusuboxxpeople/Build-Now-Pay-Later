import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import OTPVerification, {
    LoginOTP,
    PasswordResetOTP,
    RegistrationOTP
} from './otp-verification';

export default function OTPExamples() {
  const [loading, setLoading] = useState(false);

  const handleVerify = (otp: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      console.log('OTP Verified:', otp);
    }, 2000);
  };

  const handleResend = () => {
    console.log('Resend OTP requested');
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 p-6">
        <Text className="text-2xl font-bold text-gray-800 mb-6">
          OTP Component Examples
        </Text>

        {/* Basic OTP */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Basic OTP Verification
          </Text>
          <View className="bg-white rounded-xl p-4">
            <OTPVerification
              onVerify={handleVerify}
              onResend={handleResend}
              loading={loading}
            />
          </View>
        </View>

        {/* Password Reset OTP */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Password Reset OTP
          </Text>
          <View className="bg-white rounded-xl p-4">
            <PasswordResetOTP
              onVerify={handleVerify}
              onResend={handleResend}
              loading={loading}
            />
          </View>
        </View>

        {/* Login OTP */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Login OTP (2FA)
          </Text>
          <View className="bg-white rounded-xl p-4">
            <LoginOTP
              onVerify={handleVerify}
              onResend={handleResend}
              loading={loading}
            />
          </View>
        </View>

        {/* Registration OTP */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Registration OTP
          </Text>
          <View className="bg-white rounded-xl p-4">
            <RegistrationOTP
              onVerify={handleVerify}
              onResend={handleResend}
              loading={loading}
            />
          </View>
        </View>

        {/* Custom OTP */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Custom OTP (4 digits, no timer)
          </Text>
          <View className="bg-white rounded-xl p-4">
            <OTPVerification
              length={4}
              title="Enter PIN"
              subtitle="4-digit verification"
              description="Enter the 4-digit PIN sent to your device"
              buttonText="Verify PIN"
              resendText="Resend PIN"
              onVerify={handleVerify}
              onResend={handleResend}
              loading={loading}
              showTimer={false}
              showDemoHint={true}
              customOTP="1234"
            />
          </View>
        </View>

        {/* Secure OTP */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Secure OTP (with max attempts)
          </Text>
          <View className="bg-white rounded-xl p-4">
            <OTPVerification
              title="Secure Verification"
              subtitle="Enter security code"
              description="This is a secure verification with limited attempts"
              buttonText="Verify Security Code"
              resendText="Request New Code"
              onVerify={handleVerify}
              onResend={handleResend}
              loading={loading}
              maxAttempts={3}
              showTimer={true}
              timerDuration={180}
              secureTextEntry={true}
            />
          </View>
        </View>

        {/* Error State */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Error State
          </Text>
          <View className="bg-white rounded-xl p-4">
            <OTPVerification
              title="Verify OTP"
              subtitle="Enter the code"
              description="We sent a 6-digit code to your registered number/email"
              buttonText="Verify OTP"
              onVerify={handleVerify}
              onResend={handleResend}
              loading={loading}
              error="Invalid OTP. Please try again."
              showDemoHint={true}
              customOTP="123456"
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}




