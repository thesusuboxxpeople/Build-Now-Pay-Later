import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import { ThemedText } from '@/components/ui/ThemedText'
import { useToast } from '@/context/ToastContext'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { RefreshControl, ScrollView } from 'react-native-gesture-handler'
import {
  CheckCircleIcon,
  ChevronLeftIcon,
  CreditCardIcon,
  ExclamationTriangleIcon,
  PlusIcon,
  TrashIcon
} from 'react-native-heroicons/outline'

interface PaymentMethod {
  id: string
  type: 'momo' | 'bank' | 'card'
  name: string
  details: string
  isDefault: boolean
  isVerified: boolean
}

export default function PaymentMethodsScreen() {
  const router = useRouter()
  const { showToast } = useToast()

  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: '1',
      type: 'momo',
      name: 'MTN Mobile Money',
      details: '0241234567',
      isDefault: true,
      isVerified: true
    },
    {
      id: '2',
      type: 'bank',
      name: 'Ghana Commercial Bank',
      details: '1234567890',
      isDefault: false,
      isVerified: true
    },
    {
      id: '3',
      type: 'card',
      name: 'Visa Card',
      details: '**** 1234',
      isDefault: false,
      isVerified: false
    }
  ])

  const getPaymentIcon = (type: string) => {
    switch (type) {
      case 'momo':
        return <CreditCardIcon size={24} color="#10B981" />
      case 'bank':
        return <CreditCardIcon size={24} color="#1E5BF2" />
      case 'card':
        return <CreditCardIcon size={24} color="#8B5CF6" />
      default:
        return <CreditCardIcon size={24} color="#6B7280" />
    }
  }

  const getPaymentTypeColor = (type: string) => {
    switch (type) {
      case 'momo':
        return '#10B981'
      case 'bank':
        return '#1E5BF2'
      case 'card':
        return '#8B5CF6'
      default:
        return '#6B7280'
    }
  }

  const handleSetDefault = (id: string) => {
    setPaymentMethods((prev: PaymentMethod[]) => 
      prev.map((method: PaymentMethod) => ({
        ...method,
        isDefault: method.id === id
      }))
    )
    showToast('Default payment method updated', 'success')
  }

  const handleRemove = (id: string) => {
    setPaymentMethods((prev: PaymentMethod[]) => prev.filter((method: PaymentMethod) => method.id !== id))
    showToast('Payment method removed', 'info')
  }

  const handleAddNew = () => {
    showToast('Add payment method feature coming soon', 'info')
  }

  const PaymentMethodRow = ({ method, isLast = false }: { method: PaymentMethod, isLast?: boolean }) => (
    <View className={`flex-row items-center justify-between py-4 ${!isLast ? 'border-b border-gray-100' : ''}`}>
      <View className="flex-row items-center flex-1">
        <View className="w-12 h-12 rounded-xl items-center justify-center mr-4" style={{ backgroundColor: `${getPaymentTypeColor(method.type)}20` }}>
          {getPaymentIcon(method.type)}
        </View>
        
        <View className="flex-1">
          <View className="flex-row items-center">
            <ThemedText className="text-gray-800 font-semibold text-base">{method.name}</ThemedText>
            {method.isDefault && (
              <View className="ml-2 bg-green-100 px-2 py-0.5 rounded-full">
                <ThemedText className="text-green-700 text-xs font-medium">Default</ThemedText>
              </View>
            )}
          </View>
          <ThemedText className="text-gray-500 text-sm mt-1">{method.details}</ThemedText>
          <View className="flex-row items-center mt-1">
            {method.isVerified ? (
              <View className="flex-row items-center">
                <CheckCircleIcon size={16} color="#10B981" />
                <ThemedText className="text-green-600 text-xs ml-1">Verified</ThemedText>
              </View>
            ) : (
              <View className="flex-row items-center">
                <ExclamationTriangleIcon size={16} color="#F59E0B" />
                <ThemedText className="text-yellow-600 text-xs ml-1">Pending Verification</ThemedText>
              </View>
            )}
          </View>
        </View>
      </View>

      <View className="flex-row items-center">
        {!method.isDefault && (
          <TouchableOpacity
            onPress={() => handleSetDefault(method.id)}
            className="mr-3"
          >
            <ThemedText className="text-blue-600 text-sm font-medium">Set Default</ThemedText>
          </TouchableOpacity>
        )}
        
        <TouchableOpacity
          onPress={() => handleRemove(method.id)}
          className="w-8 h-8 items-center justify-center"
        >
          <TrashIcon size={20} color="#EF4444" />
        </TouchableOpacity>
      </View>
    </View>
  )

  return (
    <AppView 
      useSafeArea 

      withPadding={true} 
      centered={false}
   
    >
       <Header
          title="Payment Methods"
          leftComponent={
            <TouchableOpacity onPress={() => router.back()}>
              <ChevronLeftIcon size={24} color="#000" />
            </TouchableOpacity>
          }
          className="bg-white border-b border-gray-100"
        />
      <ScrollView  showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}
       style={{ flex: 1 }} keyboardShouldPersistTaps="handled" 
       refreshControl={<RefreshControl refreshing={false} onRefresh={() => {}} />}>
        {/* Add New Payment Method */}
        <TouchableOpacity
          onPress={handleAddNew}
          className="bg-primary-100 rounded-2xl p-4  pt-10 mb-6 flex-row items-center justify-center"
          activeOpacity={0.8}
        >
          <PlusIcon size={20} color="#ffffff" />
          <ThemedText className="text-white font-semibold ml-2">Add New Payment Method</ThemedText>
        </TouchableOpacity>

        {/* Payment Methods List */}
        <View className="mb-6">
          <ThemedText className="text-gray-500 text-sm font-semibold mb-3 uppercase tracking-wide">PAYMENT METHODS</ThemedText>
          <View className="bg-white p-2 rounded-2xl border border-gray-100">
            {paymentMethods.map((method: PaymentMethod, index: number) => (
              <PaymentMethodRow 
                key={method.id}
                method={method}
                isLast={index === paymentMethods.length - 1}
              />
            ))}
          </View>
        </View>

        {/* Payment Info */}
        <View className="bg-blue-50 rounded-2xl p-4 mb-6 border border-blue-100">
          <View className="flex-row items-center mb-2">
            <CreditCardIcon size={20} color="#1E5BF2" />
            <ThemedText className="text-blue-800 font-semibold ml-2">Payment Security</ThemedText>
          </View>
          <ThemedText className="text-blue-700 text-sm mb-2">
            All payment methods are encrypted and secure. We never store your full card details.
          </ThemedText>
          <ThemedText className="text-blue-700 text-sm">
            • Mobile Money: Instant payments{'\n'}
            • Bank Transfer: 1-3 business days{'\n'}
            • Cards: Instant payments
          </ThemedText>
        </View>

        {/* Help Section */}
        <View className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
          <ThemedText className="text-gray-800 font-semibold mb-2">Need Help?</ThemedText>
          <ThemedText className="text-gray-600 text-sm mb-3">
            Having trouble with your payment methods? Our support team is here to help.
          </ThemedText>
          <TouchableOpacity 
            className="bg-gray-200 py-2 px-4 rounded-xl items-center"
            onPress={() => router.push('/(others)/settings/help-support')}
          >
            <ThemedText className="text-gray-700 font-medium">Contact Support</ThemedText>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </AppView>
  )
}
