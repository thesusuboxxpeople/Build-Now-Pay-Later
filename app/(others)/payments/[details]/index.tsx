import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import { ThemedText } from '@/components/ui/ThemedText'
import { useToast } from '@/context/ToastContext'
import * as MediaLibrary from 'expo-media-library'
import { useLocalSearchParams, useRouter } from 'expo-router'
import * as Sharing from 'expo-sharing'
import { useState } from 'react'
import {
    Alert,
    ScrollView,
    TouchableOpacity,
    View
} from 'react-native'
import { RefreshControl } from 'react-native-gesture-handler'
import {
    ArrowDownTrayIcon,
    CheckCircleIcon,
    ChevronLeftIcon,
    ShareIcon
} from 'react-native-heroicons/outline'
import { captureRef } from 'react-native-view-shot'

type PaymentStatus = 'completed' | 'pending' | 'failed' | 'scheduled';
type PaymentType = 'deposit' | 'installment' | 'late_fee' | 'refund';
type PaymentMethod = 'momo' | 'bank' | 'card';

interface Transaction {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyLocation: string;
  propertyImage: string;
  amount: string;
  status: PaymentStatus;
  type: PaymentType;
  method: PaymentMethod;
  date: string;
  description: string;
  reference: string;
  propertyType: 'rent' | 'sell' | 'booking';
  installmentNumber?: number;
  totalInstallments?: number;
  remainingAmount?: string;
  paidAt?: string;
  processedBy?: string;
}

