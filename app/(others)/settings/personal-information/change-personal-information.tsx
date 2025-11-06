import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import { DatePicker } from '@/components/ui/DatePicker'
import { ThemedText } from '@/components/ui/ThemedText'
import Button from '@/components/ui/button'
import Input from '@/components/ui/input'
import { useToast } from '@/context/ToastContext'
import { getErrorMessage } from '@/lib/error-handler'
import { handleGhanaPhoneChange } from '@/lib/phone'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectCurrentUser, updateUserProfile } from '@/store/slices/authSlice'
import { useUpdatePersonalInfoMutation } from '@/store/services/profileApi'
import { useRouter } from 'expo-router'
import { useEffect, useState } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { ChevronLeftIcon, EnvelopeIcon, UserIcon, CheckCircleIcon, ExclamationCircleIcon } from 'react-native-heroicons/outline'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

// Form data type
type PersonalInfoFormData = {
  full_name: string;
  date_of_birth: string;
  gender: 'Male' | 'Female';
};

// Validation schema
const personalInfoSchema = z.object({
  full_name: z.string().min(3, 'Full name must be at least 3 characters'),
  date_of_birth: z.string().min(1, 'Date of birth is required'),
  gender: z.enum(['Male', 'Female'], { errorMap: () => ({ message: 'Please select your gender' }) }),
})

