import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import { BottomSheet } from '@/components/ui/BottomSheet'
import ProgressBar from '@/components/ui/ProgressBar'
import { ThemedText } from '@/components/ui/ThemedText'
import { useToast } from '@/context/ToastContext'
import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Dimensions, ScrollView, TouchableOpacity, View } from 'react-native'
import { RefreshControl } from 'react-native-gesture-handler'
import {
    ArrowLeftIcon,
    CalendarIcon,
    ChatBubbleLeftRightIcon,
    EyeIcon,
    MapPinIcon,
    PhoneIcon,
    StarIcon,
    UserCircleIcon,
    UserGroupIcon
} from 'react-native-heroicons/outline'

const { width } = Dimensions.get('window')

interface Buyer {
  id: string
  name: string
  email: string
  phone: string
  profileImage?: string
  joinDate: string
  totalProperties: number
  totalInvested: string
  paymentScore: number
  status: 'active' | 'completed' | 'delinquent' | 'pending'
  properties: {
    id: string
    title: string
    location: string
    type: 'sold' | 'rent' | 'booking'
    purchaseDate: string
    totalAmount: string
    paidAmount: string
    remainingAmount: string
    progressPercentage: number
    nextPaymentDate?: string
    nextPaymentAmount?: string
    paymentSchedule: 'daily' | 'weekly' | 'monthly'
    status: 'active' | 'completed' | 'delinquent'
  }[]
  paymentHistory: {
    id: string
    propertyTitle: string
    amount: string
    date: string
    method: 'momo' | 'bank' | 'card'
    status: 'completed' | 'pending' | 'failed'
    type: 'deposit' | 'installment' | 'final'
  }[]
  rating: number
  reviews: number
  lastContactDate?: string
}

