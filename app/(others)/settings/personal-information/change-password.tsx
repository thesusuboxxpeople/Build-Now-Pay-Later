import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import { ThemedText } from '@/components/ui/ThemedText'
import Button from '@/components/ui/button'
import Input from '@/components/ui/input'
import { useToast } from '@/context/ToastContext'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { ChevronLeftIcon } from 'react-native-heroicons/outline'
import { z } from 'zod'

// Validation schema
const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
      .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
      .regex(/[0-9]/, 'Password must contain at least one number')
      .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

const getPasswordStrength = (password: string) => {
  let strength = 0
  const checks = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[a-z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ]
  
  strength = checks.filter(Boolean).length
  
  if (strength <= 2) return { level: 'Weak', color: 'bg-red-500', percentage: 40 }
  if (strength <= 3) return { level: 'Fair', color: 'bg-yellow-500', percentage: 60 }
  if (strength <= 4) return { level: 'Good', color: 'bg-blue-500', percentage: 80 }
  return { level: 'Strong', color: 'bg-green-500', percentage: 100 }
}

export default function ChangePasswordScreen() {
  const router = useRouter()
  const { showToast } = useToast()

  // Form state
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  // Visibility states
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // Error states
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)

  const validateAndSubmit = async () => {
    try {
      setErrors({})
      
      const formData = {
        currentPassword,
        newPassword,
        confirmPassword,
      }

      changePasswordSchema.parse(formData)

      setIsLoading(true)
      // Simulate API call
      setTimeout(() => {
        setIsLoading(false)
        showToast('Password updated successfully!', 'success')
        router.back()
      }, 2000)
    } catch (error: any) {
      if (error?.issues && Array.isArray(error.issues)) {
        const newErrors: Record<string, string> = {}
        error.issues.forEach((issue: any) => {
          const field = issue.path[0]
          newErrors[field] = issue.message
        })
        setErrors(newErrors)
      }
      showToast('Please fill in all required fields correctly', 'error')
    }
  }

  const passwordStrength = getPasswordStrength(newPassword)

  return (
    <AppView useSafeArea scrollable avoidKeyboard withPadding={true} className="flex-1">
      <Header
        title="Password"
        leftComponent={
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeftIcon size={24} color="#000" />
          </TouchableOpacity>
        }
        className="bg-white border-b border-gray-100"
      />

      <View className=" py-6">
        {/* Password Section */}
        <View className="mb-6">
          <ThemedText className="text-lg font-semibold text-gray-800 mb-4">Password Settings</ThemedText>
          
          <View className="bg-white rounded-2xl p-4 border border-gray-100 gap-4">
            <Input
              label="Current Password"
              value={currentPassword}
              onChangeText={setCurrentPassword}
              placeholder="Enter your current password"
              secureTextEntry={!showCurrentPassword}
              error={errors.currentPassword}
            
            />

            <Input
              label="New Password"
              value={newPassword}
              onChangeText={setNewPassword}
              placeholder="Enter your new password"
              secureTextEntry={!showNewPassword}
              error={errors.newPassword}
          
            />

            {/* Password Strength Indicator */}
            {newPassword.length > 0 && (
              <View className="mb-2">
                <View className="flex-row justify-between mb-1">
                  <ThemedText className="text-sm text-gray-600">Password Strength</ThemedText>
                  <ThemedText className={`text-sm font-medium ${
                    passwordStrength.level === 'Weak' ? 'text-red-500' :
                    passwordStrength.level === 'Fair' ? 'text-yellow-500' :
                    passwordStrength.level === 'Good' ? 'text-blue-500' : 'text-green-500'
                  }`}>
                    {passwordStrength.level}
                  </ThemedText>
                </View>
                <View className="w-full bg-gray-200 rounded-full h-2">
                  <View 
                    className={`${passwordStrength.color} h-2 rounded-full`}
                    style={{ width: `${passwordStrength.percentage}%` }}
                  />
                </View>
              </View>
            )}

            <Input
              label="Confirm New Password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Confirm your new password"
              secureTextEntry={!showConfirmPassword}
              error={errors.confirmPassword}
           
            />
          </View>
        </View>

        {/* Password Requirements */}
        <View className="bg-blue-50 rounded-2xl p-4 mb-6 border border-blue-100">
          <ThemedText className="text-blue-800 font-semibold mb-2">🔒 Password Requirements</ThemedText>
          <View className="space-y-1">
            <ThemedText className="text-blue-700 text-sm">• At least 8 characters long</ThemedText>
            <ThemedText className="text-blue-700 text-sm">• One uppercase letter (A-Z)</ThemedText>
            <ThemedText className="text-blue-700 text-sm">• One lowercase letter (a-z)</ThemedText>
            <ThemedText className="text-blue-700 text-sm">• One number (0-9)</ThemedText>
            <ThemedText className="text-blue-700 text-sm">• One special character (!@#$%^&*)</ThemedText>
          </View>
        </View>

        {/* Save Button */}
        <View className="mb-8">
          <Button
            title="Change Password"
            onPress={validateAndSubmit}
            loading={isLoading}
            loadingText="Updating..."
            variant="primary"
            size="lg"
            fullWidth
          />
        </View>
      </View>
    </AppView>
  )
}