export default function ChangePersonalInformationScreen() {
  const router = useRouter()
  const { showToast } = useToast()
  const dispatch = useAppDispatch()
  const currentUser = useAppSelector(selectCurrentUser)
  const [updatePersonalInfo, { isLoading }] = useUpdatePersonalInfoMutation()

  // React Hook Form setup
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<PersonalInfoFormData>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      full_name: '',
      date_of_birth: '',
      gender: 'Male',
    },
  })

  // Mock verification status - in real app, this would come from user data
  const [emailVerified, setEmailVerified] = useState(true)
  const [phoneVerified, setPhoneVerified] = useState(false)

  // Load current user data
  useEffect(() => {
    if (currentUser) {
      setValue('full_name', currentUser.fullName || '')
      setValue('gender', (currentUser.gender as 'Male' | 'Female') || 'Male')
      
      // Convert dateOfBirth from ISO string to YYYY-MM-DD format
      if (currentUser.dateOfBirth) {
        setValue('date_of_birth', currentUser.dateOfBirth.split('T')[0])
      }
    }
  }, [currentUser, setValue])

  const onSubmit = async (data: PersonalInfoFormData) => {
    try {
      
      // Call the API to update personal information (only editable fields)
      const result = await updatePersonalInfo({
        full_name: data.full_name,
        date_of_birth: data.date_of_birth,
        gender: data.gender,
      }).unwrap()

      console.log('API response:', result)

      // Update user profile in Redux with the response from API
      dispatch(updateUserProfile({
        fullName: result.user.fullName,
        dateOfBirth: result.user.dateOfBirth,
        gender: result.user.gender,
      }))
      
      showToast(result.message || 'Personal information updated successfully!', 'success')
      router.back()
 
    } catch (error: any) {
      console.error('Update personal info error:', error)
      
      const message = getErrorMessage(error)
      showToast(message, 'error')
    }
  }

  return (
    <AppView useSafeArea scrollable avoidKeyboard withPadding={true} className="flex-1">
      <Header
        title="Personal Details"
        titleClassName='text-xl  text-gray-800 '
        leftComponent={
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeftIcon size={24} color="#000" />
          </TouchableOpacity>
        }
        className="bg-white border-b border-gray-100"
      />

      <View className=" py-6">
        {/* Personal Details Section */}
        <View className="mb-6">
        
          
           <View className="bg-white rounded-2xl p-4 border border-gray-100 gap-4">
             {/* Full Name */}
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
                   leftIcon={<UserIcon size={20} color="#6B7280" />}
                 />
               )}
             />

            {/* Email Address - Read Only */}
            <View>
              <ThemedText className="text-sm font-medium text-gray-700 mb-2">Email Address</ThemedText>
              <View className="flex-row items-center justify-between bg-gray-50 rounded-lg px-4 py-3 border border-gray-200">
                <View className="flex-row items-center flex-1">
                  <EnvelopeIcon size={20} color="#6B7280" />
                  <ThemedText className="text-gray-700 ml-3 flex-1">{currentUser?.email || 'Not provided'}</ThemedText>
                </View>
                <View className="flex-row items-center">
                  {emailVerified ? (
                    <>
                      <CheckCircleIcon size={16} color="#10B981" />
                      <ThemedText className="text-green-600 text-sm ml-1">Verified</ThemedText>
                    </>
                  ) : (
                    <>
                      <ExclamationCircleIcon size={16} color="#EF4444" />
                      <ThemedText className="text-red-600 text-sm ml-1">Verify Now</ThemedText>
                    </>
                  )}
                </View>
              </View>
            </View>

            {/* Phone Number - Read Only */}
            <View>
              <ThemedText className="text-sm font-medium text-gray-700 mb-2">Phone Number</ThemedText>
              <View className="flex-row items-center justify-between bg-gray-50 rounded-lg px-4 py-3 border border-gray-200">
                <View className="flex-row items-center flex-1">
                  <ThemedText className="text-2xl mr-2">🇬🇭</ThemedText>
                  <ThemedText className="text-gray-700 flex-1">{currentUser?.phone || 'Not provided'}</ThemedText>
                </View>
                <View className="flex-row items-center">
                  {phoneVerified ? (
                    <>
                      <CheckCircleIcon size={16} color="#10B981" />
                      <ThemedText className="text-green-600 text-sm ml-1">Verified</ThemedText>
                    </>
                  ) : (
                    <>
                      <ExclamationCircleIcon size={16} color="#EF4444" />
                      <ThemedText className="text-red-600 text-sm ml-1">Verify Now</ThemedText>
                    </>
                  )}
                </View>
              </View>
            </View>

            {/* Date of Birth */}
            <Controller
              control={control}
              name="date_of_birth"
              render={({ field: { onChange, value } }) => (
                <DatePicker
                  label="Date of Birth"
                  value={value ? new Date(value) : new Date()}
                  onChange={(date) => onChange(date?.toISOString().split('T')[0])}
                  placeholder="Select your date of birth"
                  error={errors.date_of_birth?.message}
                />
              )}
            />

            {/* Gender Selection */}
            <View>
              <ThemedText className="text-sm font-medium text-gray-700 mb-2">Gender</ThemedText>
              <Controller
                control={control}
                name="gender"
                render={({ field: { onChange, value } }) => (
                  <View className="flex-row gap-3">
                    <TouchableOpacity
                      onPress={() => onChange('Male')}
                      className={`flex-1 py-4 rounded-xl border-2 ${
                        value === 'Male' ? 'border-primary-100 bg-primary-50' : 'border-gray-200 bg-white'
                      }`}
                      activeOpacity={0.8}
                    >
                      <ThemedText className={`text-center font-medium ${
                        value === 'Male' ? 'text-primary-100' : 'text-gray-700'
                      }`}>
                        Male
                      </ThemedText>
                    </TouchableOpacity>
                    
                    <TouchableOpacity
                      onPress={() => onChange('Female')}
                      className={`flex-1 py-4 rounded-xl border-2 ${
                        value === 'Female' ? 'border-primary-100 bg-primary-50' : 'border-gray-200 bg-white'
                      }`}
                      activeOpacity={0.8}
                    >
                      <ThemedText className={`text-center font-medium ${
                        value === 'Female' ? 'text-primary-100' : 'text-gray-700'
                      }`}>
                        Female
                      </ThemedText>
                    </TouchableOpacity>
                  </View>
                )}
              />
              {errors.gender && (
                <ThemedText className="text-red-500 text-sm mt-1">{errors.gender.message}</ThemedText>
              )}
            </View>
          </View>
        </View>

        {/* Save Button */}
        <View className="mb-8">
          <Button
            title="Save Changes"
            onPress={handleSubmit(onSubmit, (errors) => {
              console.log('Form validation errors:', errors);
              showToast('Please fix the form errors before submitting', 'error');
            })}
            loading={isLoading}
            loadingText="Saving..."
            variant="primary"
            size="lg"
            fullWidth
          />
        </View>
      </View>
    </AppView>
  )
}
