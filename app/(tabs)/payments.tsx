import { FadeIn } from '@/components/Animation';
import { AppHeader } from '@/components/Appheader';
import { AppView } from '@/components/AppView';
import { ThemedText } from '@/components/ui/ThemedText';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, RefreshControl, TouchableOpacity, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import {
  ArrowDownIcon,
  ArrowTrendingUpIcon,
  ArrowUpIcon,
  CalendarIcon,
  ChartBarIcon,
  ClockIcon,
  CreditCardIcon,
  HomeIcon,
  MapPinIcon
} from 'react-native-heroicons/outline';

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
}

interface PaymentProgress {
  propertyId: string;
  propertyTitle: string;
  propertyImage: string;
  totalAmount: string;
  paidAmount: string;
  remainingAmount: string;
  progressPercentage: number;
  nextPaymentDate: string;
  nextPaymentAmount: string;
  paymentSchedule: 'daily' | 'weekly' | 'monthly';
  status: 'active' | 'completed' | 'overdue';
  propertyType: 'rent' | 'sell' | 'booking';
  currentInstallment: number;
  totalInstallments: number;
}

export default function PaymentsScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'transactions' | 'progress'>('transactions');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    if (activeTab !== 'transactions') return;
    try {
      setRefreshing(true);
      // TODO: replace with real fetch
      await new Promise((res) => setTimeout(res, 800));
    } finally {
      setRefreshing(false);
    }
  };

  const handleNotificationPress = () => {
    console.log('Notification pressed');
  };

  const handleProfilePress = () => {
    console.log('Profile pressed');
  };

  // Sample transaction data
  const transactions: Transaction[] = [
    {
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
      remainingAmount: 'GHS 84,000'
    },
    {
      id: '2',
      propertyId: '1',
      propertyTitle: '3-Bedroom House',
      propertyLocation: 'East Legon, Accra',
      propertyImage: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      amount: 'GHS 6,000',
      status: 'completed',
      type: 'installment',
      method: 'bank',
      date: '2024-12-01',
      description: 'Monthly installment payment',
      reference: 'TXN001235',
      propertyType: 'sell',
      installmentNumber: 1,
      totalInstallments: 14,
      remainingAmount: 'GHS 78,000'
    },
    {
      id: '3',
      propertyId: '1',
      propertyTitle: '3-Bedroom House',
      propertyLocation: 'East Legon, Accra',
      propertyImage: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      amount: 'GHS 6,000',
      status: 'scheduled',
      type: 'installment',
      method: 'momo',
      date: '2025-01-01',
      description: 'Upcoming monthly payment',
      reference: 'TXN001236',
      propertyType: 'sell',
      installmentNumber: 2,
      totalInstallments: 14,
      remainingAmount: 'GHS 78,000'
    },
    {
      id: '4',
      propertyId: '2',
      propertyTitle: '2-Bedroom Apartment',
      propertyLocation: 'Spintex, Accra',
      propertyImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      amount: 'GHS 25,500',
      status: 'completed',
      type: 'deposit',
      method: 'card',
      date: '2024-10-20',
      description: 'Initial deposit payment',
      reference: 'TXN001237',
      propertyType: 'rent',
      remainingAmount: 'GHS 59,500'
    },
    {
      id: '5',
      propertyId: '2',
      propertyTitle: '2-Bedroom Apartment',
      propertyLocation: 'Spintex, Accra',
      propertyImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      amount: 'GHS 50',
      status: 'completed',
      type: 'late_fee',
      method: 'momo',
      date: '2024-11-25',
      description: 'Late payment fee',
      reference: 'TXN001238',
      propertyType: 'rent',
      remainingAmount: 'GHS 59,450'
    },
    {
      id: '6',
      propertyId: '3',
      propertyTitle: 'Luxury Villa',
      propertyLocation: 'Airport Residential, Accra',
      propertyImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80',
      amount: 'GHS 5,000',
      status: 'completed',
      type: 'deposit',
      method: 'momo',
      date: '2024-12-10',
      description: 'Property viewing booking fee',
      reference: 'TXN001239',
      propertyType: 'booking',
      remainingAmount: 'GHS 0'
    }
  ];

  // Sample payment progress data
  const paymentProgress: PaymentProgress[] = [
    {
      propertyId: '1',
      propertyTitle: '3-Bedroom House',
      propertyImage: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      totalAmount: 'GHS 120,000',
      paidAmount: 'GHS 42,000',
      remainingAmount: 'GHS 78,000',
      progressPercentage: 35,
      nextPaymentDate: '2025-01-01',
      nextPaymentAmount: 'GHS 6,000',
      paymentSchedule: 'monthly',
      status: 'active',
      propertyType: 'sell',
      currentInstallment: 2,
      totalInstallments: 14
    },
    {
      propertyId: '2',
      propertyTitle: '2-Bedroom Apartment',
      propertyImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      totalAmount: 'GHS 85,000',
      paidAmount: 'GHS 25,550',
      remainingAmount: 'GHS 59,450',
      progressPercentage: 30,
      nextPaymentDate: '2024-12-20',
      nextPaymentAmount: 'GHS 2,500',
      paymentSchedule: 'weekly',
      status: 'overdue',
      propertyType: 'rent',
      currentInstallment: 8,
      totalInstallments: 24
    }
  ];

  const getStatusColor = (status: PaymentStatus) => {
    switch (status) {
      case 'completed':
        return '#10B981';
      case 'pending':
        return '#F59E0B';
      case 'failed':
        return '#EF4444';
      case 'scheduled':
        return '#8B5CF6';
      default:
        return '#6B7280';
    }
  };

  const getStatusIcon = (status: PaymentStatus) => {
    switch (status) {
      case 'completed':
        return <ArrowDownIcon size={16} color="#10B981" />;
      case 'pending':
        return <ClockIcon size={16} color="#F59E0B" />;
      case 'failed':
        return <ArrowUpIcon size={16} color="#EF4444" />;
      case 'scheduled':
        return <CalendarIcon size={16} color="#8B5CF6" />;
      default:
        return <ClockIcon size={16} color="#6B7280" />;
    }
  };

  const getMethodIcon = (method: PaymentMethod) => {
    switch (method) {
      case 'momo':
        return <CreditCardIcon size={16} color="#10B981" />;
      case 'bank':
        return <CreditCardIcon size={16} color="#1E5BF2" />;
      case 'card':
        return <CreditCardIcon size={16} color="#8B5CF6" />;
      default:
        return <CreditCardIcon size={16} color="#6B7280" />;
    }
  };

  const getMethodName = (method: PaymentMethod) => {
    switch (method) {
      case 'momo':
        return 'Mobile Money';
      case 'bank':
        return 'Bank Transfer';
      case 'card':
        return 'Card Payment';
      default:
        return 'Unknown';
    }
  };

  const getTypeName = (type: PaymentType) => {
    switch (type) {
      case 'deposit':
        return 'Initial Deposit';
      case 'installment':
        return 'Installment';
      case 'late_fee':
        return 'Late Fee';
      case 'refund':
        return 'Refund';
      default:
        return 'Payment';
    }
  };

  const getProgressStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return '#10B981';
      case 'completed':
        return '#1E5BF2';
      case 'overdue':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  const getPropertyTypeColor = (type: 'rent' | 'sell' | 'booking') => {
    switch (type) {
      case 'sell':
        return '#1E5BF2';
      case 'rent':
        return '#10B981';
      case 'booking':
        return '#8B5CF6';
      default:
        return '#6B7280';
    }
  };

  const getPropertyTypeName = (type: 'rent' | 'sell' | 'booking') => {
    switch (type) {
      case 'sell':
        return 'For Sale';
      case 'rent':
        return 'For Rent';
      case 'booking':
        return 'Booking';
      default:
        return 'Unknown';
    }
  };

  const TransactionCard = ({ transaction }: { transaction: Transaction }) => (
    <TouchableOpacity 
      className="bg-white rounded-2xl p-4 border border-gray-100 mb-3"
      activeOpacity={0.8}
      onPress={() => router.push({
        pathname: '/(others)/payments/[details]',
        params: { details: transaction.id }
      })}
    >
      <View className="flex-row items-start">
        <Image 
          source={{ uri: transaction.propertyImage }}
          className="w-16 h-16 rounded-xl mr-4"
          resizeMode="cover"
        />
        <View className="flex-1">
          <View className="flex-row items-center justify-between mb-1">
            <View className="flex-1">
              <ThemedText className="text-gray-800 font-semibold text-base">
                {transaction.propertyTitle}
              </ThemedText>
              <View className="flex-row items-center mt-1">
                <View 
                  className="px-2 py-1 rounded-full mr-2"
                  style={{ backgroundColor: getPropertyTypeColor(transaction.propertyType) + '20' }}
                >
                  <ThemedText 
                    className="text-xs font-medium"
                    style={{ color: getPropertyTypeColor(transaction.propertyType) }}
                  >
                    {getPropertyTypeName(transaction.propertyType)}
                  </ThemedText>
                </View>
                {transaction.installmentNumber && (
                  <View className="px-2 py-1 rounded-full bg-blue-100">
                    <ThemedText className="text-blue-600 text-xs font-medium">
                      {transaction.installmentNumber}/{transaction.totalInstallments}
                    </ThemedText>
                  </View>
                )}
              </View>
            </View>
            <ThemedText 
              className="text-lg font-bold"
              style={{ color: getStatusColor(transaction.status) }}
            >
              {transaction.amount}
            </ThemedText>
          </View>
          <View className="flex-row items-center mb-2">
            <MapPinIcon size={14} color="#6B7280" />
            <ThemedText className="text-gray-500 text-sm ml-1">
              {transaction.propertyLocation}
            </ThemedText>
          </View>
          <View className="flex-row items-center justify-between mb-2">
            <View className="flex-row items-center">
              {getStatusIcon(transaction.status)}
              <ThemedText 
                className="text-sm font-medium ml-1"
                style={{ color: getStatusColor(transaction.status) }}
              >
                {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
              </ThemedText>
            </View>
            <View className="flex-row items-center">
              {getMethodIcon(transaction.method)}
              <ThemedText className="text-gray-500 text-sm ml-1">
                {getMethodName(transaction.method)}
              </ThemedText>
            </View>
          </View>
          {transaction.remainingAmount && (
            <View className="bg-gray-50 rounded-lg p-2 mb-2">
              <ThemedText className="text-gray-600 text-xs">
                Remaining: <ThemedText className="font-semibold">{transaction.remainingAmount}</ThemedText>
              </ThemedText>
            </View>
          )}
          <ThemedText className="text-gray-600 text-sm">
            {getTypeName(transaction.type)} • {transaction.date}
          </ThemedText>
          <ThemedText className="text-gray-400 text-xs mt-1">
            Ref: {transaction.reference}
          </ThemedText>
        </View>
      </View>
    </TouchableOpacity>
  );

  const ProgressCard = ({ progress }: { progress: PaymentProgress }) => (
    <TouchableOpacity 
      className="bg-white rounded-2xl p-4 border border-gray-100 mb-4"
      activeOpacity={0.8}
      onPress={() => router.push({
        pathname: '/(others)/payments/installment',
        params: { propertyId: progress.propertyId }
      })}
    >
      <View className="flex-row items-start mb-4">
        <Image 
          source={{ uri: progress.propertyImage }}
          className="w-20 h-20 rounded-xl mr-4"
          resizeMode="cover"
        />
        <View className="flex-1">
          <ThemedText className="text-gray-800 font-semibold text-lg mb-1">
            {progress.propertyTitle}
          </ThemedText>
          <View className="flex-row items-center mb-2">
            <View 
              className="px-2 py-1 rounded-full mr-2"
              style={{ backgroundColor: getPropertyTypeColor(progress.propertyType) + '20' }}
            >
              <ThemedText 
                className="text-xs font-medium"
                style={{ color: getPropertyTypeColor(progress.propertyType) }}
              >
                {getPropertyTypeName(progress.propertyType)}
              </ThemedText>
            </View>
            <View 
              className="px-2 py-1 rounded-full mr-2"
              style={{ backgroundColor: getProgressStatusColor(progress.status) + '20' }}
            >
              <ThemedText 
                className="text-xs font-medium"
                style={{ color: getProgressStatusColor(progress.status) }}
              >
                {progress.status.charAt(0).toUpperCase() + progress.status.slice(1)}
              </ThemedText>
            </View>
            <View className="px-2 py-1 rounded-full bg-blue-100">
              <ThemedText className="text-blue-600 text-xs font-medium">
                {progress.currentInstallment}/{progress.totalInstallments}
              </ThemedText>
            </View>
          </View>
        </View>
      </View>

      {/* Progress Bar */}
      <View className="mb-4">
        <View className="flex-row justify-between items-center mb-2">
          <ThemedText className="text-gray-600 text-sm">Payment Progress</ThemedText>
          <ThemedText className="text-gray-800 font-semibold text-sm">
            {progress.progressPercentage}%
          </ThemedText>
        </View>
        <View className="w-full bg-gray-200 rounded-full h-3">
          <View 
            className="bg-primary-100 h-3 rounded-full"
            style={{ width: `${progress.progressPercentage}%` }}
          />
        </View>
      </View>

      {/* Payment Details */}
      <View className="flex-row justify-between items-center mb-3">
        <View>
          <ThemedText className="text-gray-500 text-sm">Paid</ThemedText>
          <ThemedText className="text-gray-800 font-semibold">{progress.paidAmount}</ThemedText>
        </View>
        <View>
          <ThemedText className="text-gray-500 text-sm">Remaining</ThemedText>
          <ThemedText className="text-gray-800 font-semibold">{progress.remainingAmount}</ThemedText>
        </View>
        <View>
          <ThemedText className="text-gray-500 text-sm">Total</ThemedText>
          <ThemedText className="text-gray-800 font-semibold">{progress.totalAmount}</ThemedText>
        </View>
      </View>

      {/* Next Payment */}
      <View className="bg-gray-50 rounded-xl p-3">
        <View className="flex-row items-center justify-between">
          <View>
            <ThemedText className="text-gray-600 text-sm">Next Payment</ThemedText>
            <ThemedText className="text-gray-800 font-semibold">{progress.nextPaymentAmount}</ThemedText>
          </View>
          <View className="items-end">
            <ThemedText className="text-gray-600 text-sm">Due Date</ThemedText>
            <ThemedText className="text-gray-800 font-semibold">{progress.nextPaymentDate}</ThemedText>
          </View>
        </View>
        <ThemedText className="text-gray-500 text-xs mt-2">
          {progress.paymentSchedule.charAt(0).toUpperCase() + progress.paymentSchedule.slice(1)} payments
        </ThemedText>
      </View>
    </TouchableOpacity>
  );

  return (
    <AppView useSafeArea backgroundColor="#ffffff" avoidKeyboard  withPadding={false} className="flex-1" centered={false}>
      {/* Fixed Header */}
    <AppHeader/>

      {/* Tab Navigation */}
      <View className="flex-row bg-white border-b border-gray-100">
        {(['transactions', 'progress'] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            className={`flex-1 py-4 items-center ${
              activeTab === tab 
                ? 'border-b-2 border-primary-100' 
                : 'border-b-2 border-transparent'
            }`}
            activeOpacity={0.8}
          >
            <ThemedText className={`text-sm font-medium ${
              activeTab === tab ? 'text-primary-100' : 'text-gray-500'
            }`}>
              {tab === 'transactions' ? 'Transaction History' : 'Payment Progress'}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <ScrollView
       className="flex-1 " showsVerticalScrollIndicator={false}
       contentContainerStyle={{ flexGrow: 1, paddingBottom: 120}}
       style={{ flex: 1 }}
       keyboardShouldPersistTaps="handled"
       refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
      >
        <FadeIn duration={600}>
          <View className="px-6 py-4">
            {activeTab === 'transactions' ? (
              <>
                {/* Summary Cards */}
                <View className="flex-row mb-6" style={{ gap: 12 }}>
                  <View className="flex-1 bg-green-50 rounded-2xl p-4 border border-green-100">
                    <View className="flex-row items-center mb-2">
                      <ArrowTrendingUpIcon size={20} color="#10B981" />
                      <ThemedText className="text-green-800 font-semibold ml-2">Total Paid</ThemedText>
                    </View>
                    <ThemedText className="text-green-600 text-xl font-bold">GHS 67,550</ThemedText>
                  </View>
                  <View className="flex-1 bg-blue-50 rounded-2xl p-4 border border-blue-100">
                    <View className="flex-row items-center mb-2">
                      <ChartBarIcon size={20} color="#1E5BF2" />
                      <ThemedText className="text-blue-800 font-semibold ml-2">Properties</ThemedText>
                    </View>
                    <ThemedText className="text-blue-600 text-xl font-bold">2 Active</ThemedText>
                  </View>
                </View>

                {/* Recent Transactions */}
                <View className="mb-4">
                  <ThemedText className="text-gray-800 font-semibold text-lg mb-3">Recent Transactions</ThemedText>
                  {transactions.map((transaction) => (
                    <TransactionCard key={transaction.id} transaction={transaction} />
                  ))}
                </View>
              </>
            ) : (
              <>
                {/* Payment Progress Summary */}
                <View className="bg-primary-50 rounded-2xl p-4 mb-6 border border-primary-100">
                  <View className="flex-row items-center mb-3">
                    <HomeIcon size={24} color="#1E5BF2" />
                    <ThemedText className="text-primary-800 font-semibold ml-2">Active Properties</ThemedText>
                  </View>
                  <ThemedText className="text-primary-700 text-sm">
                    Track your payment progress across all active properties
                  </ThemedText>
                </View>

                {/* Payment Progress Cards */}
                <View className="mb-4">
                  <ThemedText className="text-gray-800 font-semibold text-lg mb-3">Payment Progress</ThemedText>
                  {paymentProgress.map((progress) => (
                    <ProgressCard key={progress.propertyId} progress={progress} />
                  ))}
                </View>
              </>
            )}

            {/* Bottom Spacing */}
            <View className="h-24" />
          </View>
        </FadeIn>
      </ScrollView>
    </AppView>
  );
}


