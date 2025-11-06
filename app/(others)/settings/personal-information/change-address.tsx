import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import { ThemedText } from '@/components/ui/ThemedText'
import Button from '@/components/ui/button'
import Input from '@/components/ui/input'
import { useToast } from '@/context/ToastContext'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectCurrentUser, updateUserProfile } from '@/store/slices/authSlice'
import { useUpdateAddressMutation } from '@/store/services/profileApi'
import { getErrorMessage } from '@/lib/error-handler'
import { useRouter } from 'expo-router'
import { useEffect } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { BuildingOfficeIcon, ChevronLeftIcon, MapPinIcon } from 'react-native-heroicons/outline'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

// Form data type
type AddressFormData = {
  street_address: string;
  city: string;
  region: string;
  postal_code: string;
};

// Validation schema
const addressSchema = z.object({
  street_address: z.string().min(10, 'Street address must be at least 10 characters'),
  city: z.string().min(2, 'City is required'),
  region: z.string().min(2, 'Region is required'),
  postal_code: z.string().min(3, 'Postal code must be at least 3 characters'),
})

export default function ChangeAddressScreen() {
  const router = useRouter()
  const { showToast } = useToast()
  const dispatch = useAppDispatch()
  const currentUser = useAppSelector(selectCurrentUser)

  // RTK Query mutation
  const [updateAddress, { isLoading }] = useUpdateAddressMutation()

  // React Hook Form setup
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      street_address: '',
      city: '',
      region: '',
      postal_code: '',
    },
  })

  // Load current user address data
  useEffect(() => {
    if (currentUser) {
      setValue('street_address', currentUser.streetAddress || '')
      setValue('city', currentUser.city || '')
      setValue('region', currentUser.region || '')
      setValue('postal_code', currentUser.postalCode || '')
    }
  }, [currentUser, setValue])

  const onSubmit = async (data: AddressFormData) => {
    try {
      console.log('Submitting address data:', data)
      
      // Call the API to update address
      const result = await updateAddress({
        street_address: data.street_address,
        city: data.city,
        region: data.region,
        postal_code: data.postal_code,
      }).unwrap()

      console.log('API response:', result)

      // Update user profile in Redux with the response from API
      dispatch(updateUserProfile({
        streetAddress: result.user.streetAddress,
        city: result.user.city,
        region: result.user.region,
        postalCode: result.user.postalCode,
      }))
      
      showToast(result.message || 'Address updated successfully!', 'success')
      router.back()
    } catch (error: any) {
      console.error('Update address error:', error)
      
      const message = getErrorMessage(error)
      showToast(message, 'error')
    }
  }

  return (
    <AppView useSafeArea scrollable avoidKeyboard keyboardAware withPadding={true} className="flex-1">
      <Header
        title="Residential Address"
        titleClassName='text-xl  text-gray-800 '
        leftComponent={
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeftIcon size={24} color="#000" />
          </TouchableOpacity>
        }
        className="bg-white border-b border-gray-100"
      />

      <View className=" py-6">
        {/* Address Section */}
        <View className="mb-6">

          
          <View className="bg-white rounded-2xl p-4 border border-gray-100 gap-4">
            <Controller
              control={control}
              name="street_address"
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Street Address"
                  value={value}
                  onChangeText={onChange}
                  placeholder="Enter your street address"
                  autoCapitalize="words"
                  className='h-24'
                  error={errors.street_address?.message}
                  leftIcon={<MapPinIcon size={20} color="#6B7280" />}
                />
              )}
            />

            <View className="flex gap-3">
              <View className="flex-1">
                <Controller
                  control={control}
                  name="city"
                  render={({ field: { onChange, value } }) => (
                    <Input
                      label="City"
                      value={value}
                      onChangeText={onChange}
                      placeholder="Enter your city"
                      autoCapitalize="words"
                      error={errors.city?.message}
                      leftIcon={<BuildingOfficeIcon size={20} color="#6B7280" />}
                    />
                  )}
                />
              </View>
              <View className="flex-1">
                <Controller
                  control={control}
                  name="region"
                  render={({ field: { onChange, value } }) => (
                    <Input
                      label="Region"
                      value={value}
                      onChangeText={onChange}
                      placeholder="Enter your region"
                      autoCapitalize="words"
                      error={errors.region?.message}
                      leftIcon={<MapPinIcon size={20} color="#6B7280" />}
                    />
                  )}
                />
              </View>
            </View>

            <Controller
              control={control}
              name="postal_code"
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Postal Code"
                  value={value}
                  onChangeText={onChange}
                  placeholder="Enter postal code"
                  keyboardType="numeric"
                  error={errors.postal_code?.message}
                  leftIcon={<MapPinIcon size={20} color="#6B7280" />}
                />
              )}
            />
          </View>
        </View>

        {/* Info Card */}
        <View className="bg-blue-50 rounded-2xl p-4 mb-6 border border-blue-100">
          <ThemedText className="text-blue-800 font-semibold mb-2">📍 Address Verification</ThemedText>
          <ThemedText className="text-blue-700 text-sm">
            Please ensure your address is accurate as it will be used for property delivery and legal documentation.
          </ThemedText>
        </View>

        {/* Save Button */}
        <View className="mb-8">
          <Button
            title="Save Address"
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