export default function PaymentDetailsScreen() {
  const router = useRouter()
  const params = useLocalSearchParams<{ transactionId?: string }>()
  const { showToast } = useToast()
  const [isCapturing, setIsCapturing] = useState(false)
  const [receiptRef, setReceiptRef] = useState<View | null>(null)

  const transaction: Transaction = {
    id: '1',
    propertyId: '1',
    propertyTitle: '3-Bedroom House',
    propertyLocation: 'East Legon, Accra',
    propertyImage: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    amount: 'GHS 36,000',
    status: 'completed',
    type: 'deposit',
    method: 'momo',
    date: '2024-11-15',
    description: 'Initial deposit payment',
    reference: 'TXN001234',
    propertyType: 'sell',
    installmentNumber: 1,
    totalInstallments: 14,
    remainingAmount: 'GHS 84,000',
    paidAt: '2024-11-15 14:30:25',
    processedBy: 'BNPL Ghana'
  }

  const handleSaveReceipt = async () => {
    if (!receiptRef) return;

    try {
      setIsCapturing(true)
      
      const { status } = await MediaLibrary.requestPermissionsAsync()
      if (status !== 'granted') {
        Alert.alert(
          'Permission needed', 
          'Please grant permission to save the receipt to your gallery.',
          [{ text: 'OK' }]
        )
        return
      }

      const uri = await captureRef(receiptRef, {
        format: 'png',
        quality: 1,
        result: 'tmpfile'
      })

      await MediaLibrary.saveToLibraryAsync(uri)
      showToast('Receipt saved to gallery successfully! 📸', 'success')
    } catch (error) {
      console.error('Error saving receipt:', error)
      showToast('Failed to save receipt. Please try again.', 'error')
    } finally {
      setIsCapturing(false)
    }
  }

  const handleShareReceipt = async () => {
    if (!receiptRef) return;

    try {
      setIsCapturing(true)
      
      const isAvailable = await Sharing.isAvailableAsync()
      if (!isAvailable) {
        showToast('Sharing is not available on this device', 'error')
        return
      }

      const uri = await captureRef(receiptRef, {
        format: 'png',
        quality: 1,
        result: 'tmpfile'
      })

      await Sharing.shareAsync(uri, {
        mimeType: 'image/png',
        dialogTitle: `Payment Receipt - ${transaction.propertyTitle}`,
        UTI: 'public.png'
      })
      
      showToast('Receipt shared successfully! 📤', 'success')
    } catch (error) {
      console.error('Error sharing receipt:', error)
      showToast('Failed to share receipt. Please try again.', 'error')
    } finally {
      setIsCapturing(false)
    }
  }

  return (
    <AppView useSafeArea withPadding={true} centered={false}>
      <Header
        title="Payment Details"
        leftComponent={
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeftIcon size={24} color="#111827" />
          </TouchableOpacity>
        }
        rightComponent={
          <TouchableOpacity onPress={handleSaveReceipt} disabled={isCapturing}>
            <ArrowDownTrayIcon size={24} color="#1E5BF2" />
          </TouchableOpacity>
        }
      />
      
      <ScrollView
       className="flex-1 " showsVerticalScrollIndicator={false}
       contentContainerStyle={{ flexGrow: 1, paddingBottom: 120}}
       style={{ flex: 1 }}
       keyboardShouldPersistTaps="handled"
       refreshControl={<RefreshControl refreshing={false} onRefresh={() => {}} />}
      >
        <View className=" py-6">
          
        
          {/* Receipt Container */}
          <View ref={setReceiptRef} className="bg-white rounded-2xl overflow-hidden mb-5">
            
            {/* Watermark */}
            <View className="absolute inset-0 items-center justify-center" style={{ zIndex: 0 }}>
              <ThemedText 
                className="text-gray-100 font-bold text-6xl"
                style={{ 
                  transform: [{ rotate: '-45deg' }],
                  opacity: 0.08,
                  letterSpacing: 2
                }}
              >
                BUILD NOW{'\n'}PAY LATER
              </ThemedText>
            </View>

            {/* Receipt Header */}
            <View className="items-center pt-6 pb-5 border-b border-gray-100" style={{ zIndex: 1 }}>
              <ThemedText className="text-3xl font-bold text-blue-600 mb-1">BNPL Ghana</ThemedText>
              <ThemedText className="text-gray-500 text-xs">Payment Receipt</ThemedText>
            </View>

            {/* Success Badge in Receipt */}
            <View className="items-center py-6 border-b border-gray-100" style={{ zIndex: 1 }}>
              <View className="w-16 h-16 bg-green-100 rounded-full items-center justify-center mb-3">
                <CheckCircleIcon size={36} color="#10B981" />
              </View>
              <ThemedText className="text-gray-600 text-sm mb-2">Amount Paid</ThemedText>
              <ThemedText className="text-3xl font-bold text-gray-900 mb-2">
                {transaction.amount}
              </ThemedText>
              <View className="bg-green-50 px-4 py-1.5 rounded-full flex-row items-center" style={{ gap: 6 }}>
                <View className="w-2 h-2 bg-green-600 rounded-full" />
                <ThemedText className="text-green-700 text-xs font-medium">Payment Successful</ThemedText>
              </View>
            </View>

            {/* Transaction Info Section */}
            <View className="p-5 border-b border-gray-100" style={{ zIndex: 1 }}>
              <ThemedText className="text-gray-900 font-semibold text-base mb-4">Transaction Information</ThemedText>
              
              <View style={{ gap: 16 }}>
                <View className="flex-row justify-between items-start">
                  <ThemedText className="text-gray-600 text-sm">Property</ThemedText>
                  <ThemedText className="text-gray-900 font-medium text-sm text-right flex-1 ml-4">
                    {transaction.propertyTitle}
                  </ThemedText>
                </View>

                <View className="flex-row justify-between items-center">
                  <ThemedText className="text-gray-600 text-sm">Location</ThemedText>
                  <ThemedText className="text-gray-900 font-medium text-sm">
                    {transaction.propertyLocation}
                  </ThemedText>
                </View>

                <View className="flex-row justify-between items-center">
                  <ThemedText className="text-gray-600 text-sm">Transaction ID</ThemedText>
                  <ThemedText className="text-gray-900 font-medium text-sm" style={{ fontFamily: 'monospace' }}>
                    {transaction.reference}
                  </ThemedText>
                </View>

                <View className="flex-row justify-between items-center">
                  <ThemedText className="text-gray-600 text-sm">Date & Time</ThemedText>
                  <ThemedText className="text-gray-900 font-medium text-sm">
                    Nov 15, 2024 • 2:30 PM
                  </ThemedText>
                </View>
              </View>
            </View>

            {/* Payment Details Section */}
            <View className="p-5 border-b border-gray-100" style={{ zIndex: 1 }}>
              <ThemedText className="text-gray-900 font-semibold text-base mb-4">Payment Details</ThemedText>
              
              <View style={{ gap: 16 }}>
                <View className="flex-row justify-between items-center">
                  <ThemedText className="text-gray-600 text-sm">Payment Type</ThemedText>
                  <ThemedText className="text-gray-900 font-medium text-sm">
                    Initial Deposit
                  </ThemedText>
                </View>

                <View className="flex-row justify-between items-center">
                  <ThemedText className="text-gray-600 text-sm">Payment Method</ThemedText>
                  <ThemedText className="text-gray-900 font-medium text-sm">
                    Mobile Money
                  </ThemedText>
                </View>

                <View className="flex-row justify-between items-center">
                  <ThemedText className="text-gray-600 text-sm">Installment</ThemedText>
                  <ThemedText className="text-gray-900 font-medium text-sm">
                    {transaction.installmentNumber} of {transaction.totalInstallments}
                  </ThemedText>
                </View>

                <View className="flex-row justify-between items-center">
                  <ThemedText className="text-gray-600 text-sm">Remaining Balance</ThemedText>
                  <ThemedText className="text-orange-600 font-semibold text-sm">
                    {transaction.remainingAmount}
                  </ThemedText>
                </View>
              </View>
            </View>

            {/* Footer in Receipt */}
            <View className="p-5 bg-gray-50 items-center" style={{ zIndex: 1 }}>
              <ThemedText className="text-gray-500 text-xs text-center mb-1">
                This is an official receipt from BNPL Ghana
              </ThemedText>
              <ThemedText className="text-gray-400 text-xs text-center">
                support@bnplghana.com • +233 24 123 4567
              </ThemedText>
            </View>
          </View>

          {/* Support Section */}
          <View className="bg-blue-50 rounded-2xl p-5 mb-5">
            <View className="items-center">
              <View className="w-10 h-10 bg-blue-600 rounded-full items-center justify-center mb-3">
                <ThemedText className="text-white text-xl">ℹ️</ThemedText>
              </View>
              <ThemedText className="text-gray-900 font-semibold mb-2">Need Help?</ThemedText>
              <ThemedText className="text-gray-600 text-sm text-center mb-3">Contact our support team</ThemedText>
              <ThemedText className="text-blue-600 font-medium text-sm mb-1">
                support@bnplghana.com
              </ThemedText>
              <ThemedText className="text-blue-600 font-medium text-sm">
                +233 24 123 4567
              </ThemedText>
            </View>
          </View>

          {/* Action Buttons */}
          <View className="flex-row" style={{ gap: 12 }}>
            <TouchableOpacity
              onPress={handleSaveReceipt}
              disabled={isCapturing}
              className="flex-1 bg-blue-600 py-4 rounded-xl flex-row items-center justify-center"
              style={{ gap: 8 }}
              activeOpacity={0.8}
            >
              <ArrowDownTrayIcon size={20} color="#fff" />
              <ThemedText className="text-white font-semibold">
                {isCapturing ? 'Saving...' : 'Save'}
              </ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleShareReceipt}
              disabled={isCapturing}
              className="flex-1 bg-gray-100 py-4 rounded-xl flex-row items-center justify-center"
              style={{ gap: 8 }}
              activeOpacity={0.8}
            >
              <ShareIcon size={20} color="#374151" />
              <ThemedText className="text-gray-900 font-semibold">
                Share
              </ThemedText>
            </TouchableOpacity>
          </View>

          {/* Footer Note */}
          <View className="items-center mt-8 mb-4">
            <ThemedText className="text-gray-500 text-xs text-center">
              This is an official receipt from BNPL Ghana
            </ThemedText>
            <ThemedText className="text-gray-400 text-xs text-center mt-1">
              Powered by BNPL Ghana • All rights reserved
            </ThemedText>
          </View>
        </View>
      </ScrollView>
    </AppView>
  )
}