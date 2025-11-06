import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import { BottomSheet } from '@/components/ui/BottomSheet'
import { ThemedText } from '@/components/ui/ThemedText'
import { useToast } from '@/context/ToastContext'
import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Dimensions, ScrollView, TouchableOpacity, View } from 'react-native'
import { RefreshControl } from 'react-native-gesture-handler'
import {
    ArrowDownTrayIcon,
    ArrowLeftIcon,
    ArrowUpTrayIcon,
    BanknotesIcon,
    CalendarIcon,
    ChartBarIcon,
    CreditCardIcon,
    CurrencyDollarIcon,
    DevicePhoneMobileIcon,
    EyeIcon,
    HomeIcon,
    MapPinIcon,
    StarIcon,
    WalletIcon
} from 'react-native-heroicons/outline'

const { width } = Dimensions.get('window')

interface Transaction {
  id: string
  type: 'income' | 'expense'
  category: 'sale' | 'rent' | 'booking' | 'transfer' | 'withdrawal'
  amount: string
  description: string
  date: string
  status: 'completed' | 'pending' | 'failed'
  propertyTitle?: string
  propertyLocation?: string
  paymentMethod?: 'momo' | 'bank' | 'card'
  recipient?: string
}

interface WalletBalance {
  total: string
  available: string
  pending: string
  sales: string
  rent: string
  booking: string
}

