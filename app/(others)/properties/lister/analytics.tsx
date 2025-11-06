import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import { ThemedText } from '@/components/ui/ThemedText'
import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Dimensions, ScrollView, TouchableOpacity, View } from 'react-native'
import { RefreshControl } from 'react-native-gesture-handler'
import {
    ArrowLeftIcon,
    ArrowTrendingDownIcon,
    ArrowTrendingUpIcon,
    ChartBarIcon,
    CurrencyDollarIcon,
    EyeIcon,
    HomeIcon,
    MapPinIcon,
    UserGroupIcon
} from 'react-native-heroicons/outline'

const { width } = Dimensions.get('window')

interface PropertyAnalytics {
  id: string
  title: string
  location: string
  type: 'sold' | 'rent' | 'booking'
  status: 'active' | 'completed' | 'upcoming'
  totalViews: number
  inquiries: number
  revenue: string
  image: string
  // Sold properties
  soldDate?: string
  completionDate?: string
  buyerName?: string
  finalPrice?: string
  // Rent properties
  leaseStart?: string
  leaseEnd?: string
  monthlyRent?: string
  tenantName?: string
  occupancyRate?: number
  // Booking properties
  bookingDate?: string
  startTime?: string
  endTime?: string
  duration?: string
  bookingPurpose?: string
  guestName?: string
  bookingFee?: string
}

