import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import ProgressBar from '@/components/ui/ProgressBar'
import { ThemedText } from '@/components/ui/ThemedText'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useState } from 'react'
import { ScrollView, TouchableOpacity, View } from 'react-native'
import {
    CalendarIcon,
    ChevronLeftIcon,
    ClockIcon,
    CurrencyDollarIcon,
    HomeIcon,
    MapPinIcon
} from 'react-native-heroicons/outline'

interface Installment {
  id: string
  installmentNumber: number
  amount: string
  dueDate: string
  paidDate?: string
  status: 'paid' | 'pending' | 'overdue'
  paymentMethod?: string
  transactionId?: string
}

interface PropertyProgress {
  propertyId: string
  propertyTitle: string
  propertyLocation: string
  propertyImage: string
  totalAmount: string
  paidAmount: string
  remainingAmount: string
  progressPercentage: number
  totalInstallments: number
  completedInstallments: number
  nextPaymentDate: string
  nextPaymentAmount: string
  paymentSchedule: 'daily' | 'weekly' | 'monthly'
  propertyType: 'rent' | 'sell' | 'booking'
  startDate: string
  estimatedCompletionDate: string
}

export default function InstallmentProgressScreen() {
  const router = useRouter()
  const params = useLocalSearchParams<{ propertyId?: string }>()
  const [activeTab, setActiveTab] = useState<'overview' | 'installments' | 'schedule'>('overview')

  // Mock data - in real app, this would come from API based on propertyId
  const propertyProgress: PropertyProgress = {
    propertyId: '1',
    propertyTitle: '3-Bedroom House',
    propertyLocation: 'East Legon, Accra',
    propertyImage: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    totalAmount: 'GHS 120,000',
    paidAmount: 'GHS 42,000',
    remainingAmount: 'GHS 78,000',
    progressPercentage: 35,
    totalInstallments: 14,
    completedInstallments: 5,
    nextPaymentDate: '2025-01-01',
    nextPaymentAmount: 'GHS 6,000',
    paymentSchedule: 'monthly',
    propertyType: 'sell',
    startDate: '2024-11-15',
    estimatedCompletionDate: '2025-12-15'
  }

  const installments: Installment[] = [
    {
      id: '1',
      installmentNumber: 1,
      amount: 'GHS 36,000',
      dueDate: '2024-11-15',
      paidDate: '2024-11-15',
      status: 'paid',
      paymentMethod: 'Mobile Money',
      transactionId: 'TXN001234'
    },
    {
      id: '2',
      installmentNumber: 2,
      amount: 'GHS 6,000',
      dueDate: '2024-12-01',
      paidDate: '2024-12-01',
      status: 'paid',
      paymentMethod: 'Bank Transfer',
      transactionId: 'TXN001235'
    },
    {
      id: '3',
      installmentNumber: 3,
      amount: 'GHS 6,000',
      dueDate: '2025-01-01',
      paidDate: '2025-01-01',
      status: 'paid',
      paymentMethod: 'Mobile Money',
      transactionId: 'TXN001236'
    },
    {
      id: '4',
      installmentNumber: 4,
      amount: 'GHS 6,000',
      dueDate: '2025-02-01',
      paidDate: '2025-02-01',
      status: 'paid',
      paymentMethod: 'Bank Transfer',
      transactionId: 'TXN001237'
    },
    {
      id: '5',
      installmentNumber: 5,
      amount: 'GHS 6,000',
      dueDate: '2025-03-01',
      paidDate: '2025-03-01',
      status: 'paid',
      paymentMethod: 'Mobile Money',
      transactionId: 'TXN001238'
    },
    {
      id: '6',
      installmentNumber: 6,
      amount: 'GHS 6,000',
      dueDate: '2025-04-01',
      status: 'pending'
    },
    {
      id: '7',
      installmentNumber: 7,
      amount: 'GHS 6,000',
      dueDate: '2025-05-01',
      status: 'pending'
    },
    {
      id: '8',
      installmentNumber: 8,
      amount: 'GHS 6,000',
      dueDate: '2025-06-01',
      status: 'pending'
    },
    {
      id: '9',
      installmentNumber: 9,
      amount: 'GHS 6,000',
      dueDate: '2025-07-01',
      status: 'pending'
    },
    {
      id: '10',
      installmentNumber: 10,
      amount: 'GHS 6,000',
      dueDate: '2025-08-01',
      status: 'pending'
    },
    {
      id: '11',
      installmentNumber: 11,
      amount: 'GHS 6,000',
      dueDate: '2025-09-01',
      status: 'pending'
    },
    {
      id: '12',
      installmentNumber: 12,
      amount: 'GHS 6,000',
      dueDate: '2025-10-01',
      status: 'pending'
    },
    {
      id: '13',
      installmentNumber: 13,
      amount: 'GHS 6,000',
      dueDate: '2025-11-01',
      status: 'pending'
    },
    {
      id: '14',
      installmentNumber: 14,
      amount: 'GHS 6,000',
      dueDate: '2025-12-01',
      status: 'pending'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return '#10B981'
      case 'pending':
        return '#6B7280'
      case 'overdue':
        return '#EF4444'
      default:
        return '#6B7280'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'paid':
        return 'Paid'
      case 'pending':
        return 'Pending'
      case 'overdue':
        return 'Overdue'
      default:
        return 'Unknown'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const InstallmentCard = ({ installment }: { installment: Installment }) => (
    <View className="bg-white rounded-xl p-4 mb-3 border border-gray-100">
      <View className="flex-row items-center justify-between mb-2">
        <View className="flex-row items-center">
          <View className="w-8 h-8 bg-gray-100 rounded-full items-center justify-center mr-3">
            <ThemedText className="text-gray-700 font-bold text-sm">
              {installment.installmentNumber}
            </ThemedText>
          </View>
          <View>
            <ThemedText className="text-gray-900 font-semibold">
              Installment {installment.installmentNumber}
            </ThemedText>
            <ThemedText className="text-gray-600 text-sm">
              Due: {formatDate(installment.dueDate)}
            </ThemedText>
          </View>
        </View>
        <View className="items-end">
          <ThemedText className="text-gray-900 font-bold text-lg">
            {installment.amount}
          </ThemedText>
          <View 
            className="px-3 py-1 rounded-full"
            style={{ backgroundColor: getStatusColor(installment.status) + '20' }}
          >
            <ThemedText 
              className="text-xs font-medium"
              style={{ color: getStatusColor(installment.status) }}
            >
              {getStatusText(installment.status)}
            </ThemedText>
          </View>
        </View>
      </View>
      
      {installment.status === 'paid' && (
        <View className="border-t border-gray-100 pt-3 mt-3">
          <View className="flex-row justify-between items-center mb-2">
            <ThemedText className="text-gray-600 text-sm">Paid on:</ThemedText>
            <ThemedText className="text-gray-900 text-sm font-medium">
              {formatDate(installment.paidDate!)}
            </ThemedText>
          </View>
          <View className="flex-row justify-between items-center">
            <ThemedText className="text-gray-600 text-sm">Payment Method:</ThemedText>
            <ThemedText className="text-gray-900 text-sm font-medium">
              {installment.paymentMethod}
            </ThemedText>
          </View>
        </View>
      )}
    </View>
  )

  return (
    <AppView useSafeArea withPadding={true} centered={false}>
      <Header
        title="Payment Progress"
        leftComponent={
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeftIcon size={24} color="#111827" />
          </TouchableOpacity>
        }
      />
      
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <View className="py-6">
          {/* Property Header */}
          <View className="bg-white rounded-2xl p-5 mb-6 border border-gray-100">
            <View className="flex-row items-start mb-4">
              <View className="w-16 h-16 bg-gray-200 rounded-xl mr-4 items-center justify-center">
                <HomeIcon size={24} color="#6B7280" />
              </View>
              <View style={{ flex: 1 }}>
                <ThemedText className="text-gray-900 font-bold text-lg mb-1">
                  {propertyProgress.propertyTitle}
                </ThemedText>
                <View className="flex-row items-center mb-2">
                  <MapPinIcon size={16} color="#6B7280" />
                  <ThemedText className="text-gray-600 text-sm ml-1">
                    {propertyProgress.propertyLocation}
                  </ThemedText>
                </View>
                <View 
                  className="px-3 py-1 rounded-full self-start"
                  style={{ backgroundColor: '#1E5BF2' + '20' }}
                >
                  <ThemedText 
                    className="text-xs font-medium"
                    style={{ color: '#1E5BF2' }}
                  >
                    For Sale
                  </ThemedText>
                </View>
              </View>
            </View>

            {/* Progress Overview */}
            <View className="bg-gray-50 rounded-xl p-4">
              <View className="flex-row justify-between items-center mb-3">
                <ThemedText className="text-gray-900 font-semibold">Overall Progress</ThemedText>
                <ThemedText className="text-gray-900 font-bold">
                  {propertyProgress.progressPercentage}%
                </ThemedText>
              </View>
              <ProgressBar 
                value={propertyProgress.progressPercentage}
                max={100}
                height={8}
                color="#1E5BF2"
                trackColor="#E5E7EB"
                rounded={true}
              />
              <View className="flex-row justify-between">
                <View>
                  <ThemedText className="text-gray-600 text-sm">Paid</ThemedText>
                  <ThemedText className="text-gray-900 font-semibold">
                    {propertyProgress.paidAmount}
                  </ThemedText>
                </View>
                <View>
                  <ThemedText className="text-gray-600 text-sm">Remaining</ThemedText>
                  <ThemedText className="text-gray-900 font-semibold">
                    {propertyProgress.remainingAmount}
                  </ThemedText>
                </View>
                <View>
                  <ThemedText className="text-gray-600 text-sm">Total</ThemedText>
                  <ThemedText className="text-gray-900 font-semibold">
                    {propertyProgress.totalAmount}
                  </ThemedText>
                </View>
              </View>
            </View>
          </View>

          {/* Tab Navigation */}
          <View className="flex-row bg-gray-100 rounded-xl p-1 mb-6">
            {(['overview', 'installments', 'schedule'] as const).map((tab) => (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                className={`py-3 rounded-lg items-center ${
                  activeTab === tab ? 'bg-white' : ''
                }`}
                style={{
                  flex: 1,
                  ...(activeTab === tab ? {
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: 0.05,
                    shadowRadius: 2,
                    elevation: 1
                  } : {})
                }}
                activeOpacity={0.8}
              >
                <ThemedText className={`text-sm font-medium ${
                  activeTab === tab ? 'text-gray-900' : 'text-gray-600'
                }`}>
                  {tab === 'overview' ? 'Overview' : tab === 'installments' ? 'Installments' : 'Schedule'}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </View>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <View>
              {/* Payment Summary */}
              <View className="bg-white rounded-2xl p-5 mb-6 border border-gray-100">
                <ThemedText className="text-gray-900 font-semibold text-lg mb-4">Payment Summary</ThemedText>
                
                <View className="gap-3">
                  <View className="flex-row justify-between items-center">
                    <ThemedText className="text-gray-600">Installments Completed</ThemedText>
                    <ThemedText className="text-gray-900 font-semibold">
                      {propertyProgress.completedInstallments} of {propertyProgress.totalInstallments}
                    </ThemedText>
                  </View>
                  
                  <View className="flex-row justify-between items-center">
                    <ThemedText className="text-gray-600">Payment Schedule</ThemedText>
                    <ThemedText className="text-gray-900 font-semibold capitalize">
                      {propertyProgress.paymentSchedule}
                    </ThemedText>
                  </View>
                  
                  <View className="flex-row justify-between items-center">
                    <ThemedText className="text-gray-600">Next Payment</ThemedText>
                    <ThemedText className="text-gray-900 font-semibold">
                      {propertyProgress.nextPaymentAmount}
                    </ThemedText>
                  </View>
                  
                  <View className="flex-row justify-between items-center">
                    <ThemedText className="text-gray-600">Due Date</ThemedText>
                    <ThemedText className="text-gray-900 font-semibold">
                      {formatDate(propertyProgress.nextPaymentDate)}
                    </ThemedText>
                  </View>
                  
                  <View className="flex-row justify-between items-center">
                    <ThemedText className="text-gray-600">Start Date</ThemedText>
                    <ThemedText className="text-gray-900 font-semibold">
                      {formatDate(propertyProgress.startDate)}
                    </ThemedText>
                  </View>
                  
                  <View className="flex-row justify-between items-center">
                    <ThemedText className="text-gray-600">Estimated Completion</ThemedText>
                    <ThemedText className="text-gray-900 font-semibold">
                      {formatDate(propertyProgress.estimatedCompletionDate)}
                    </ThemedText>
                  </View>
                </View>
              </View>

              {/* Quick Stats */}
              <View className="flex-row" style={{ gap: 12 }}>
                <View style={{ flex: 1 }} className="bg-green-50 rounded-2xl p-4 border border-green-100">
                  <View className="flex-row items-center mb-2">
                    <CurrencyDollarIcon size={20} color="#10B981" />
                    <ThemedText className="text-green-800 font-semibold ml-2">Total Paid</ThemedText>
                  </View>
                  <ThemedText className="text-green-600 text-xl font-bold">
                    {propertyProgress.paidAmount}
                  </ThemedText>
                </View>
                
                <View style={{ flex: 1 }} className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
                  <View className="flex-row items-center mb-2">
                    <CalendarIcon size={20} color="#1E5BF2" />
                    <ThemedText className="text-blue-800 font-semibold ml-2">Remaining</ThemedText>
                  </View>
                  <ThemedText className="text-blue-600 text-xl font-bold">
                    {propertyProgress.totalInstallments - propertyProgress.completedInstallments}
                  </ThemedText>
                </View>
              </View>
            </View>
          )}

          {activeTab === 'installments' && (
            <View>
              <ThemedText className="text-gray-900 font-semibold text-lg mb-4">All Installments</ThemedText>
              {installments.map((installment) => (
                <InstallmentCard key={installment.id} installment={installment} />
              ))}
            </View>
          )}

          {activeTab === 'schedule' && (
            <View>
              <View className="bg-white rounded-2xl p-5 mb-6 border border-gray-100">
                <ThemedText className="text-gray-900 font-semibold text-lg mb-4">Payment Schedule</ThemedText>
                
                <View className="gap-4">
                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center">
                      <ClockIcon size={20} color="#6B7280" />
                      <ThemedText className="text-gray-700 ml-2">Payment Frequency</ThemedText>
                    </View>
                    <ThemedText className="text-gray-900 font-semibold capitalize">
                      {propertyProgress.paymentSchedule}
                    </ThemedText>
                  </View>
                  
                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center">
                      <CalendarIcon size={20} color="#6B7280" />
                      <ThemedText className="text-gray-700 ml-2">Next Payment Date</ThemedText>
                    </View>
                    <ThemedText className="text-gray-900 font-semibold">
                      {formatDate(propertyProgress.nextPaymentDate)}
                    </ThemedText>
                  </View>
                  
                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center">
                      <CurrencyDollarIcon size={20} color="#6B7280" />
                      <ThemedText className="text-gray-700 ml-2">Installment Amount</ThemedText>
                    </View>
                    <ThemedText className="text-gray-900 font-semibold">
                      {propertyProgress.nextPaymentAmount}
                    </ThemedText>
                  </View>
                </View>
              </View>

              {/* Timeline */}
              <View className="bg-white rounded-2xl p-5 border border-gray-100">
                <ThemedText className="text-gray-900 font-semibold text-lg mb-4">Payment Timeline</ThemedText>
                
                <View className="gap-3">
                  {installments.slice(0, 8).map((installment, index) => (
                    <View key={installment.id} className="flex-row items-center">
                      <View className="w-4 h-4 rounded-full mr-4 items-center justify-center"
                        style={{ 
                          backgroundColor: installment.status === 'paid' ? '#10B981' : '#E5E7EB'
                        }}
                      >
                        {installment.status === 'paid' && (
                          <View className="w-2 h-2 rounded-full bg-white" />
                        )}
                      </View>
                      <View style={{ flex: 1 }}>
                        <View className="flex-row justify-between items-center">
                          <ThemedText className="text-gray-900 font-medium">
                            Installment {installment.installmentNumber}
                          </ThemedText>
                          <ThemedText className="text-gray-900 font-semibold">
                            {installment.amount}
                          </ThemedText>
                        </View>
                        <ThemedText className="text-gray-600 text-sm">
                          Due: {formatDate(installment.dueDate)}
                          {installment.status === 'paid' && ` • Paid: ${formatDate(installment.paidDate!)}`}
                        </ThemedText>
                      </View>
                    </View>
                  ))}
                </View>
                
                {installments.length > 8 && (
                  <TouchableOpacity className="mt-4 py-2">
                    <ThemedText className="text-blue-600 text-center font-medium">
                      View All {installments.length} Installments
                    </ThemedText>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </AppView>
  )
}