export default function WalletScreen() {
  const router = useRouter()
  const { showToast } = useToast()
  const [activeTab, setActiveTab] = useState<'overview' | 'transactions' | 'transfer'>('overview')
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null)
  const [showTransferSheet, setShowTransferSheet] = useState(false)

  // Mock wallet data
  const walletBalance: WalletBalance = {
    total: '₵2,450,000',
    available: '₵2,100,000',
    pending: '₵350,000',
    sales: '₵1,800,000',
    rent: '₵450,000',
    booking: '₵200,000'
  }

  const transactions: Transaction[] = [
    {
      id: '1',
      type: 'income',
      category: 'sale',
      amount: '₵2,500,000',
      description: 'Property Sale - Luxury Villa',
      date: '2024-12-20',
      status: 'completed',
      propertyTitle: 'Luxury Villa',
      propertyLocation: 'East Legon, Accra',
      paymentMethod: 'bank'
    },
    {
      id: '2',
      type: 'income',
      category: 'rent',
      amount: '₵15,000',
      description: 'Monthly Rent - Executive Mansion',
      date: '2024-12-15',
      status: 'completed',
      propertyTitle: 'Executive Mansion',
      propertyLocation: 'Cantonments, Accra',
      paymentMethod: 'momo'
    },
    {
      id: '3',
      type: 'income',
      category: 'booking',
      amount: '₵3,500',
      description: 'Event Hall Booking',
      date: '2024-12-18',
      status: 'completed',
      propertyTitle: 'Event Hall',
      propertyLocation: 'Osu, Accra',
      paymentMethod: 'card'
    },
    {
      id: '4',
      type: 'expense',
      category: 'transfer',
      amount: '₵50,000',
      description: 'Transfer to Mobile Money',
      date: '2024-12-19',
      status: 'completed',
      paymentMethod: 'momo',
      recipient: '+233 24 123 4567'
    },
    {
      id: '5',
      type: 'income',
      category: 'rent',
      amount: '₵8,500',
      description: 'Monthly Rent - Garden Villa',
      date: '2024-12-10',
      status: 'completed',
      propertyTitle: 'Garden Villa',
      propertyLocation: 'Labone, Accra',
      paymentMethod: 'bank'
    },
    {
      id: '6',
      type: 'income',
      category: 'booking',
      amount: '₵2,000',
      description: 'Conference Center Booking',
      date: '2024-12-12',
      status: 'pending',
      propertyTitle: 'Conference Center',
      propertyLocation: 'Airport City, Accra',
      paymentMethod: 'card'
    }
  ]

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'sale': return '#1E5BF2'
      case 'rent': return '#059669'
      case 'booking': return '#8B5CF6'
      case 'transfer': return '#F59E0B'
      case 'withdrawal': return '#EF4444'
      default: return '#6B7280'
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'sale': return <HomeIcon size={16} color={getCategoryColor(category)} />
      case 'rent': return <CalendarIcon size={16} color={getCategoryColor(category)} />
      case 'booking': return <StarIcon size={16} color={getCategoryColor(category)} />
      case 'transfer': return <ArrowUpTrayIcon size={16} color={getCategoryColor(category)} />
      case 'withdrawal': return <ArrowDownTrayIcon size={16} color={getCategoryColor(category)} />
      default: return <CurrencyDollarIcon size={16} color={getCategoryColor(category)} />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return '#10B981'
      case 'pending': return '#F59E0B'
      case 'failed': return '#EF4444'
      default: return '#6B7280'
    }
  }

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'momo': return <DevicePhoneMobileIcon size={16} color="#6B7280" />
      case 'bank': return <BanknotesIcon size={16} color="#6B7280" />
      case 'card': return <CreditCardIcon size={16} color="#6B7280" />
      default: return <CurrencyDollarIcon size={16} color="#6B7280" />
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const handleTransferMoney = () => {
    setShowTransferSheet(true)
  }

  const handleViewTransaction = (transaction: Transaction) => {
    setSelectedTransaction(transaction)
  }

  const BalanceCard = ({ title, amount, subtitle, color = '#1E5BF2', icon = null }: { 
    title: string, 
    amount: string, 
    subtitle: string, 
    color?: string,
    icon?: React.ReactNode
  }) => (
    <View className="bg-white rounded-2xl p-4 border border-gray-100 relative" style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2, height: 120 }}>
      <View className="flex-row items-center justify-between mb-2">
        <ThemedText className="text-gray-600 text-xs font-medium flex-1 pr-2">{title}</ThemedText>
        {icon ? (
          <View className="w-8 h-8 rounded-full items-center justify-center absolute -top-1 -right-1" style={{ backgroundColor: color, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 4 }}>
            {icon}
          </View>
        ) : (
          <View className="w-8 h-8 rounded-full items-center justify-center" style={{ backgroundColor: color + '20' }}>
            <WalletIcon size={16} color={color} />
          </View>
        )}
      </View>
      <ThemedText className="text-gray-900 font-bold text-lg mb-1">{amount}</ThemedText>
      <ThemedText className="text-gray-500 text-xs">{subtitle}</ThemedText>
    </View>
  )

  const TransactionCard = ({ transaction }: { transaction: Transaction }) => (
    <TouchableOpacity
      onPress={() => handleViewTransaction(transaction)}
      className="bg-white rounded-xl p-4 mb-3 border border-gray-100"
      style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 1, elevation: 1 }}
      activeOpacity={0.8}
    >
      <View className="flex-row items-center justify-between mb-2">
        <View className="flex-row items-center flex-1">
          <View className="w-10 h-10 rounded-full items-center justify-center mr-3" style={{ backgroundColor: getCategoryColor(transaction.category) + '20' }}>
            {getCategoryIcon(transaction.category)}
          </View>
          <View className="flex-1">
            <ThemedText className="text-gray-900 font-semibold text-sm">{transaction.description}</ThemedText>
            <ThemedText className="text-gray-600 text-xs">{formatDate(transaction.date)}</ThemedText>
          </View>
        </View>
        <View className="items-end">
          <ThemedText className={`font-bold text-sm ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
            {transaction.type === 'income' ? '+' : '-'}{transaction.amount}
          </ThemedText>
          <View className="flex-row items-center">
            <View className="w-2 h-2 rounded-full mr-1" style={{ backgroundColor: getStatusColor(transaction.status) }} />
            <ThemedText className="text-gray-500 text-xs capitalize">{transaction.status}</ThemedText>
          </View>
        </View>
      </View>
      
      {transaction.propertyTitle && (
        <View className="flex-row items-center mt-2">
          <MapPinIcon size={12} color="#6B7280" />
          <ThemedText className="text-gray-600 text-xs ml-1">{transaction.propertyLocation}</ThemedText>
        </View>
      )}
      
      {transaction.paymentMethod && (
        <View className="flex-row items-center mt-1">
          {getPaymentMethodIcon(transaction.paymentMethod)}
          <ThemedText className="text-gray-600 text-xs ml-1 capitalize">{transaction.paymentMethod}</ThemedText>
        </View>
      )}
    </TouchableOpacity>
  )

  const TransactionDetailBottomSheet = ({ transaction, onClose }: { transaction: Transaction, onClose: () => void }) => (
    <BottomSheet
      visible={true}
      onClose={onClose}
      height={0.7}
      snapPoints={["70%"]}
      title="Transaction Details"
    >
      <ScrollView 
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View className="px-4 py-4">
          {/* Transaction Header */}
          <View className="items-center mb-6">
            <View className="w-16 h-16 rounded-full items-center justify-center mb-3" style={{ backgroundColor: getCategoryColor(transaction.category) + '20' }}>
              {getCategoryIcon(transaction.category)}
            </View>
            <ThemedText className="text-gray-900 font-bold text-lg">{transaction.description}</ThemedText>
            <ThemedText className={`font-bold text-2xl ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
              {transaction.type === 'income' ? '+' : '-'}{transaction.amount}
            </ThemedText>
          </View>

          {/* Transaction Details */}
          <View className="mb-6">
            <ThemedText className="text-gray-900 font-semibold mb-4">Transaction Details</ThemedText>
            <View className="bg-gray-50 rounded-xl p-4">
              <View className="flex-row justify-between items-center mb-2">
                <ThemedText className="text-gray-700">Date</ThemedText>
                <ThemedText className="text-gray-900 font-medium">{formatDate(transaction.date)}</ThemedText>
              </View>
              <View className="flex-row justify-between items-center mb-2">
                <ThemedText className="text-gray-700">Status</ThemedText>
                <View className="flex-row items-center">
                  <View className="w-2 h-2 rounded-full mr-1" style={{ backgroundColor: getStatusColor(transaction.status) }} />
                  <ThemedText className="text-gray-900 font-medium capitalize">{transaction.status}</ThemedText>
                </View>
              </View>
              <View className="flex-row justify-between items-center mb-2">
                <ThemedText className="text-gray-700">Type</ThemedText>
                <ThemedText className="text-gray-900 font-medium capitalize">{transaction.category}</ThemedText>
              </View>
              {transaction.paymentMethod && (
                <View className="flex-row justify-between items-center">
                  <ThemedText className="text-gray-700">Payment Method</ThemedText>
                  <View className="flex-row items-center">
                    {getPaymentMethodIcon(transaction.paymentMethod)}
                    <ThemedText className="text-gray-900 font-medium ml-1 capitalize">{transaction.paymentMethod}</ThemedText>
                  </View>
                </View>
              )}
            </View>
          </View>

          {/* Property Details */}
          {transaction.propertyTitle && (
            <View className="mb-6">
              <ThemedText className="text-gray-900 font-semibold mb-4">Property Details</ThemedText>
              <View className="bg-gray-50 rounded-xl p-4">
                <View className="flex-row justify-between items-center mb-2">
                  <ThemedText className="text-gray-700">Property</ThemedText>
                  <ThemedText className="text-gray-900 font-medium">{transaction.propertyTitle}</ThemedText>
                </View>
                <View className="flex-row justify-between items-center">
                  <ThemedText className="text-gray-700">Location</ThemedText>
                  <ThemedText className="text-gray-900 font-medium">{transaction.propertyLocation}</ThemedText>
                </View>
              </View>
            </View>
          )}

          {/* Transfer Details */}
          {transaction.recipient && (
            <View className="mb-6">
              <ThemedText className="text-gray-900 font-semibold mb-4">Transfer Details</ThemedText>
              <View className="bg-gray-50 rounded-xl p-4">
                <View className="flex-row justify-between items-center">
                  <ThemedText className="text-gray-700">Recipient</ThemedText>
                  <ThemedText className="text-gray-900 font-medium">{transaction.recipient}</ThemedText>
                </View>
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </BottomSheet>
  )

  const TransferBottomSheet = ({ onClose }: { onClose: () => void }) => (
    <BottomSheet
      visible={true}
      onClose={onClose}
      height={0.8}
      snapPoints={["80%"]}
      title="Transfer Money"
    >
      <ScrollView 
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View className="px-4 py-4">
          <ThemedText className="text-gray-600 text-sm mb-6">
            Transfer money from your wallet to mobile money, bank account, or other payment methods.
          </ThemedText>

          {/* Available Balance */}
          <View className="bg-blue-50 rounded-xl p-4 mb-6 border border-blue-100">
            <ThemedText className="text-blue-800 font-semibold mb-1">Available Balance</ThemedText>
            <ThemedText className="text-blue-900 font-bold text-xl">{walletBalance.available}</ThemedText>
          </View>

          {/* Transfer Options */}
          <View className="mb-6">
            <ThemedText className="text-gray-900 font-semibold mb-4">Transfer To</ThemedText>
            
            <TouchableOpacity className="bg-white rounded-xl p-4 mb-3 border border-gray-100 flex-row items-center justify-between" activeOpacity={0.8}>
              <View className="flex-row items-center">
                <View className="w-12 h-12 rounded-full bg-green-100 items-center justify-center mr-3">
                  <DevicePhoneMobileIcon size={24} color="#059669" />
                </View>
                <View>
                  <ThemedText className="text-gray-900 font-semibold">Mobile Money</ThemedText>
                  <ThemedText className="text-gray-600 text-sm">Transfer to MTN, Vodafone, or AirtelTigo</ThemedText>
                </View>
              </View>
              <ArrowUpTrayIcon size={20} color="#6B7280" />
            </TouchableOpacity>

            <TouchableOpacity className="bg-white rounded-xl p-4 mb-3 border border-gray-100 flex-row items-center justify-between" activeOpacity={0.8}>
              <View className="flex-row items-center">
                <View className="w-12 h-12 rounded-full bg-blue-100 items-center justify-center mr-3">
                  <BanknotesIcon size={24} color="#1E5BF2" />
                </View>
                <View>
                  <ThemedText className="text-gray-900 font-semibold">Bank Account</ThemedText>
                  <ThemedText className="text-gray-600 text-sm">Transfer to your bank account</ThemedText>
                </View>
              </View>
              <ArrowUpTrayIcon size={20} color="#6B7280" />
            </TouchableOpacity>

            <TouchableOpacity className="bg-white rounded-xl p-4 mb-3 border border-gray-100 flex-row items-center justify-between" activeOpacity={0.8}>
              <View className="flex-row items-center">
                <View className="w-12 h-12 rounded-full bg-purple-100 items-center justify-center mr-3">
                  <CreditCardIcon size={24} color="#8B5CF6" />
                </View>
                <View>
                  <ThemedText className="text-gray-900 font-semibold">Card</ThemedText>
                  <ThemedText className="text-gray-600 text-sm">Transfer to your debit/credit card</ThemedText>
                </View>
              </View>
              <ArrowUpTrayIcon size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>

          {/* Quick Transfer Amounts */}
          <View className="mb-6">
            <ThemedText className="text-gray-900 font-semibold mb-4">Quick Transfer</ThemedText>
            <View className="flex-row flex-wrap" style={{ gap: 8 }}>
              {['₵100', '₵500', '₵1,000', '₵5,000', '₵10,000', '₵25,000'].map((amount) => (
                <TouchableOpacity
                  key={amount}
                  className="bg-gray-100 rounded-xl px-4 py-2"
                  activeOpacity={0.8}
                >
                  <ThemedText className="text-gray-700 font-medium">{amount}</ThemedText>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </BottomSheet>
  )

  const filteredTransactions = transactions.filter(t => {
    if (activeTab === 'overview') return true
    if (activeTab === 'transactions') return true
    return true
  })

  return (
    <AppView useSafeArea withPadding={false} centered={false}>
      <Header
        title="Wallet"
        leftComponent={
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeftIcon size={24} color="#000" />
          </TouchableOpacity>
        }
        className="bg-white border-b px-3 border-gray-100"
      />

      <ScrollView 
        className="flex-1" 
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={false} onRefresh={() => {}} />}
      >
        {/* Tab Navigation - Moved to Top */}
        <View className="px-6 py-4">
          <View className="flex-row bg-gray-100 rounded-xl p-1">
            {(['overview', 'transactions', 'transfer'] as const).map((tab) => (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                className={`flex-1 py-2 rounded-lg items-center ${
                  activeTab === tab ? 'bg-white' : ''
                }`}
                style={{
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
                <ThemedText className={`text-xs font-medium ${
                  activeTab === tab ? 'text-gray-900' : 'text-gray-600'
                }`}>
                  {tab === 'overview' ? 'Overview' : tab === 'transactions' ? 'Transactions' : 'Transfer'}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Balance Overview */}
        {activeTab === 'overview' && (
          <View className="px-6 py-4">
            <ThemedText className="text-gray-900 font-bold text-xl mb-4">Wallet Balance</ThemedText>
            
            {/* Main Balance */}
            <View className="rounded-2xl p-6 mb-4" style={{ backgroundColor: '#8B5CF6' }}>
              <View className="flex-row items-center justify-between mb-2">
                <ThemedText className="text-white text-sm font-medium">Total Balance</ThemedText>
                <WalletIcon size={24} color="white" />
              </View>
              <ThemedText className="text-white font-bold text-3xl mb-1">{walletBalance.total}</ThemedText>
              <ThemedText className="text-white text-sm opacity-90">Available: {walletBalance.available}</ThemedText>
            </View>

            {/* Balance Breakdown */}
            <View className="flex-row mb-4" style={{ gap: 8 }}>
              <View style={{ flex: 1 }}>
                <BalanceCard
                  title="Sales Revenue"
                  amount={walletBalance.sales}
                  subtitle="From property sales"
                  color="#1E5BF2"
                />
              </View>
              <View style={{ flex: 1 }}>
                <BalanceCard
                  title="Rental Income"
                  amount={walletBalance.rent}
                  subtitle="Monthly rent payments"
                  color="#059669"
                />
              </View>
            </View>

            <View className="flex-row mb-4" style={{ gap: 8 }}>
              <View style={{ flex: 1 }}>
                <BalanceCard
                  title="Booking Revenue"
                  amount={walletBalance.booking}
                  subtitle="Event space bookings"
                  color="#8B5CF6"
                />
              </View>
              <View style={{ flex: 1 }}>
                <BalanceCard
                  title="Total Money Transfer Out"
                  amount={walletBalance.pending}
                  subtitle="Transferred to external accounts"

                />
              </View>
            </View>

            {/* Quick Actions */}
            <View className="flex-row mb-4" style={{ gap: 8 }}>
              <TouchableOpacity
                onPress={handleTransferMoney}
                className="flex-1 bg-green-600 py-4 rounded-xl items-center"
                activeOpacity={0.8}
              >
                <View className="flex-row items-center">
                  <ArrowUpTrayIcon size={20} color="white" />
                  <ThemedText className="text-white font-semibold ml-2">Transfer Money</ThemedText>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setActiveTab('transactions')}
                className="flex-1 bg-gray-100 py-4 rounded-xl items-center"
                activeOpacity={0.8}
              >
                <View className="flex-row items-center">
                  <EyeIcon size={20} color="#6B7280" />
                  <ThemedText className="text-gray-700 font-semibold ml-2">View History</ThemedText>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Transactions List */}
        {(activeTab === 'transactions' || activeTab === 'transfer') && (
          <View className="px-6 pb-8">
            {activeTab === 'transactions' && (
              <>
                <ThemedText className="text-gray-900 font-bold text-lg mb-4">Recent Transactions</ThemedText>
                {filteredTransactions.length === 0 ? (
                  <View className="items-center py-12">
                    <ChartBarIcon size={48} color="#D1D5DB" />
                    <ThemedText className="text-gray-500 text-lg font-medium mt-4">No transactions found</ThemedText>
                    <ThemedText className="text-gray-400 text-sm text-center mt-2">
                      Your transaction history will appear here
                    </ThemedText>
                  </View>
                ) : (
                  filteredTransactions.map((transaction) => (
                    <TransactionCard key={transaction.id} transaction={transaction} />
                  ))
                )}
              </>
            )}

            {activeTab === 'transfer' && (
              <View className="items-center py-12">
                <ArrowUpTrayIcon size={48} color="#D1D5DB" />
                <ThemedText className="text-gray-500 text-lg font-medium mt-4">Transfer Money</ThemedText>
                <ThemedText className="text-gray-400 text-sm text-center mt-2 mb-6">
                  Use the transfer button above to send money to your preferred payment method
                </ThemedText>
                <TouchableOpacity
                  onPress={handleTransferMoney}
                  className="bg-green-600 px-6 py-3 rounded-xl"
                  activeOpacity={0.8}
                >
                  <ThemedText className="text-white font-semibold">Start Transfer</ThemedText>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
      </ScrollView>

      {/* Transaction Detail BottomSheet */}
      {selectedTransaction && (
        <TransactionDetailBottomSheet 
          transaction={selectedTransaction} 
          onClose={() => setSelectedTransaction(null)} 
        />
      )}

      {/* Transfer BottomSheet */}
      {showTransferSheet && (
        <TransferBottomSheet onClose={() => setShowTransferSheet(false)} />
      )}
    </AppView>
  )
}
