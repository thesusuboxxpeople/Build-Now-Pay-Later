import { FadeIn } from '@/components/Animation';
import { AppHeader } from '@/components/Appheader';
import { AppView } from '@/components/AppView';
import Bell from '@/components/ui/Bell';
import ProfileIcon from '@/components/ui/ProfileIcon';
import ProgressBar from '@/components/ui/ProgressBar';
import { ThemedText } from '@/components/ui/ThemedText';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { RefreshControl, ScrollView } from 'react-native-gesture-handler';
import {
  ArrowTrendingUpIcon,
  CalendarIcon,
  ChartBarIcon,
  ChevronRightIcon,
  ClockIcon,
  CurrencyDollarIcon,
  HomeIcon,
  MapPinIcon
} from 'react-native-heroicons/outline';

type PropertyType = 'rent' | 'sell' | 'booking';
type PaymentStatus = 'completed' | 'pending' | 'overdue' | 'upcoming';
type ProgressTab = 'overview' | 'properties' | 'analytics';

interface PropertyProgress {
  id: string;
  title: string;
  location: string;
  type: PropertyType;
  image: string;
  totalAmount: string;
  paidAmount: string;
  remainingAmount: string;
  progressPercentage: number;
  startDate: string;
  expectedCompletion: string;
  nextPaymentDate: string;
  nextPaymentAmount: string;
  paymentSchedule: 'daily' | 'weekly' | 'monthly';
  totalInstallments: number;
  completedInstallments: number;
  status: 'active' | 'completed' | 'overdue' | 'on-hold';
  monthlyTarget: string;
  actualMonthly: string;
  onTimePayments: number;
  totalPayments: number;
}