export default function BuyerManagementScreen() {
  const router = useRouter()
  const { showToast } = useToast()
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'completed' | 'delinquent'>('all')
  const [selectedBuyer, setSelectedBuyer] = useState<Buyer | null>(null)

  // Mock buyer data
  const buyers: Buyer[] = [
    {
      id: '1',
      name: 'John Mensah',
      email: 'john.mensah@email.com',
      phone: '+233 24 123 4567',
      joinDate: '2024-08-15',
      totalProperties: 2,
      totalInvested: '₵3,700,000',
      paymentScore: 95,
      status: 'active',
      properties: [
        {
          id: '1',
          title: 'Luxury Villa',
          location: 'East Legon, Accra',
          type: 'sold',
          purchaseDate: '2024-10-15',
          totalAmount: '₵2,500,000',
          paidAmount: '₵2,100,000',
          remainingAmount: '₵400,000',
          progressPercentage: 84,
          nextPaymentDate: '2025-01-15',
          nextPaymentAmount: '₵50,000',
          paymentSchedule: 'monthly',
          status: 'active'
        },
        {
          id: '2',
          title: 'Modern Apartment',
          location: 'Spintex, Accra',
          type: 'sold',
          purchaseDate: '2024-09-20',
          totalAmount: '₵1,200,000',
          paidAmount: '₵1,200,000',
          remainingAmount: '₵0',
          progressPercentage: 100,
          paymentSchedule: 'monthly',
          status: 'completed'
        }
      ],
      paymentHistory: [
        {
          id: '1',
          propertyTitle: 'Luxury Villa',
          amount: '₵750,000',
          date: '2024-10-15',
          method: 'bank',
          status: 'completed',
          type: 'deposit'
        },
        {
          id: '2',
          propertyTitle: 'Luxury Villa',
          amount: '₵50,000',
          date: '2024-11-15',
          method: 'momo',
          status: 'completed',
          type: 'installment'
        },
        {
          id: '3',
          propertyTitle: 'Luxury Villa',
          amount: '₵50,000',
          date: '2024-12-15',
          method: 'bank',
          status: 'completed',
          type: 'installment'
        }
      ],
      rating: 4.8,
      reviews: 12,
      lastContactDate: '2024-12-20'
    },
    {
      id: '2',
      name: 'Sarah Ofori',
      email: 'sarah.ofori@gmail.com',
      phone: '+233 20 987 6543',
      joinDate: '2024-07-10',
      totalProperties: 1,
      totalInvested: '₵1,200,000',
      paymentScore: 100,
      status: 'completed',
      properties: [
        {
          id: '3',
          title: 'Modern Apartment',
          location: 'Spintex, Accra',
          type: 'sold',
          purchaseDate: '2024-09-20',
          totalAmount: '₵1,200,000',
          paidAmount: '₵1,200,000',
          remainingAmount: '₵0',
          progressPercentage: 100,
          paymentSchedule: 'monthly',
          status: 'completed'
        }
      ],
      paymentHistory: [
        {
          id: '4',
          propertyTitle: 'Modern Apartment',
          amount: '₵360,000',
          date: '2024-09-20',
          method: 'bank',
          status: 'completed',
          type: 'deposit'
        },
        {
          id: '5',
          propertyTitle: 'Modern Apartment',
          amount: '₵70,000',
          date: '2024-10-20',
          method: 'card',
          status: 'completed',
          type: 'installment'
        },
        {
          id: '6',
          propertyTitle: 'Modern Apartment',
          amount: '₵770,000',
          date: '2024-11-20',
          method: 'bank',
          status: 'completed',
          type: 'final'
        }
      ],
      rating: 5.0,
      reviews: 8,
      lastContactDate: '2024-11-25'
    },
    {
      id: '3',
      name: 'Dr. Kwame Asante',
      email: 'kwame.asante@yahoo.com',
      phone: '+233 26 555 7777',
      joinDate: '2024-09-05',
      totalProperties: 1,
      totalInvested: '₵180,000',
      paymentScore: 78,
      status: 'delinquent',
      properties: [
        {
          id: '4',
          title: 'Executive Mansion',
          location: 'Cantonments, Accra',
          type: 'rent',
          purchaseDate: '2024-08-01',
          totalAmount: '₵180,000',
          paidAmount: '₵105,000',
          remainingAmount: '₵75,000',
          progressPercentage: 58,
          nextPaymentDate: '2025-01-01',
          nextPaymentAmount: '₵15,000',
          paymentSchedule: 'monthly',
          status: 'delinquent'
        }
      ],
      paymentHistory: [
        {
          id: '7',
          propertyTitle: 'Executive Mansion',
          amount: '₵15,000',
          date: '2024-08-01',
          method: 'bank',
          status: 'completed',
          type: 'installment'
        },
        {
          id: '8',
          propertyTitle: 'Executive Mansion',
          amount: '₵15,000',
          date: '2024-09-01',
          method: 'momo',
          status: 'completed',
          type: 'installment'
        },
        {
          id: '9',
          propertyTitle: 'Executive Mansion',
          amount: '₵15,000',
          date: '2024-10-01',
          method: 'bank',
          status: 'completed',
          type: 'installment'
        },
        {
          id: '10',
          propertyTitle: 'Executive Mansion',
          amount: '₵15,000',
          date: '2024-11-01',
          method: 'bank',
          status: 'completed',
          type: 'installment'
        },
        {
          id: '11',
          propertyTitle: 'Executive Mansion',
          amount: '₵15,000',
          date: '2024-12-01',
          method: 'bank',
          status: 'completed',
          type: 'installment'
        },
        {
          id: '12',
          propertyTitle: 'Executive Mansion',
          amount: '₵15,000',
          date: '2025-01-01',
          method: 'bank',
          status: 'pending',
          type: 'installment'
        }
      ],
      rating: 3.2,
      reviews: 5,
      lastContactDate: '2024-12-15'
    },
    {
      id: '4',
      name: 'Mary Akosua',
      email: 'mary.akosua@hotmail.com',
      phone: '+233 27 333 9999',
      joinDate: '2024-10-20',
      totalProperties: 1,
      totalInvested: '₵51,000',
      paymentScore: 92,
      status: 'active',
      properties: [
        {
          id: '5',
          title: 'Garden Villa',
          location: 'Labone, Accra',
          type: 'rent',
          purchaseDate: '2024-06-15',
          totalAmount: '₵102,000',
          paidAmount: '₵51,000',
          remainingAmount: '₵51,000',
          progressPercentage: 50,
          nextPaymentDate: '2025-01-15',
          nextPaymentAmount: '₵8,500',
          paymentSchedule: 'monthly',
          status: 'active'
        }
      ],
      paymentHistory: [
        {
          id: '13',
          propertyTitle: 'Garden Villa',
          amount: '₵8,500',
          date: '2024-06-15',
          method: 'momo',
          status: 'completed',
          type: 'installment'
        },
        {
          id: '14',
          propertyTitle: 'Garden Villa',
          amount: '₵8,500',
          date: '2024-07-15',
          method: 'bank',
          status: 'completed',
          type: 'installment'
        },
        {
          id: '15',
          propertyTitle: 'Garden Villa',
          amount: '₵8,500',
          date: '2024-08-15',
          method: 'card',
          status: 'completed',
          type: 'installment'
        },
        {
          id: '16',
          propertyTitle: 'Garden Villa',
          amount: '₵8,500',
          date: '2024-09-15',
          method: 'momo',
          status: 'completed',
          type: 'installment'
        },
        {
          id: '17',
          propertyTitle: 'Garden Villa',
          amount: '₵8,500',
          date: '2024-10-15',
          method: 'bank',
          status: 'completed',
          type: 'installment'
        },
        {
          id: '18',
          propertyTitle: 'Garden Villa',
          amount: '₵8,500',
          date: '2024-11-15',
          method: 'momo',
          status: 'completed',
          type: 'installment'
        }
      ],
      rating: 4.5,
      reviews: 3,
      lastContactDate: '2024-12-10'
    }
  ]

  const getFilteredBuyers = () => {
    if (activeTab === 'all') return buyers
    return buyers.filter(buyer => buyer.status === activeTab)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#10B981'
      case 'completed': return '#059669'
      case 'delinquent': return '#EF4444'
      case 'pending': return '#F59E0B'
      default: return '#6B7280'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Active'
      case 'completed': return 'Completed'
      case 'delinquent': return 'Delinquent'
      case 'pending': return 'Pending'
      default: return 'Unknown'
    }
  }

  const getPaymentScoreColor = (score: number) => {
    if (score >= 90) return '#10B981'
    if (score >= 70) return '#F59E0B'
    return '#EF4444'
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const handleContactBuyer = (buyer: Buyer) => {
    showToast(`Contacting ${buyer.name}...`, 'info')
  }

  const handleViewProperty = (propertyId: string) => {
    showToast('Opening property details...', 'info')
  }

  const BuyerCard = ({ buyer }: { buyer: Buyer }) => (
    <View className="bg-white rounded-2xl p-4 mb-4 border border-gray-100" style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 }}>
      {/* Header */}
      <View className="flex-row items-start justify-between mb-3">
        <View className="flex-row items-center flex-1">
          <View className="w-12 h-12 bg-primary-100 rounded-full items-center justify-center mr-3">
            <ThemedText className="text-white font-bold text-lg">
              {buyer.name.split(' ').map(n => n[0]).join('')}
            </ThemedText>
          </View>
          <View className="flex-1">
            <ThemedText className="text-gray-900 font-semibold text-base">{buyer.name}</ThemedText>
            <View className="flex-row items-center">
              <StarIcon size={14} color="#F59E0B" />
              <ThemedText className="text-gray-600 text-sm ml-1">{buyer.rating} ({buyer.reviews} reviews)</ThemedText>
            </View>
          </View>
        </View>
        <View className="items-end">
          <View className="px-2 py-1 rounded-full mb-1" style={{ backgroundColor: getStatusColor(buyer.status) + '20' }}>
            <ThemedText className="text-xs font-medium" style={{ color: getStatusColor(buyer.status) }}>
              {getStatusText(buyer.status)}
            </ThemedText>
          </View>
          <ThemedText className="text-gray-500 text-xs">Score: {buyer.paymentScore}</ThemedText>
        </View>
      </View>

      {/* Contact Info */}
      <View className="bg-gray-50 rounded-xl p-3 mb-3">
        <View className="flex-row items-center mb-1">
          <PhoneIcon size={14} color="#6B7280" />
          <ThemedText className="text-gray-700 text-sm ml-2">{buyer.phone}</ThemedText>
        </View>
        <View className="flex-row items-center">
          <UserCircleIcon size={14} color="#6B7280" />
          <ThemedText className="text-gray-700 text-sm ml-2">{buyer.email}</ThemedText>
        </View>
      </View>

      {/* Stats */}
      <View className="flex-row justify-between items-center mb-3">
        <View className="items-center">
          <ThemedText className="text-gray-900 font-bold text-lg">{buyer.totalProperties}</ThemedText>
          <ThemedText className="text-gray-600 text-xs">Properties</ThemedText>
        </View>
        <View className="items-center">
          <ThemedText className="text-gray-900 font-bold text-lg">{buyer.totalInvested}</ThemedText>
          <ThemedText className="text-gray-600 text-xs">Total Invested</ThemedText>
        </View>
        <View className="items-center">
          <View className="w-12 h-12 rounded-full items-center justify-center" style={{ backgroundColor: getPaymentScoreColor(buyer.paymentScore) + '20' }}>
            <ThemedText className="font-bold" style={{ color: getPaymentScoreColor(buyer.paymentScore) }}>
              {buyer.paymentScore}
            </ThemedText>
          </View>
          <ThemedText className="text-gray-600 text-xs mt-1">Payment Score</ThemedText>
        </View>
      </View>

      {/* Properties Preview */}
      <View className="border-t border-gray-100 pt-3">
        <ThemedText className="text-gray-800 font-semibold mb-2">Properties Owned</ThemedText>
        {buyer.properties.slice(0, 2).map((property) => (
          <View key={property.id} className="flex-row items-center justify-between mb-2">
            <View className="flex-1">
              <ThemedText className="text-gray-900 font-medium text-sm">{property.title}</ThemedText>
              <ThemedText className="text-gray-600 text-xs">{property.location}</ThemedText>
            </View>
            <View className="items-end">
              <ThemedText className="text-gray-900 font-semibold text-sm">{property.paidAmount}</ThemedText>
              <View className="w-16 h-1 bg-gray-200 rounded-full mt-1">
                <View 
                  className="h-1 rounded-full" 
                  style={{ 
                    width: `${property.progressPercentage}%`,
                    backgroundColor: property.progressPercentage === 100 ? '#10B981' : '#1E5BF2'
                  }} 
                />
              </View>
            </View>
          </View>
        ))}
        {buyer.properties.length > 2 && (
          <ThemedText className="text-primary-100 text-sm font-medium">
            +{buyer.properties.length - 2} more properties
          </ThemedText>
        )}
      </View>

      {/* Actions */}
      <View className="flex-row mt-3" style={{ gap: 8 }}>
        <TouchableOpacity
          onPress={() => handleContactBuyer(buyer)}
          className="flex-1 bg-primary-100 py-2 rounded-xl items-center"
          activeOpacity={0.8}
        >
          <View className="flex-row items-center">
            <ChatBubbleLeftRightIcon size={16} color="#FFFFFF" />
            <ThemedText className="text-white font-medium text-sm ml-1">Contact</ThemedText>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setSelectedBuyer(buyer)}
          className="flex-1 bg-gray-100 py-2 rounded-xl items-center"
          activeOpacity={0.8}
        >
          <View className="flex-row items-center">
            <EyeIcon size={16} color="#6B7280" />
            <ThemedText className="text-gray-700 font-medium text-sm ml-1">View Details</ThemedText>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  )

  const BuyerDetailBottomSheet = ({ buyer, onClose }: { buyer: Buyer, onClose: () => void }) => (
    <BottomSheet
      visible={true}
      onClose={onClose}
      height={0.9}
      snapPoints={["90%"]}
      title="Buyer Details"
    >
      <ScrollView 
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View className="px-4 py-4">
          {/* Header */}
          <View className="flex-row items-center mb-6">
            <View className="w-16 h-16 bg-primary-100 rounded-full items-center justify-center mr-4">
              <ThemedText className="text-white font-bold text-xl">
                {buyer.name.split(' ').map(n => n[0]).join('')}
              </ThemedText>
            </View>
            <View className="flex-1">
              <ThemedText className="text-gray-900 font-bold text-lg">{buyer.name}</ThemedText>
              <View className="flex-row items-center">
                <StarIcon size={16} color="#F59E0B" />
                <ThemedText className="text-gray-600 text-sm ml-1">{buyer.rating} ({buyer.reviews} reviews)</ThemedText>
              </View>
              <ThemedText className="text-gray-500 text-sm">Member since {formatDate(buyer.joinDate)}</ThemedText>
            </View>
          </View>

          {/* Contact Information */}
          <View className="mb-8">
            <ThemedText className="text-gray-900 font-semibold mb-4">Contact Information</ThemedText>
            <View className="bg-gray-50 rounded-xl p-4">
              <View className="flex-row items-center mb-2">
                <PhoneIcon size={16} color="#6B7280" />
                <ThemedText className="text-gray-700 text-sm ml-2">{buyer.phone}</ThemedText>
              </View>
              <View className="flex-row items-center">
                <UserCircleIcon size={16} color="#6B7280" />
                <ThemedText className="text-gray-700 text-sm ml-2">{buyer.email}</ThemedText>
              </View>
            </View>
          </View>

          {/* Payment Score */}
          <View className="mb-8">
            <ThemedText className="text-gray-900 font-semibold mb-4">Payment Score</ThemedText>
            <View className="bg-gray-50 rounded-xl p-4">
              <View className="flex-row items-center justify-between mb-2">
                <ThemedText className="text-gray-700">Overall Score</ThemedText>
                <ThemedText className="text-gray-900 font-bold">{buyer.paymentScore}/100</ThemedText>
              </View>
              <ProgressBar 
                value={buyer.paymentScore}
                max={100}
                height={8}
                color={getPaymentScoreColor(buyer.paymentScore)}
                trackColor="#E5E7EB"
                rounded={true}
              />
            </View>
          </View>

          {/* Properties */}
          <View className="mb-8">
            <ThemedText className="text-gray-900 font-semibold mb-4">Properties Owned</ThemedText>
            {buyer.properties.map((property) => (
              <View key={property.id} className="bg-gray-50 rounded-xl p-4 mb-3">
                <View className="flex-row items-start justify-between mb-2">
                  <View className="flex-1">
                    <ThemedText className="text-gray-900 font-semibold">{property.title}</ThemedText>
                    <View className="flex-row items-center mt-1">
                      <MapPinIcon size={14} color="#6B7280" />
                      <ThemedText className="text-gray-600 text-sm ml-1">{property.location}</ThemedText>
                    </View>
                  </View>
                  <View className="px-2 py-1 rounded-full" style={{ backgroundColor: getStatusColor(property.status) + '20' }}>
                    <ThemedText className="text-xs font-medium" style={{ color: getStatusColor(property.status) }}>
                      {getStatusText(property.status)}
                    </ThemedText>
                  </View>
                </View>
                
                <View className="flex-row justify-between items-center mb-2">
                  <View>
                    <ThemedText className="text-gray-600 text-sm">Total Amount</ThemedText>
                    <ThemedText className="text-gray-900 font-semibold">{property.totalAmount}</ThemedText>
                  </View>
                  <View>
                    <ThemedText className="text-gray-600 text-sm">Paid</ThemedText>
                    <ThemedText className="text-gray-900 font-semibold">{property.paidAmount}</ThemedText>
                  </View>
                  <View>
                    <ThemedText className="text-gray-600 text-sm">Remaining</ThemedText>
                    <ThemedText className="text-gray-900 font-semibold">{property.remainingAmount}</ThemedText>
                  </View>
                </View>

                <ProgressBar 
                  value={property.progressPercentage}
                  max={100}
                  height={6}
                  color={property.progressPercentage === 100 ? '#10B981' : '#1E5BF2'}
                  trackColor="#E5E7EB"
                  rounded={true}
                />
                
                {property.nextPaymentDate && (
                  <View className="flex-row items-center justify-between mt-2">
                    <View className="flex-row items-center">
                      <CalendarIcon size={14} color="#6B7280" />
                      <ThemedText className="text-gray-600 text-sm ml-1">
                        Next: {formatDate(property.nextPaymentDate)}
                      </ThemedText>
                    </View>
                    <ThemedText className="text-gray-900 font-semibold text-sm">
                      {property.nextPaymentAmount}
                    </ThemedText>
                  </View>
                )}
              </View>
            ))}
          </View>

          {/* Recent Payments */}
          <View className="mb-6">
            <ThemedText className="text-gray-900 font-semibold mb-4">Recent Payments</ThemedText>
            {buyer.paymentHistory.slice(0, 5).map((payment) => (
              <View key={payment.id} className="flex-row items-center justify-between py-3 border-b border-gray-100">
                <View className="flex-1">
                  <ThemedText className="text-gray-900 font-medium text-sm">{payment.propertyTitle}</ThemedText>
                  <ThemedText className="text-gray-600 text-xs">{formatDate(payment.date)} • {payment.type}</ThemedText>
                </View>
                <View className="items-end">
                  <ThemedText className="text-gray-900 font-semibold text-sm">{payment.amount}</ThemedText>
                  <View className="flex-row items-center">
                    <View className="w-2 h-2 rounded-full mr-1" style={{ backgroundColor: payment.status === 'completed' ? '#10B981' : payment.status === 'pending' ? '#F59E0B' : '#EF4444' }} />
                    <ThemedText className="text-gray-600 text-xs capitalize">{payment.status}</ThemedText>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </BottomSheet>
  )

  const filteredBuyers = getFilteredBuyers()

  return (
    <AppView useSafeArea withPadding={false} centered={false}>
      <Header
        title="Manage Buyers"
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
        {/* Summary Stats */}
        <View className="px-6 py-4">
          <View className="flex-row justify-between items-center mb-4">
            <View className="items-center">
              <ThemedText className="text-2xl font-bold text-gray-900">{buyers.length}</ThemedText>
              <ThemedText className="text-gray-600 text-sm">Total Buyers</ThemedText>
            </View>
            <View className="items-center">
              <ThemedText className="text-2xl font-bold text-gray-900">
                ₵{buyers.reduce((sum, b) => sum + parseInt(b.totalInvested.replace(/[^\d]/g, '')), 0).toLocaleString()}
              </ThemedText>
              <ThemedText className="text-gray-600 text-sm">Total Invested</ThemedText>
            </View>
            <View className="items-center">
              <ThemedText className="text-2xl font-bold text-gray-900">
                {Math.round(buyers.reduce((sum, b) => sum + b.paymentScore, 0) / buyers.length)}
              </ThemedText>
              <ThemedText className="text-gray-600 text-sm">Avg. Score</ThemedText>
            </View>
          </View>
        </View>

        {/* Tab Navigation */}
        <View className="px-6 mb-4">
          <View className="flex-row bg-gray-100 rounded-xl p-1">
            {(['all', 'active', 'completed', 'delinquent'] as const).map((tab) => (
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
                  {tab === 'all' ? 'All' : tab === 'active' ? 'Active' : tab === 'completed' ? 'Completed' : 'Delinquent'}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Buyer List */}
        <View className="px-6 pb-8">
          {filteredBuyers.length === 0 ? (
            <View className="items-center py-12">
              <UserGroupIcon size={48} color="#D1D5DB" />
              <ThemedText className="text-gray-500 text-lg font-medium mt-4">No buyers found</ThemedText>
              <ThemedText className="text-gray-400 text-sm text-center mt-2">
                {activeTab === 'all' ? 'No buyers in your portfolio' : 
                 `No ${activeTab} buyers at the moment`}
              </ThemedText>
            </View>
          ) : (
            filteredBuyers.map((buyer) => (
              <BuyerCard key={buyer.id} buyer={buyer} />
            ))
          )}
        </View>
      </ScrollView>

      {/* Buyer Detail BottomSheet */}
      {selectedBuyer && (
        <BuyerDetailBottomSheet buyer={selectedBuyer} onClose={() => setSelectedBuyer(null)} />
      )}
    </AppView>
  )
}
