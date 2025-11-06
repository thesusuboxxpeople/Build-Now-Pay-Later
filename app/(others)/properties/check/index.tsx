import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import { BottomSheet } from '@/components/ui/BottomSheet'
import Input from '@/components/ui/input'
import { ThemedText } from '@/components/ui/ThemedText'
import { useLocalSearchParams, useRouter } from 'expo-router'
import React, { useRef, useState } from 'react'
import { Dimensions, Image, ScrollView, TouchableOpacity, View } from 'react-native'
import {
    ArrowLeftIcon,
    ArrowRightOnRectangleIcon,
    BanknotesIcon,
    CheckCircleIcon,
    CreditCardIcon,
    HomeIcon,
    MapPinIcon,
    PhoneIcon
} from 'react-native-heroicons/outline'
// import DateTimePicker from '@react-native-community/datetimepicker'

const { width } = Dimensions.get('window')

export default function PropertyCheckoutScreen() {
  const router = useRouter()
  const params = useLocalSearchParams<{
    id?: string
    title?: string
    price?: string
    location?: string
    type?: 'rent' | 'sell' | 'booking' | ''
    image?: string
  }>()

  const [selectedPaymentPlan, setSelectedPaymentPlan] = useState<'weekly' | 'monthly' | 'daily'>('monthly')
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'momo' | 'bank' | 'card'>('momo')
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false)
  const scrollViewRef = useRef<ScrollView>(null)
  
  // Booking-specific state
  const [bookingStartDate, setBookingStartDate] = useState<Date>(new Date()) // Default to today
  const [bookingDays, setBookingDays] = useState<number>(0)
  const [bookingPurpose, setBookingPurpose] = useState('')
  const [showDaysPicker, setShowDaysPicker] = useState(false)

  // Calculate payment amounts based on property type and plan
  const getPaymentDetails = () => {
    const basePrice = parseInt(params.price?.replace(/[^\d]/g, '') || '0')
    
    if (params.type === 'rent') {
      const monthly = basePrice
      const weekly = Math.round(monthly / 4)
      const daily = Math.round(monthly / 30)
      
      return {
        monthly: `GHS ${monthly.toLocaleString()}`,
        weekly: `GHS ${weekly.toLocaleString()}`,
        daily: `GHS ${daily.toLocaleString()}`,
        selectedAmount: selectedPaymentPlan === 'monthly' ? monthly : selectedPaymentPlan === 'weekly' ? weekly : daily
      }
    } else if (params.type === 'sell') {
      const deposit = Math.round(basePrice * 0.3)
      const remaining = basePrice - deposit
      const monthly = Math.round(remaining / 12)
      const weekly = Math.round(remaining / 52)
      const daily = Math.round(remaining / 365)
      
      return {
        deposit: `GHS ${deposit.toLocaleString()}`,
        monthly: `GHS ${monthly.toLocaleString()}`,
        weekly: `GHS ${weekly.toLocaleString()}`,
        daily: `GHS ${daily.toLocaleString()}`,
        selectedAmount: selectedPaymentPlan === 'monthly' ? monthly : selectedPaymentPlan === 'weekly' ? weekly : daily
      }
    } else {
      // Calculate booking cost based on selected days
      let bookingCost = 0
      
      if (bookingStartDate && bookingDays > 0) {
        bookingCost = basePrice * bookingDays
      }
      
      return {
        bookingFee: params.price,
        bookingDays,
        bookingCost: bookingCost || 0,
        selectedAmount: bookingCost || 0
      }
    }
  }

  const paymentDetails = getPaymentDetails()

  const handleProceedToPayment = () => {
    if (!hasScrolledToBottom) {
      // Scroll to bottom if user hasn't seen everything
      scrollViewRef.current?.scrollToEnd({ animated: true })
      return
    }

    // Validate booking details if it's a booking
    if (params.type === 'booking') {
      if (bookingDays <= 0) {
        // Show error or scroll to booking section
        return
      }
    }

    // Proceed with payment
    console.log('Proceeding to payment...')
  }

  const handleScroll = (event: any) => {
    const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent
    const isCloseToBottom = layoutMeasurement.height + contentOffset.y >= contentSize.height - 100
    
    if (isCloseToBottom && !hasScrolledToBottom) {
      setHasScrolledToBottom(true)
    }
  }

  const PaymentPlanCard = ({ 
    plan, 
    label, 
    amount, 
    isSelected 
  }: { 
    plan: string, 
    label: string, 
    amount: string, 
    isSelected: boolean 
  }) => (
    <TouchableOpacity
      onPress={() => setSelectedPaymentPlan(plan as any)}
      className={`p-4 rounded-xl border-2 mb-3 ${isSelected ? 'border-primary-100 bg-blue-50' : 'border-gray-200 bg-white'}`}
      activeOpacity={0.8}
    >
      <View className="flex-row items-center justify-between">
        <View>
          <ThemedText className={`font-semibold ${isSelected ? 'text-primary-100' : 'text-gray-800'}`}>
            {label}
          </ThemedText>
          <ThemedText className={`text-lg font-bold ${isSelected ? 'text-primary-100' : 'text-gray-900'}`}>
            {amount}
          </ThemedText>
        </View>
        {isSelected && (
          <CheckCircleIcon size={24} color="#1E5BF2" />
        )}
      </View>
    </TouchableOpacity>
  )

  const PaymentMethodCard = ({ 
    method, 
    label, 
    icon, 
    isSelected 
  }: { 
    method: string, 
    label: string, 
    icon: React.ReactNode, 
    isSelected: boolean 
  }) => (
    <TouchableOpacity
      onPress={() => setSelectedPaymentMethod(method as any)}
      className={`p-4 rounded-xl border-2 mb-3 ${isSelected ? 'border-primary-100 bg-blue-50' : 'border-gray-200 bg-white'}`}
      activeOpacity={0.8}
    >
      <View className="flex-row items-center">
        <View className="w-12 h-12 rounded-full bg-gray-100 items-center justify-center mr-3">
          {icon}
        </View>
        <ThemedText className={`font-semibold flex-1 ${isSelected ? 'text-primary-100' : 'text-gray-800'}`}>
          {label}
        </ThemedText>
        {isSelected && (
          <CheckCircleIcon size={24} color="#1E5BF2" />
        )}
      </View>
    </TouchableOpacity>
  )

  return (
    <AppView useSafeArea withPadding={false} centered={false}>

<Header
            title={params.type === 'rent' ? 'Rent Property' : params.type === 'sell' ? 'Buy Property' : 'Book Viewing'}
            leftComponent={
              <TouchableOpacity onPress={() => router.back()}>
                <ArrowLeftIcon size={24} color="#000" />
              </TouchableOpacity>
            }
            className="bg-white border-b px-3 border-gray-100"
          />

      <ScrollView 
        ref={scrollViewRef}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        className="flex-1"
      >
        <View className="pt-12">
          
 
          <View className="px-6 py-4">
            {/* Property Summary */}
            <View className="bg-white rounded-2xl p-4 mb-6" style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 }}>
              <ThemedText className="text-gray-800 font-semibold text-lg mb-3">Property Summary</ThemedText>
              
              <View className="flex-row mb-4">
                <Image 
                  source={{ uri: params.image }} 
                  className="w-20 h-20 rounded-xl mr-4" 
                  resizeMode="cover" 
                />
                <View className="flex-1">
                  <ThemedText className="text-gray-900 font-semibold text-base">{params.title}</ThemedText>
                  <View className="flex-row items-center mt-1">
                    <MapPinIcon size={16} color="#6B7280" />
                    <ThemedText className="text-gray-600 text-sm ml-1">{params.location}</ThemedText>
                  </View>
                  <View className="flex-row items-center mt-2">
                    <HomeIcon size={16} color="#6B7280" />
                    <ThemedText className="text-gray-600 text-sm ml-1">
                      {params.type === 'rent' ? 'For Rent' : params.type === 'sell' ? 'For Sale' : 'Booking'}
                    </ThemedText>
                  </View>
                </View>
              </View>

              <View className="bg-gray-50 rounded-xl p-3">
                <View className="flex-row items-center justify-between">
                  <ThemedText className="text-gray-700 font-medium">Property Price</ThemedText>
                  <ThemedText className="text-gray-900 font-bold text-lg">{params.price}</ThemedText>
                </View>
              </View>
            </View>

            {/* Payment Plan Selection */}
            {params.type !== 'booking' && (
              <View className="bg-white rounded-2xl p-4 mb-6" style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 }}>
                <ThemedText className="text-gray-800 font-semibold text-lg mb-3">Payment Plan</ThemedText>
                <ThemedText className="text-gray-600 text-sm mb-4">
                  Choose your preferred payment frequency
                </ThemedText>

                {params.type === 'sell' && (
                  <View className="bg-blue-50 rounded-xl p-3 mb-4">
                    <ThemedText className="text-blue-800 font-semibold mb-1">Initial Deposit Required</ThemedText>
                    <ThemedText className="text-blue-600 font-bold text-xl">{paymentDetails.deposit}</ThemedText>
                    <ThemedText className="text-blue-600 text-sm">30% of total property value</ThemedText>
                  </View>
                )}

                <PaymentPlanCard
                  plan="monthly"
                  label="Monthly Payment"
                  amount={paymentDetails.monthly || 'GHS 0'}
                  isSelected={selectedPaymentPlan === 'monthly'}
                />
                <PaymentPlanCard
                  plan="weekly"
                  label="Weekly Payment"
                  amount={paymentDetails.weekly || 'GHS 0'}
                  isSelected={selectedPaymentPlan === 'weekly'}
                />
                <PaymentPlanCard
                  plan="daily"
                  label="Daily Payment"
                  amount={paymentDetails.daily || 'GHS 0'}
                  isSelected={selectedPaymentPlan === 'daily'}
                />
              </View>
            )}

            {/* Payment Method Selection */}
            <View className="bg-white rounded-2xl p-4 mb-6" style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 }}>
              <ThemedText className="text-gray-800 font-semibold text-lg mb-3">Payment Method</ThemedText>
              <ThemedText className="text-gray-600 text-sm mb-4">
                Select your preferred payment option
              </ThemedText>

              <PaymentMethodCard
                method="momo"
                label="Mobile Money"
                icon={<PhoneIcon size={24} color="#1E5BF2" />}
                isSelected={selectedPaymentMethod === 'momo'}
              />
              <PaymentMethodCard
                method="bank"
                label="Bank Transfer"
                icon={<BanknotesIcon size={24} color="#10B981" />}
                isSelected={selectedPaymentMethod === 'bank'}
              />
              <PaymentMethodCard
                method="card"
                label="Credit/Debit Card"
                icon={<CreditCardIcon size={24} color="#8B5CF6" />}
                isSelected={selectedPaymentMethod === 'card'}
              />
            </View>

            {/* Booking Details for Viewing */}
            {params.type === 'booking' && (
              <View className="bg-white rounded-2xl p-4 mb-6" style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 }}>
                <ThemedText className="text-gray-800 font-semibold text-lg mb-3">Booking Details</ThemedText>
                
                <View style={{ gap: 16 }}>
                  {/* Start Date Display */}
                  <View>
                    <ThemedText className="text-sm font-medium text-gray-700 mb-2">Start Date</ThemedText>
                    <View className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3">
                      <ThemedText className="text-blue-600 text-sm mb-1">Today</ThemedText>
                      <ThemedText className="text-blue-800 font-semibold">
                        {bookingStartDate.toLocaleDateString()}
                      </ThemedText>
                    </View>
                  </View>

                  {/* Number of Days Selection */}
                  <View>
                    <ThemedText className="text-sm font-medium text-gray-700 mb-2">Number of Days*</ThemedText>
                    <TouchableOpacity
                      onPress={() => setShowDaysPicker(true)}
                      className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3"
                      activeOpacity={0.8}
                    >
                      <ThemedText className="text-gray-500 text-sm mb-1">Duration</ThemedText>
                      <ThemedText className={`text-gray-900 ${bookingDays > 0 ? '' : 'text-gray-400'}`}>
                        {bookingDays > 0 ? `${bookingDays} ${bookingDays === 1 ? 'Day' : 'Days'}` : 'Select number of days'}
                      </ThemedText>
                    </TouchableOpacity>
                  </View>

                  {/* Booking Duration & Cost */}
                  {bookingDays > 0 && (
                    <View className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                      <View className="flex-row items-center justify-between mb-2">
                        <ThemedText className="text-blue-800 font-semibold">Booking Details</ThemedText>
                        <ThemedText className="text-blue-600 font-bold">
                          {bookingDays} {bookingDays === 1 ? 'Day' : 'Days'}
                        </ThemedText>
                      </View>
                      <View className="mb-2">
                        <ThemedText className="text-blue-700 text-sm">Start Date</ThemedText>
                        <ThemedText className="text-blue-600 font-semibold">
                          {bookingStartDate.toLocaleDateString()}
                        </ThemedText>
                      </View>
                      <View className="mb-2">
                        <ThemedText className="text-blue-700 text-sm">End Date</ThemedText>
                        <ThemedText className="text-blue-600 font-semibold">
                          {new Date(bookingStartDate.getTime() + (bookingDays - 1) * 24 * 60 * 60 * 1000).toLocaleDateString()}
                        </ThemedText>
                      </View>
                      <View className="flex-row items-center justify-between">
                        <ThemedText className="text-blue-700 text-sm">Daily Rate</ThemedText>
                        <ThemedText className="text-blue-600 font-semibold">{params.price}</ThemedText>
                      </View>
                      <View className="border-t border-blue-200 pt-2 mt-2">
                        <View className="flex-row items-center justify-between">
                          <ThemedText className="text-blue-800 font-semibold">Total Cost</ThemedText>
                          <ThemedText className="text-blue-600 font-bold text-lg">
                            ₵{(paymentDetails.bookingCost || 0).toLocaleString()}
                          </ThemedText>
                        </View>
                      </View>
                    </View>
                  )}

                  {/* Purpose */}
                  <Input
                    label="Booking Purpose"
                    value={bookingPurpose}
                    onChangeText={setBookingPurpose}
                    placeholder="e.g., Corporate Event, Wedding, Conference"
                  />
                </View>
              </View>
            )}

            {/* Summary */}
            <View className="bg-white rounded-2xl p-4 mb-6" style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 }}>
              <ThemedText className="text-gray-800 font-semibold text-lg mb-3">Order Summary</ThemedText>
              
              <View style={{ gap: 12 }}>
                <View className="flex-row items-center justify-between">
                  <ThemedText className="text-gray-600">Property</ThemedText>
                  <ThemedText className="text-gray-800 font-medium">{params.title}</ThemedText>
                </View>
                <View className="flex-row items-center justify-between">
                  <ThemedText className="text-gray-600">Type</ThemedText>
                  <ThemedText className="text-gray-800 font-medium">
                    {params.type === 'rent' ? 'Rental' : params.type === 'sell' ? 'Purchase' : 'Viewing'}
                  </ThemedText>
                </View>
                {params.type !== 'booking' && (
                  <View className="flex-row items-center justify-between">
                    <ThemedText className="text-gray-600">Payment Plan</ThemedText>
                    <ThemedText className="text-gray-800 font-medium capitalize">{selectedPaymentPlan}</ThemedText>
                  </View>
                )}
                <View className="flex-row items-center justify-between">
                  <ThemedText className="text-gray-600">Payment Method</ThemedText>
                  <ThemedText className="text-gray-800 font-medium">
                    {selectedPaymentMethod === 'momo' ? 'Mobile Money' : selectedPaymentMethod === 'bank' ? 'Bank Transfer' : 'Card'}
                  </ThemedText>
                </View>
                <View className="border-t border-gray-100 pt-3 mt-2">
                {params.type === 'booking' && bookingDays > 0 && (
                  <View className="flex-row items-center justify-between">
                    <ThemedText className="text-gray-600">Duration</ThemedText>
                    <ThemedText className="text-gray-800 font-medium">
                      {bookingDays} {bookingDays === 1 ? 'Day' : 'Days'}
                    </ThemedText>
                  </View>
                )}
                <View className="border-t border-gray-100 pt-3 mt-2">
                  <View className="flex-row items-center justify-between">
                    <ThemedText className="text-gray-900 font-semibold text-lg">Total Amount</ThemedText>
                    <ThemedText className="text-primary-100 font-bold text-xl">
                      {params.type === 'booking' 
                        ? (bookingDays > 0 
                            ? `₵${(paymentDetails.bookingCost || 0).toLocaleString()}` 
                            : 'Select number of days')
                        : `₵${paymentDetails.selectedAmount.toLocaleString()}`
                      }
                    </ThemedText>
                  </View>
                </View>
                </View>
              </View>
            </View>
          </View>
        </View>
        
        {/* Bottom padding for fixed button */}
        <View className="h-32" />
      </ScrollView>

      {/* Fixed Action Button */}
      <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-4">
        {!hasScrolledToBottom && (
          <View className="mb-3">
            <View className="bg-yellow-50 border border-yellow-200 rounded-xl p-3">
              <View className="flex-row items-center">
                <View className="w-6 h-6 rounded-full bg-yellow-500 items-center justify-center mr-3">
                  <ThemedText className="text-white text-xs font-bold">!</ThemedText>
                </View>
                <ThemedText className="text-yellow-800 text-sm flex-1">
                  Please scroll down to review all details before proceeding
                </ThemedText>
              </View>
            </View>
          </View>
        )}
        
        <TouchableOpacity 
          className={`py-4 rounded-xl items-center ${hasScrolledToBottom ? 'bg-primary-100' : 'bg-gray-300'}`}
          activeOpacity={hasScrolledToBottom ? 0.85 : 1}
          onPress={handleProceedToPayment}
          disabled={!hasScrolledToBottom}
        >
          <View className="flex-row items-center">
            <ThemedText className={`font-semibold text-base mr-2 ${hasScrolledToBottom ? 'text-white' : 'text-gray-500'}`}>
              {hasScrolledToBottom 
                ? (params.type === 'rent' ? 'Proceed to Rent' : params.type === 'sell' ? 'Proceed to Buy' : 'Book Viewing')
                : 'Review All Details First'
              }
            </ThemedText>
            {hasScrolledToBottom && <ArrowRightOnRectangleIcon size={20} color="#FFFFFF" />}
          </View>
        </TouchableOpacity>
      </View>

      {/* Days Picker Bottom Sheet */}
      <BottomSheet
        visible={showDaysPicker}
        onClose={() => setShowDaysPicker(false)}
        title="Select Number of Days"
        snapPoints={["60%"]}
        initialSnapIndex={0}
      >
        <ScrollView 
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: 100 }}
        >
          <View className="px-4 py-4">
            <ThemedText className="text-gray-600 text-sm mb-6">
              Choose how many days you want to book this property
            </ThemedText>
            
            <View className="flex-row flex-wrap justify-between">
              {[1, 2, 3, 4, 5, 6, 7, 14, 30].map((days) => {
                const isSelected = bookingDays === days
                
                return (
                  <TouchableOpacity
                    key={days}
                    onPress={() => {
                      setBookingDays(days)
                      setShowDaysPicker(false)
                    }}
                    className={`p-4 rounded-xl border-2 mb-4 ${
                      isSelected ? 'border-primary-100 bg-primary-50' : 'border-gray-200 bg-white'
                    }`}
                    style={{ width: '30%' }}
                    activeOpacity={0.8}
                  >
                    <ThemedText className={`text-center font-bold text-xl ${isSelected ? 'text-primary-100' : 'text-gray-900'}`}>
                      {days}
                    </ThemedText>
                    <ThemedText className={`text-center text-sm font-medium ${isSelected ? 'text-primary-100' : 'text-gray-600'}`}>
                      {days === 1 ? 'Day' : 'Days'}
                    </ThemedText>
                  </TouchableOpacity>
                )
              })}
            </View>
          </View>
        </ScrollView>
      </BottomSheet>
    </AppView>
  )
}