export default function AnalyticsScreen() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'overview' | 'sold' | 'rent' | 'booking'>('overview')
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month')

  // Mock analytics data
  const analyticsData: PropertyAnalytics[] = [
    // Sold Properties
    {
      id: '1',
      title: 'Luxury Villa',
      location: 'East Legon, Accra',
      type: 'sold',
      status: 'completed',
      totalViews: 1240,
      inquiries: 45,
      revenue: 'GHS 2,500,000',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80',
      soldDate: '2024-10-15',
      completionDate: '2024-12-15',
      buyerName: 'John Mensah',
      finalPrice: 'GHS 2,500,000'
    },
    {
      id: '2',
      title: 'Modern Apartment',
      location: 'Spintex, Accra',
      type: 'sold',
      status: 'completed',
      totalViews: 890,
      inquiries: 32,
      revenue: 'GHS 1,200,000',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      soldDate: '2024-09-20',
      completionDate: '2024-11-20',
      buyerName: 'Sarah Ofori',
      finalPrice: 'GHS 1,200,000'
    },
    // Rent Properties
    {
      id: '3',
      title: 'Executive Mansion',
      location: 'Cantonments, Accra',
      type: 'rent',
      status: 'active',
      totalViews: 1560,
      inquiries: 67,
      revenue: 'GHS 15,000/month',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2053&q=80',
      leaseStart: '2024-08-01',
      leaseEnd: '2025-07-31',
      monthlyRent: 'GHS 15,000',
      tenantName: 'Dr. Kwame Asante',
      occupancyRate: 100
    },
    {
      id: '4',
      title: 'Garden Villa',
      location: 'Labone, Accra',
      type: 'rent',
      status: 'active',
      totalViews: 980,
      inquiries: 28,
      revenue: 'GHS 8,500/month',
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      leaseStart: '2024-06-15',
      leaseEnd: '2025-06-14',
      monthlyRent: 'GHS 8,500',
      tenantName: 'Mary Akosua',
      occupancyRate: 100
    },
    // Booking Properties
    {
      id: '5',
      title: 'Event Hall',
      location: 'Osu, Accra',
      type: 'booking',
      status: 'upcoming',
      totalViews: 2100,
      inquiries: 89,
      revenue: 'GHS 3,500/day',
      image: 'https://images.unsplash.com/photo-1519167758481-83f1496c8765?ixlib=rb-4.0.3&auto=format&fit=crop&w=2090&q=80',
      bookingDate: '2025-01-15',
      startTime: '09:00 AM',
      endTime: '06:00 PM',
      duration: '9 hours',
      bookingPurpose: 'Corporate Event',
      guestName: 'Tech Solutions Ltd',
      bookingFee: 'GHS 3,500'
    },
    {
      id: '6',
      title: 'Conference Center',
      location: 'Airport City, Accra',
      type: 'booking',
      status: 'active',
      totalViews: 1750,
      inquiries: 56,
      revenue: 'GHS 2,000/day',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      bookingDate: '2025-01-10',
      startTime: '08:00 AM',
      endTime: '05:00 PM',
      duration: '9 hours',
      bookingPurpose: 'Training Workshop',
      guestName: 'Ghana Education Board',
      bookingFee: 'GHS 2,000'
    }
  ]

  const getFilteredData = () => {
    if (activeTab === 'overview') return analyticsData
    return analyticsData.filter(property => property.type === activeTab)
  }

  const getTotalRevenue = () => {
    const sold = analyticsData.filter(p => p.type === 'sold')
    const rent = analyticsData.filter(p => p.type === 'rent')
    const booking = analyticsData.filter(p => p.type === 'booking')
    
    const soldRevenue = sold.reduce((sum, p) => sum + parseInt(p.finalPrice?.replace(/[^\d]/g, '') || '0'), 0)
    const rentRevenue = rent.reduce((sum, p) => sum + parseInt(p.monthlyRent?.replace(/[^\d]/g, '') || '0'), 0)
    const bookingRevenue = booking.reduce((sum, p) => sum + parseInt(p.bookingFee?.replace(/[^\d]/g, '') || '0'), 0)
    
    return {
      sold: `GHS ${soldRevenue.toLocaleString()}`,
      rent: `GHS ${rentRevenue.toLocaleString()}/month`,
      booking: `GHS ${bookingRevenue.toLocaleString()}/day`,
      total: `GHS ${(soldRevenue + rentRevenue + bookingRevenue).toLocaleString()}`
    }
  }

  const getTotalStats = () => {
    const sold = analyticsData.filter(p => p.type === 'sold')
    const rent = analyticsData.filter(p => p.type === 'rent')
    const booking = analyticsData.filter(p => p.type === 'booking')
    
    return {
      totalViews: analyticsData.reduce((sum, p) => sum + p.totalViews, 0),
      totalInquiries: analyticsData.reduce((sum, p) => sum + p.inquiries, 0),
      soldCount: sold.length,
      rentCount: rent.length,
      bookingCount: booking.length,
      occupancyRate: rent.length > 0 ? Math.round(rent.reduce((sum, p) => sum + (p.occupancyRate || 0), 0) / rent.length) : 0
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#10B981'
      case 'completed': return '#059669'
      case 'upcoming': return '#F59E0B'
      default: return '#6B7280'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'sold': return '#1E5BF2'
      case 'rent': return '#059669'
      case 'booking': return '#8B5CF6'
      default: return '#6B7280'
    }
  }

  const StatCard = ({ 
    title, 
    value, 
    subtitle, 
    icon, 
    color = '#1E5BF2',
    trend 
  }: { 
    title: string
    value: string
    subtitle: string
    icon: React.ReactNode
    color?: string
    trend?: string
  }) => (
    <View className="bg-white rounded-xl p-3 border border-gray-100" style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 }}>
      <View className="flex-row items-center justify-between mb-2">
        <View className="w-8 h-8 rounded-full items-center justify-center" style={{ backgroundColor: color + '20' }}>
          {icon}
        </View>
        {trend && (
          <View className="flex-row items-center">
            {trend.includes('+') ? (
              <ArrowTrendingUpIcon size={14} color="#10B981" />
            ) : (
              <ArrowTrendingDownIcon size={14} color="#EF4444" />
            )}
            <ThemedText className={`text-xs font-medium ml-1 ${trend.includes('+') ? 'text-green-600' : 'text-red-600'}`}>
              {trend}
            </ThemedText>
          </View>
        )}
      </View>
      <ThemedText className="text-lg font-bold text-gray-900 mb-1" numberOfLines={1}>{value}</ThemedText>
      <ThemedText className="text-gray-600 text-xs">{title}</ThemedText>
      <ThemedText className="text-gray-500 text-xs mt-1">{subtitle}</ThemedText>
    </View>
  )

  const PropertyCard = ({ property }: { property: PropertyAnalytics }) => (
    <View className="bg-white rounded-2xl p-4 mb-4 border border-gray-100" style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 }}>
      <View className="flex-row items-start mb-3">
        <View className="w-16 h-16 bg-gray-200 rounded-xl mr-3 items-center justify-center">
          <HomeIcon size={24} color="#6B7280" />
        </View>
        <View className="flex-1">
          <View className="flex-row items-center mb-1">
            <ThemedText className="text-gray-900 font-semibold text-base flex-1">{property.title}</ThemedText>
            <View className="px-2 py-1 rounded-full" style={{ backgroundColor: getTypeColor(property.type) + '20' }}>
              <ThemedText className="text-xs font-medium" style={{ color: getTypeColor(property.type) }}>
                {property.type.toUpperCase()}
              </ThemedText>
            </View>
          </View>
          <View className="flex-row items-center mb-2">
            <MapPinIcon size={14} color="#6B7280" />
            <ThemedText className="text-gray-600 text-sm ml-1">{property.location}</ThemedText>
          </View>
          <View className="flex-row items-center">
            <View className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: getStatusColor(property.status) }} />
            <ThemedText className="text-gray-600 text-xs capitalize">{property.status}</ThemedText>
          </View>
        </View>
      </View>

      {/* Property-specific details */}
      {property.type === 'sold' && (
        <View className="bg-blue-50 rounded-xl p-3 mb-3 border border-blue-100">
          <ThemedText className="text-blue-800 font-semibold mb-2">Sale Details</ThemedText>
          <View className="flex-row justify-between items-center mb-1">
            <ThemedText className="text-blue-700 text-sm">Buyer:</ThemedText>
            <ThemedText className="text-blue-900 text-sm font-medium">{property.buyerName}</ThemedText>
          </View>
          <View className="flex-row justify-between items-center mb-1">
            <ThemedText className="text-blue-700 text-sm">Sold Date:</ThemedText>
            <ThemedText className="text-blue-900 text-sm font-medium">{formatDate(property.soldDate!)}</ThemedText>
          </View>
          <View className="flex-row justify-between items-center">
            <ThemedText className="text-blue-700 text-sm">Final Price:</ThemedText>
            <ThemedText className="text-blue-900 text-sm font-bold">₵{property.finalPrice?.replace('GHS ', '').replace(/,/g, '')}</ThemedText>
          </View>
        </View>
      )}

      {property.type === 'rent' && (
        <View className="bg-green-50 rounded-xl p-3 mb-3 border border-green-100">
          <ThemedText className="text-green-800 font-semibold mb-2">Rental Details</ThemedText>
          <View className="flex-row justify-between items-center mb-1">
            <ThemedText className="text-green-700 text-sm">Tenant:</ThemedText>
            <ThemedText className="text-green-900 text-sm font-medium">{property.tenantName}</ThemedText>
          </View>
          <View className="flex-row justify-between items-center mb-1">
            <ThemedText className="text-green-700 text-sm">Lease End:</ThemedText>
            <ThemedText className="text-green-900 text-sm font-medium">{formatDate(property.leaseEnd!)}</ThemedText>
          </View>
          <View className="flex-row justify-between items-center mb-1">
            <ThemedText className="text-green-700 text-sm">Monthly Rent:</ThemedText>
            <ThemedText className="text-green-900 text-sm font-bold">₵{property.monthlyRent?.replace('GHS ', '').replace(/,/g, '')}</ThemedText>
          </View>
          <View className="flex-row justify-between items-center">
            <ThemedText className="text-green-700 text-sm">Occupancy:</ThemedText>
            <ThemedText className="text-green-900 text-sm font-medium">{property.occupancyRate}%</ThemedText>
          </View>
        </View>
      )}

      {property.type === 'booking' && (
        <View className="bg-purple-50 rounded-xl p-3 mb-3 border border-purple-100">
          <ThemedText className="text-purple-800 font-semibold mb-2">Booking Details</ThemedText>
          <View className="flex-row justify-between items-center mb-1">
            <ThemedText className="text-purple-700 text-sm">Guest:</ThemedText>
            <ThemedText className="text-purple-900 text-sm font-medium">{property.guestName}</ThemedText>
          </View>
          <View className="flex-row justify-between items-center mb-1">
            <ThemedText className="text-purple-700 text-sm">Date:</ThemedText>
            <ThemedText className="text-purple-900 text-sm font-medium">{formatDate(property.bookingDate!)}</ThemedText>
          </View>
          <View className="flex-row justify-between items-center mb-1">
            <ThemedText className="text-purple-700 text-sm">Time:</ThemedText>
            <ThemedText className="text-purple-900 text-sm font-medium">{property.startTime} - {property.endTime}</ThemedText>
          </View>
          <View className="flex-row justify-between items-center mb-1">
            <ThemedText className="text-purple-700 text-sm">Purpose:</ThemedText>
            <ThemedText className="text-purple-900 text-sm font-medium">{property.bookingPurpose}</ThemedText>
          </View>
          <View className="flex-row justify-between items-center">
            <ThemedText className="text-purple-700 text-sm">Fee:</ThemedText>
            <ThemedText className="text-purple-900 text-sm font-bold">₵{property.bookingFee?.replace('GHS ', '').replace(/,/g, '')}</ThemedText>
          </View>
        </View>
      )}

      {/* Analytics metrics */}
      <View className="border-t border-gray-100 pt-3">
        <View className="flex-row justify-between items-center mb-2">
          <View className="flex-row items-center">
            <EyeIcon size={16} color="#6B7280" />
            <ThemedText className="text-gray-600 text-sm ml-1">{property.totalViews.toLocaleString()} views</ThemedText>
          </View>
          <View className="flex-row items-center">
            <UserGroupIcon size={16} color="#6B7280" />
            <ThemedText className="text-gray-600 text-sm ml-1">{property.inquiries} inquiries</ThemedText>
          </View>
        </View>
          <View className="flex-row items-center">
            <CurrencyDollarIcon size={16} color="#6B7280" />
            <ThemedText className="text-gray-900 text-sm ml-1 font-semibold">₵{property.revenue.replace('GHS ', '').replace(/,/g, '')}</ThemedText>
          </View>
      </View>
    </View>
  )

  const revenueData = getTotalRevenue()
  const statsData = getTotalStats()
  const filteredData = getFilteredData()

  return (
    <AppView useSafeArea withPadding={false} centered={false}>
      <Header
        title="Property Analytics"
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
        {/* Time Range Selector */}
        <View className="px-6 py-4">
          <View className="flex-row bg-gray-100 rounded-xl p-1">
            {(['week', 'month', 'year'] as const).map((range) => (
              <TouchableOpacity
                key={range}
                onPress={() => setTimeRange(range)}
                className={`flex-1 py-2 rounded-lg items-center ${
                  timeRange === range ? 'bg-white' : ''
                }`}
                style={{
                  ...(timeRange === range ? {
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
                  timeRange === range ? 'text-gray-900' : 'text-gray-600'
                }`}>
                  {range === 'week' ? 'This Week' : range === 'month' ? 'This Month' : 'This Year'}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Overview Stats */}
        {activeTab === 'overview' && (
          <View className="px-6 mb-6">
            <ThemedText className="text-gray-900 font-bold text-xl mb-4">Overview</ThemedText>
            
            {/* Key Metrics */}
            <View className="flex-row mb-4" style={{ gap: 8 }}>
              <View style={{ flex: 1 }}>
                <StatCard
                  title="Total Revenue"
                  value={`₵${revenueData.total.replace('GHS ', '').replace(/,/g, '')}`}
                  subtitle="All properties"
                  icon={<CurrencyDollarIcon size={18} color="#1E5BF2" />}
                  color="#1E5BF2"
                  trend="+12%"
                />
              </View>
              <View style={{ flex: 1 }}>
                <StatCard
                  title="Total Views"
                  value={statsData.totalViews.toLocaleString()}
                  subtitle="All properties"
                  icon={<EyeIcon size={18} color="#059669" />}
                  color="#059669"
                  trend="+8%"
                />
              </View>
            </View>

            <View className="flex-row mb-4" style={{ gap: 8 }}>
              <View style={{ flex: 1 }}>
                <StatCard
                  title="Total Inquiries"
                  value={statsData.totalInquiries.toString()}
                  subtitle="All properties"
                  icon={<UserGroupIcon size={18} color="#8B5CF6" />}
                  color="#8B5CF6"
                  trend="+15%"
                />
              </View>
              <View style={{ flex: 1 }}>
                <StatCard
                  title="Occupancy Rate"
                  value={`${statsData.occupancyRate}%`}
                  subtitle="Rental properties"
                  icon={<HomeIcon size={18} color="#F59E0B" />}
                  color="#F59E0B"
                  trend="+5%"
                />
              </View>
            </View>

            {/* Revenue Breakdown */}
            <View className="bg-white rounded-2xl p-4 border border-gray-100 mb-4" style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 }}>
              <ThemedText className="text-gray-900 font-semibold mb-3">Revenue Breakdown</ThemedText>
              <View style={{ gap: 12 }}>
                <View className="flex-row justify-between items-center">
                  <View className="flex-row items-center">
                    <View className="w-3 h-3 rounded-full bg-blue-500 mr-2" />
                    <ThemedText className="text-gray-700 text-sm">Properties Sold</ThemedText>
                  </View>
                  <ThemedText className="text-gray-900 font-semibold">₵{revenueData.sold.replace('GHS ', '').replace(/,/g, '')}</ThemedText>
                </View>
                <View className="flex-row justify-between items-center">
                  <View className="flex-row items-center">
                    <View className="w-3 h-3 rounded-full bg-green-500 mr-2" />
                    <ThemedText className="text-gray-700 text-sm">Rental Income</ThemedText>
                  </View>
                  <ThemedText className="text-gray-900 font-semibold">₵{revenueData.rent.replace('GHS ', '').replace(/,/g, '')}/month</ThemedText>
                </View>
                <View className="flex-row justify-between items-center">
                  <View className="flex-row items-center">
                    <View className="w-3 h-3 rounded-full bg-purple-500 mr-2" />
                    <ThemedText className="text-gray-700 text-sm">Booking Revenue</ThemedText>
                  </View>
                  <ThemedText className="text-gray-900 font-semibold">₵{revenueData.booking.replace('GHS ', '').replace(/,/g, '')}/day</ThemedText>
                </View>
              </View>
            </View>

            {/* Property Count */}
            <View className="bg-white rounded-2xl p-4 border border-gray-100" style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 }}>
              <ThemedText className="text-gray-900 font-semibold mb-3">Property Portfolio</ThemedText>
              <View className="flex-row justify-between">
                <View className="items-center">
                  <ThemedText className="text-2xl font-bold text-blue-600">{statsData.soldCount}</ThemedText>
                  <ThemedText className="text-gray-600 text-sm">Sold</ThemedText>
                </View>
                <View className="items-center">
                  <ThemedText className="text-2xl font-bold text-green-600">{statsData.rentCount}</ThemedText>
                  <ThemedText className="text-gray-600 text-sm">For Rent</ThemedText>
                </View>
                <View className="items-center">
                  <ThemedText className="text-2xl font-bold text-purple-600">{statsData.bookingCount}</ThemedText>
                  <ThemedText className="text-gray-600 text-sm">For Booking</ThemedText>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* Tab Navigation */}
        <View className="px-6 mb-4">
          <View className="flex-row bg-gray-100 rounded-xl p-1">
            {(['overview', 'sold', 'rent', 'booking'] as const).map((tab) => (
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
                  {tab === 'overview' ? 'Overview' : tab === 'sold' ? 'Sold' : tab === 'rent' ? 'Rent' : 'Booking'}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Property List */}
        <View className="px-6 pb-8">
          {activeTab !== 'overview' && (
            <ThemedText className="text-gray-900 font-bold text-lg mb-4">
              {activeTab === 'sold' ? 'Sold Properties' : activeTab === 'rent' ? 'Rental Properties' : 'Booking Properties'}
            </ThemedText>
          )}
          
          {filteredData.length === 0 ? (
            <View className="items-center py-12">
              <ChartBarIcon size={48} color="#D1D5DB" />
              <ThemedText className="text-gray-500 text-lg font-medium mt-4">No properties found</ThemedText>
              <ThemedText className="text-gray-400 text-sm text-center mt-2">
                {activeTab === 'sold' ? 'No sold properties in this time range' : 
                 activeTab === 'rent' ? 'No rental properties in this time range' : 
                 'No booking properties in this time range'}
              </ThemedText>
            </View>
          ) : (
            filteredData.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))
          )}
        </View>
      </ScrollView>
    </AppView>
  )
}