export default function ProgressScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<ProgressTab>('overview');

  const handleNotificationPress = () => {
    router.push('/(others)/notifications' as any);
  };

  const handleProfilePress = () => {
    console.log('Profile pressed');
  };

  const handlePropertyPress = (propertyId: string) => {
    router.push({
      pathname: '/(others)/payments/installment',
      params: { propertyId }
    });
  };

  // Mock comprehensive data
  const properties: PropertyProgress[] = [
    {
      id: '1',
      title: '3-Bedroom House',
      location: 'East Legon, Accra',
      type: 'sell',
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      totalAmount: 'GHS 120,000',
      paidAmount: 'GHS 42,000',
      remainingAmount: 'GHS 78,000',
      progressPercentage: 35,
      startDate: '2024-11-15',
      expectedCompletion: '2025-12-15',
      nextPaymentDate: '2025-01-01',
      nextPaymentAmount: 'GHS 6,000',
      paymentSchedule: 'monthly',
      totalInstallments: 14,
      completedInstallments: 5,
      status: 'active',
      monthlyTarget: 'GHS 6,000',
      actualMonthly: 'GHS 6,000',
      onTimePayments: 5,
      totalPayments: 5
    },
    {
      id: '2',
      title: '2-Bedroom Apartment',
      location: 'Spintex, Accra',
      type: 'rent',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      totalAmount: 'GHS 85,000',
      paidAmount: 'GHS 25,550',
      remainingAmount: 'GHS 59,450',
      progressPercentage: 30,
      startDate: '2024-10-20',
      expectedCompletion: '2025-10-20',
      nextPaymentDate: '2024-12-20',
      nextPaymentAmount: 'GHS 2,500',
      paymentSchedule: 'weekly',
      totalInstallments: 24,
      completedInstallments: 8,
      status: 'overdue',
      monthlyTarget: 'GHS 10,000',
      actualMonthly: 'GHS 8,500',
      onTimePayments: 7,
      totalPayments: 8
    },
    {
      id: '3',
      title: 'Luxury Villa',
      location: 'Airport Residential, Accra',
      type: 'booking',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80',
      totalAmount: 'GHS 5,000',
      paidAmount: 'GHS 5,000',
      remainingAmount: 'GHS 0',
      progressPercentage: 100,
      startDate: '2024-12-10',
      expectedCompletion: '2024-12-17',
      nextPaymentDate: 'N/A',
      nextPaymentAmount: 'N/A',
      paymentSchedule: 'monthly',
      totalInstallments: 1,
      completedInstallments: 1,
      status: 'completed',
      monthlyTarget: 'GHS 5,000',
      actualMonthly: 'GHS 5,000',
      onTimePayments: 1,
      totalPayments: 1
    }
  ];

  const getPropertyTypeColor = (type: PropertyType) => {
    switch (type) {
      case 'sell': return '#1E5BF2';
      case 'rent': return '#10B981';
      case 'booking': return '#8B5CF6';
      default: return '#6B7280';
    }
  };

  const getPropertyTypeName = (type: PropertyType) => {
    switch (type) {
      case 'sell': return 'For Sale';
      case 'rent': return 'For Rent';
      case 'booking': return 'Booking';
      default: return 'Unknown';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#10B981';
      case 'completed': return '#1E5BF2';
      case 'overdue': return '#EF4444';
      case 'on-hold': return '#F59E0B';
      default: return '#6B7280';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Calculate overall statistics
  const totalProperties = properties.length;
  const activeProperties = properties.filter(p => p.status === 'active').length;
  const completedProperties = properties.filter(p => p.status === 'completed').length;
  const overdueProperties = properties.filter(p => p.status === 'overdue').length;
  
  const totalInvested = properties.reduce((sum, p) => {
    const paid = parseFloat(p.paidAmount.replace(/[^\d.]/g, ''));
    return sum + paid;
  }, 0);
  
  const totalRemaining = properties.reduce((sum, p) => {
    const remaining = parseFloat(p.remainingAmount.replace(/[^\d.]/g, ''));
    return sum + remaining;
  }, 0);
  
  const overallProgress = totalInvested / (totalInvested + totalRemaining) * 100;
  const onTimePaymentRate = properties.reduce((sum, p) => sum + (p.onTimePayments / p.totalPayments * 100), 0) / totalProperties;

  const PropertyCard = ({ property }: { property: PropertyProgress }) => (
    <TouchableOpacity 
      className="bg-white rounded-2xl p-4 border border-gray-100 mb-4"
      activeOpacity={0.8}
      onPress={() => handlePropertyPress(property.id)}
    >
      <View className="flex-row items-start mb-4">
        <Image 
          source={{ uri: property.image }}
          className="w-16 h-16 rounded-xl mr-4"
          resizeMode="cover"
        />
        <View className="flex-1">
          <View className="flex-row items-start justify-between mb-1">
            <View className="flex-1">
              <ThemedText className="text-gray-900 font-bold text-lg mb-1">
                {property.title}
              </ThemedText>
              <View className="flex-row items-center mb-2">
                <MapPinIcon size={14} color="#6B7280" />
                <ThemedText className="text-gray-600 text-sm ml-1">
                  {property.location}
                </ThemedText>
              </View>
            </View>
            <View className="items-end">
              <View 
                className="px-2 py-1 rounded-full mb-2"
                style={{ backgroundColor: getPropertyTypeColor(property.type) + '20' }}
              >
                <ThemedText 
                  className="text-xs font-medium"
                  style={{ color: getPropertyTypeColor(property.type) }}
                >
                  {getPropertyTypeName(property.type)}
                </ThemedText>
              </View>
              <View 
                className="px-2 py-1 rounded-full"
                style={{ backgroundColor: getStatusColor(property.status) + '20' }}
              >
                <ThemedText 
                  className="text-xs font-medium"
                  style={{ color: getStatusColor(property.status) }}
                >
                  {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
                </ThemedText>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Progress Bar */}
      <View className="mb-4">
        <View className="flex-row justify-between items-center mb-2">
          <ThemedText className="text-gray-600 text-sm">Progress</ThemedText>
          <ThemedText className="text-gray-900 font-semibold text-sm">
            {property.progressPercentage}%
          </ThemedText>
        </View>
        <ProgressBar 
          value={property.progressPercentage}
          max={100}
          height={8}
          color={getPropertyTypeColor(property.type)}
          trackColor="#E5E7EB"
          rounded={true}
        />
        <View className="flex-row justify-between mt-2">
          <View>
            <ThemedText className="text-gray-500 text-xs">Paid</ThemedText>
            <ThemedText className="text-gray-900 font-semibold text-sm">{property.paidAmount}</ThemedText>
          </View>
          <View>
            <ThemedText className="text-gray-500 text-xs">Remaining</ThemedText>
            <ThemedText className="text-gray-900 font-semibold text-sm">{property.remainingAmount}</ThemedText>
          </View>
          <View>
            <ThemedText className="text-gray-500 text-xs">Total</ThemedText>
            <ThemedText className="text-gray-900 font-semibold text-sm">{property.totalAmount}</ThemedText>
          </View>
        </View>
      </View>

      {/* Payment Info */}
      <View className="bg-gray-50 rounded-xl p-3">
        <View className="flex-row items-center justify-between mb-2">
          <View className="flex-row items-center">
            <CalendarIcon size={16} color="#6B7280" />
            <ThemedText className="text-gray-700 text-sm ml-1">Next Payment</ThemedText>
          </View>
          <ThemedText className="text-gray-900 font-semibold text-sm">
            {property.nextPaymentAmount}
          </ThemedText>
        </View>
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center">
            <ClockIcon size={16} color="#6B7280" />
            <ThemedText className="text-gray-700 text-sm ml-1">Due Date</ThemedText>
          </View>
          <ThemedText className="text-gray-900 font-semibold text-sm">
            {formatDate(property.nextPaymentDate)}
          </ThemedText>
        </View>
        <View className="flex-row items-center justify-between mt-2">
          <View className="flex-row items-center">
            <ChartBarIcon size={16} color="#6B7280" />
            <ThemedText className="text-gray-700 text-sm ml-1">Schedule</ThemedText>
          </View>
          <ThemedText className="text-gray-900 font-semibold text-sm capitalize">
            {property.paymentSchedule}
          </ThemedText>
        </View>
      </View>

      <View className="flex-row items-center justify-end mt-3">
        <ChevronRightIcon size={20} color="#6B7280" />
      </View>
    </TouchableOpacity>
  );

  const StatCard = ({ 
    title, 
    value, 
    subtitle, 
    icon, 
    color = '#1E5BF2',
    trend 
  }: { 
    title: string; 
    value: string; 
    subtitle: string; 
    icon: React.ReactNode;
    color?: string;
    trend?: string;
  }) => (
    <View className="bg-white rounded-2xl p-4 border border-gray-100" style={{ flex: 1 }}>
      <View className="flex-row items-center justify-between mb-3">
        <View className="w-10 h-10 rounded-xl items-center justify-center" style={{ backgroundColor: color + '20' }}>
          {icon}
        </View>
        {trend && (
          <View className="flex-row items-center">
            <ArrowTrendingUpIcon size={16} color="#10B981" />
            <ThemedText className="text-green-600 text-xs font-medium ml-1">{trend}</ThemedText>
          </View>
        )}
      </View>
      <ThemedText className="text-gray-900 font-bold text-xl mb-1">{value}</ThemedText>
      <ThemedText className="text-gray-600 text-sm">{title}</ThemedText>
      <ThemedText className="text-gray-500 text-xs mt-1">{subtitle}</ThemedText>
    </View>
  );

  return (
    <AppView useSafeArea backgroundColor="#ffffff" avoidKeyboard  withPadding={false} className="flex-1" centered={false}>
      {/* Fixed Header */}
<AppHeader/>

      {/* Tab Navigation */}
      <View className="flex-row bg-white border-b border-gray-100 px-6">
        {(['overview', 'properties', 'analytics'] as const).map((tab) => (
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
              {tab === 'overview' ? 'Overview' : 
               tab === 'properties' ? 'Properties' : 'Analytics'}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
        style={{ flex: 1 }}
        keyboardShouldPersistTaps="handled"
        refreshControl={<RefreshControl refreshing={false} onRefresh={() => {}} />}

     
      >
        <FadeIn duration={600}>
          <View className="px-6 py-4">
            {activeTab === 'overview' && (
              <>
                {/* Overall Progress */}
                <View className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 mb-6" style={{ backgroundColor: '#1E5BF2' }}>
                  <View className="flex-row items-center justify-between mb-4">
                    <View>
                      <ThemedText className="text-white text-lg font-semibold">Overall Progress</ThemedText>
                      <ThemedText className="text-blue-100 text-sm">Across all properties</ThemedText>
                    </View>
                    <ThemedText className="text-white text-3xl font-bold">{overallProgress.toFixed(1)}%</ThemedText>
                  </View>
                  <ProgressBar 
                    value={overallProgress}
                    max={100}
                    height={12}
                    color="#ffffff"
                    trackColor="rgba(255,255,255,0.3)"
                    rounded={true}
                  />
                  <View className="flex-row justify-between mt-4">
                    <View>
                      <ThemedText className="text-blue-100 text-sm">Total Invested</ThemedText>
                      <ThemedText className="text-white font-bold text-lg">GHS {totalInvested.toLocaleString()}</ThemedText>
                    </View>
                    <View>
                      <ThemedText className="text-blue-100 text-sm">Remaining</ThemedText>
                      <ThemedText className="text-white font-bold text-lg">GHS {totalRemaining.toLocaleString()}</ThemedText>
                    </View>
                  </View>
                </View>

                {/* Stats Grid */}
                <View className="flex-row mb-6" style={{ gap: 12 }}>
                  <StatCard
                    title="Active Properties"
                    value={activeProperties.toString()}
                    subtitle="Currently paying"
                    icon={<HomeIcon size={20} color="#10B981" />}
                    color="#10B981"
                    trend="+2 this month"
                  />
                  <StatCard
                    title="On-Time Rate"
                    value={onTimePaymentRate.toFixed(1) + '%'}
                    subtitle="Payment reliability"
                    icon={<ChartBarIcon size={20} color="#1E5BF2" />}
                    color="#1E5BF2"
                    trend="+5.2%"
                  />
                </View>

                <View className="flex-row mb-6" style={{ gap: 12 }}>
                  <StatCard
                    title="Completed"
                    value={completedProperties.toString()}
                    subtitle="Properties finished"
                    icon={<CurrencyDollarIcon size={20} color="#8B5CF6" />}
                    color="#8B5CF6"
                  />
                  <StatCard
                    title="Overdue"
                    value={overdueProperties.toString()}
                    subtitle="Need attention"
                    icon={<ClockIcon size={20} color="#EF4444" />}
                    color="#EF4444"
                  />
                </View>

                {/* Recent Properties */}
                <View className="mb-4">
                  <View className="flex-row items-center justify-between mb-4">
                    <ThemedText className="text-gray-800 font-semibold text-lg">Recent Properties</ThemedText>
                    <TouchableOpacity onPress={() => setActiveTab('properties')}>
                      <ThemedText className="text-blue-600 text-sm font-medium">View All</ThemedText>
                    </TouchableOpacity>
                  </View>
                  {properties.slice(0, 2).map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </View>
              </>
            )}

            {activeTab === 'properties' && (
              <View>
                <ThemedText className="text-gray-800 font-semibold text-lg mb-4">All Properties</ThemedText>
                {properties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </View>
            )}

            {activeTab === 'analytics' && (
              <View>
                <ThemedText className="text-gray-800 font-semibold text-lg mb-4">Analytics & Insights</ThemedText>
                
                {/* Performance Metrics */}
                <View className="mb-6">
                  <ThemedText className="text-gray-700 font-medium text-base mb-4">Performance Metrics</ThemedText>
                  
                  <View className="flex-row mb-4" style={{ gap: 12 }}>
                    <View className="bg-white rounded-2xl p-4 border border-gray-100" style={{ flex: 1 }}>
                      <View className="flex-row items-center mb-3">
                        <View className="w-10 h-10 rounded-xl items-center justify-center" style={{ backgroundColor: '#10B981' + '20' }}>
                          <ArrowTrendingUpIcon size={20} color="#10B981" />
                        </View>
                      </View>
                      <ThemedText className="text-gray-900 font-bold text-xl mb-1">87.5%</ThemedText>
                      <ThemedText className="text-gray-600 text-sm">On-Time Rate</ThemedText>
                      <ThemedText className="text-green-600 text-xs mt-1">+5.2% vs last month</ThemedText>
                    </View>
                    
                    <View className="bg-white rounded-2xl p-4 border border-gray-100" style={{ flex: 1 }}>
                      <View className="flex-row items-center mb-3">
                        <View className="w-10 h-10 rounded-xl items-center justify-center" style={{ backgroundColor: '#1E5BF2' + '20' }}>
                          <ClockIcon size={20} color="#1E5BF2" />
                        </View>
                      </View>
                      <ThemedText className="text-gray-900 font-bold text-xl mb-1">12.5</ThemedText>
                      <ThemedText className="text-gray-600 text-sm">Avg Days Early</ThemedText>
                      <ThemedText className="text-blue-600 text-xs mt-1">Consistent early payer</ThemedText>
                    </View>
                  </View>
                  
                  <View className="flex-row mb-4" style={{ gap: 12 }}>
                    <View className="bg-white rounded-2xl p-4 border border-gray-100" style={{ flex: 1 }}>
                      <View className="flex-row items-center mb-3">
                        <View className="w-10 h-10 rounded-xl items-center justify-center" style={{ backgroundColor: '#8B5CF6' + '20' }}>
                          <CurrencyDollarIcon size={20} color="#8B5CF6" />
                        </View>
                      </View>
                      <ThemedText className="text-gray-900 font-bold text-xl mb-1">GHS 72,550</ThemedText>
                      <ThemedText className="text-gray-600 text-sm">Total Invested</ThemedText>
                      <ThemedText className="text-purple-600 text-xs mt-1">+GHS 8,500 this month</ThemedText>
                    </View>
                    
                    <View className="bg-white rounded-2xl p-4 border border-gray-100" style={{ flex: 1 }}>
                      <View className="flex-row items-center mb-3">
                        <View className="w-10 h-10 rounded-xl items-center justify-center" style={{ backgroundColor: '#F59E0B' + '20' }}>
                          <HomeIcon size={20} color="#F59E0B" />
                        </View>
                      </View>
                      <ThemedText className="text-gray-900 font-bold text-xl mb-1">3</ThemedText>
                      <ThemedText className="text-gray-600 text-sm">Properties</ThemedText>
                      <ThemedText className="text-orange-600 text-xs mt-1">1 completed, 2 active</ThemedText>
                    </View>
                  </View>
                </View>

                {/* Payment Trends */}
                <View className="mb-6">
                  <ThemedText className="text-gray-700 font-medium text-base mb-4">Payment Trends</ThemedText>
                  
                  <View className="bg-white rounded-2xl p-5 border border-gray-100">
                    <View className="flex-row items-center justify-between mb-4">
                      <ThemedText className="text-gray-900 font-semibold">Monthly Payment Pattern</ThemedText>
                      <ThemedText className="text-blue-600 text-sm font-medium">Last 6 Months</ThemedText>
                    </View>
                    
                    {/* Mock Chart */}
                    <View className="h-32 bg-gray-50 rounded-xl p-4 mb-4">
                      <View className="flex-row items-end justify-between h-full" style={{ gap: 4 }}>
                        <View className="bg-blue-500 rounded-t-sm" style={{ height: '60%', width: '12%' }} />
                        <View className="bg-blue-500 rounded-t-sm" style={{ height: '75%', width: '12%' }} />
                        <View className="bg-blue-500 rounded-t-sm" style={{ height: '85%', width: '12%' }} />
                        <View className="bg-blue-500 rounded-t-sm" style={{ height: '90%', width: '12%' }} />
                        <View className="bg-blue-500 rounded-t-sm" style={{ height: '95%', width: '12%' }} />
                        <View className="bg-blue-500 rounded-t-sm" style={{ height: '100%', width: '12%' }} />
                      </View>
                    </View>
                    
                    <View className="flex-row justify-between">
                      <ThemedText className="text-gray-500 text-xs">Jul</ThemedText>
                      <ThemedText className="text-gray-500 text-xs">Aug</ThemedText>
                      <ThemedText className="text-gray-500 text-xs">Sep</ThemedText>
                      <ThemedText className="text-gray-500 text-xs">Oct</ThemedText>
                      <ThemedText className="text-gray-500 text-xs">Nov</ThemedText>
                      <ThemedText className="text-gray-500 text-xs">Dec</ThemedText>
                    </View>
                    
                    <View className="mt-4 p-3 bg-green-50 rounded-xl">
                      <ThemedText className="text-green-800 font-medium text-sm">📈 Trending Up</ThemedText>
                      <ThemedText className="text-green-700 text-xs mt-1">
                        Your payment consistency has improved by 15% over the last 3 months
                      </ThemedText>
                    </View>
                  </View>
                </View>

                {/* Property Analysis */}
                <View className="mb-6">
                  <ThemedText className="text-gray-700 font-medium text-base mb-4">Property Analysis</ThemedText>
                  
                  <View className="bg-white rounded-2xl p-5 border border-gray-100">
                    <ThemedText className="text-gray-900 font-semibold mb-4">Investment Breakdown</ThemedText>
                    
                    <View style={{ gap: 12 }}>
                      <View className="flex-row items-center justify-between">
                        <View className="flex-row items-center">
                          <View className="w-4 h-4 rounded-full bg-blue-500 mr-3" />
                          <ThemedText className="text-gray-700 text-sm">For Sale Properties</ThemedText>
                        </View>
                        <View className="items-end">
                          <ThemedText className="text-gray-900 font-semibold text-sm">GHS 42,000</ThemedText>
                          <ThemedText className="text-gray-500 text-xs">58% of total</ThemedText>
                        </View>
                      </View>
                      
                      <View className="flex-row items-center justify-between">
                        <View className="flex-row items-center">
                          <View className="w-4 h-4 rounded-full bg-green-500 mr-3" />
                          <ThemedText className="text-gray-700 text-sm">For Rent Properties</ThemedText>
                        </View>
                        <View className="items-end">
                          <ThemedText className="text-gray-900 font-semibold text-sm">GHS 25,550</ThemedText>
                          <ThemedText className="text-gray-500 text-xs">35% of total</ThemedText>
                        </View>
                      </View>
                      
                      <View className="flex-row items-center justify-between">
                        <View className="flex-row items-center">
                          <View className="w-4 h-4 rounded-full bg-purple-500 mr-3" />
                          <ThemedText className="text-gray-700 text-sm">Booking Properties</ThemedText>
                        </View>
                        <View className="items-end">
                          <ThemedText className="text-gray-900 font-semibold text-sm">GHS 5,000</ThemedText>
                          <ThemedText className="text-gray-500 text-xs">7% of total</ThemedText>
                        </View>
                      </View>
                    </View>
                  </View>
                </View>

                {/* Financial Insights */}
                <View className="mb-6">
                  <ThemedText className="text-gray-700 font-medium text-base mb-4">Financial Insights</ThemedText>
                  
                  <View className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-5" style={{ backgroundColor: '#1E5BF2' }}>
                    <View className="flex-row items-center justify-between mb-4">
                      <ThemedText className="text-white font-semibold text-lg">Projected Completion</ThemedText>
                      <ThemedText className="text-blue-100 text-sm">Based on current pace</ThemedText>
                    </View>
                    
                    <View className="mb-4">
                      <ThemedText className="text-white text-2xl font-bold mb-1">8.5 months</ThemedText>
                      <ThemedText className="text-blue-100 text-sm">Estimated time to complete all payments</ThemedText>
                    </View>
                    
                    <View className="bg-white rounded-xl p-3">
                      <View className="flex-row items-center justify-between">
                        <ThemedText className="text-gray-700 text-sm">Monthly Average</ThemedText>
                        <ThemedText className="text-gray-900 font-semibold">GHS 8,500</ThemedText>
                      </View>
                      <View className="flex-row items-center justify-between mt-1">
                        <ThemedText className="text-gray-700 text-sm">Savings Potential</ThemedText>
                        <ThemedText className="text-green-600 font-semibold">GHS 2,500/month</ThemedText>
                      </View>
                    </View>
                  </View>
                </View>

                {/* Recommendations */}
                <View className="mb-6">
                  <ThemedText className="text-gray-700 font-medium text-base mb-4">Smart Recommendations</ThemedText>
                  
                  <View style={{ gap: 12 }}>
                    <View className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
                      <View className="flex-row items-start">
                        <View className="w-8 h-8 bg-blue-500 rounded-full items-center justify-center mr-3 mt-1">
                          <ThemedText className="text-white text-sm font-bold">1</ThemedText>
                        </View>
                        <View className="flex-1">
                          <ThemedText className="text-blue-900 font-semibold text-sm mb-1">Increase Payment Frequency</ThemedText>
                          <ThemedText className="text-blue-700 text-xs">
                            Consider switching to weekly payments to reduce interest and complete faster
                          </ThemedText>
                        </View>
                      </View>
                    </View>
                    
                    <View className="bg-green-50 rounded-2xl p-4 border border-green-100">
                      <View className="flex-row items-start">
                        <View className="w-8 h-8 bg-green-500 rounded-full items-center justify-center mr-3 mt-1">
                          <ThemedText className="text-white text-sm font-bold">2</ThemedText>
                        </View>
                        <View className="flex-1">
                          <ThemedText className="text-green-900 font-semibold text-sm mb-1">Auto-Pay Setup</ThemedText>
                          <ThemedText className="text-green-700 text-xs">
                            Set up automatic payments to maintain your excellent on-time record
                          </ThemedText>
                        </View>
                      </View>
                    </View>
                    
                    <View className="bg-purple-50 rounded-2xl p-4 border border-purple-100">
                      <View className="flex-row items-start">
                        <View className="w-8 h-8 bg-purple-500 rounded-full items-center justify-center mr-3 mt-1">
                          <ThemedText className="text-white text-sm font-bold">3</ThemedText>
                        </View>
                        <View className="flex-1">
                          <ThemedText className="text-purple-900 font-semibold text-sm mb-1">Consider New Investment</ThemedText>
                          <ThemedText className="text-purple-700 text-xs">
                            Your payment history qualifies you for additional properties
                          </ThemedText>
                        </View>
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            )}

            {/* Bottom Spacing */}
            <View className="h-24" />
          </View>
        </FadeIn>
      </ScrollView>
    </AppView>
  );
}