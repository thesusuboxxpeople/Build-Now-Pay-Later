import { FadeIn } from '@/components/Animation';
import { AppHeader } from '@/components/Appheader';
import { AppView } from '@/components/AppView';
import { ProgressCard, PropertyCard } from '@/components/cards';
import HeroSection from '@/components/ui/HeroSection';
import PropertySearchBottomSheet from '@/components/ui/PropertySearchBottomSheet';
import SectionHeader from '@/components/ui/SectionHeader';
import { ThemedText } from '@/components/ui/ThemedText';
import { useAppSelector } from '@/store/hooks';
import { selectCurrentUser } from '@/store/slices/authSlice';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, ScrollView, TouchableOpacity, View } from 'react-native';
import { RefreshControl } from 'react-native-gesture-handler';
import {
  ChartBarIcon,
  CurrencyDollarIcon,
  HomeIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  UserGroupIcon
} from 'react-native-heroicons/outline';

export default function HomeScreen() {
  const router = useRouter();
  const currentUser = useAppSelector(selectCurrentUser);
  const [searchSheetVisible, setSearchSheetVisible] = useState(false);
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});

  // Check if user is a lister
  const isLister = currentUser?.customerType === 'lister' || currentUser?.role === 'lister';


 
  const handleProgressPress = () => {
    // Navigate to progress screen
    console.log('Progress card pressed');
  };

  const handleSearchPress = () => {
    setSearchSheetVisible(true);
  };

  const handleSearch = (searchData: any) => {
    console.log('Search data:', searchData);
    // Navigate to browse screen with search parameters
    router.push({
      pathname: '/(tabs)/browse',
      params: {
        searchData: JSON.stringify(searchData)
      }
    });
  };

  const handleViewAllProperties = () => {
    // Navigate to all properties
    console.log('View All Properties pressed');
  };

  const handleApplyProperty = (propertyId: string) => {
    // Navigate to property application
    console.log('Apply for property:', propertyId);
  };

  // Lister-specific handlers
  const handleAddProperty = () => {
    router.push('/(others)/properties/create');
  };

  const handleViewAnalytics = () => {
    console.log('View analytics');
  };

  const handleManageBuyers = () => {
    console.log('Manage buyers');
  };

  // Sample property data with dummy images
  const featuredProperties = [
    {
      id: '1',
      title: '3-Bedroom House',
      location: 'East Legon, Accra',
      price: 'GHS 120,000',
      deposit: '30% = GHS 36,000',
      bedrooms: 3,
      bathrooms: 2,
      garage: 1,
      type: 'sell' as const,
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    },
    {
      id: '2',
      title: '2-Bedroom Apartment',
      location: 'Spintex, Accra',
      price: 'GHS 85,000',
      deposit: '30% = GHS 25,500',
      bedrooms: 2,
      bathrooms: 2,
      garage: 1,
      type: 'rent' as const,
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    },
  ];

  const topProperties = [
    {
      id: '3',
      title: 'Luxury Villa',
      location: 'Airport Residential, Accra',
      price: 'GHS 250,000',
      deposit: '30% = GHS 75,000',
      bedrooms: 4,
      bathrooms: 3,
      garage: 2,
      type: 'sell' as const,
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80',
    },
    {
      id: '4',
      title: 'Modern Penthouse',
      location: 'Labone, Accra',
      price: 'GHS 180,000',
      deposit: '30% = GHS 54,000',
      bedrooms: 3,
      bathrooms: 2,
      garage: 1,
      type: 'sell' as const,
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2073&q=80',
    },
    {
      id: '5',
      title: 'Executive Mansion',
      location: 'Cantonments, Accra',
      price: 'GHS 320,000',
      deposit: '30% = GHS 96,000',
      bedrooms: 5,
      bathrooms: 4,
      garage: 3,
      type: 'sell' as const,
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2053&q=80',
    },
    {
      id: '6',
      title: 'Contemporary House',
      location: 'Ridge, Accra',
      price: 'GHS 200,000',
      deposit: '30% = GHS 60,000',
      bedrooms: 4,
      bathrooms: 3,
      garage: 2,
      type: 'sell' as const,
      image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    },
  ];

  const cheapProperties = [
    {
      id: '7',
      title: 'Cozy 1-Bedroom',
      location: 'Kasoa, Central Region',
      price: 'GHS 45,000',
      deposit: '30% = GHS 13,500',
      bedrooms: 1,
      bathrooms: 1,
      garage: 0,
      type: 'rent' as const,
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    },
    {
      id: '8',
      title: 'Affordable Studio',
      location: 'Tema, Greater Accra',
      price: 'GHS 35,000',
      deposit: '30% = GHS 10,500',
      bedrooms: 1,
      bathrooms: 1,
      garage: 0,
      type: 'rent' as const,
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    },
    {
      id: '9',
      title: 'Budget Apartment',
      location: 'Kumasi, Ashanti',
      price: 'GHS 55,000',
      deposit: '30% = GHS 16,500',
      bedrooms: 2,
      bathrooms: 1,
      garage: 0,
      type: 'rent' as const,
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    },
    {
      id: '10',
      title: 'Starter Home',
      location: 'Tamale, Northern',
      price: 'GHS 65,000',
      deposit: '30% = GHS 19,500',
      bedrooms: 2,
      bathrooms: 2,
      garage: 1,
      type: 'booking' as const,
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    },
  ];

  const openDetails = (p: any) => {
    router.push({
      pathname: '/(others)/properties/[details]',
      params: {
        details: String(p.id),
        id: String(p.id),
        title: p.title,
        price: p.price,
        location: p.location,
        type: p.type ?? '',
        image: p.image ?? '',
      },
    });
  };

  const toggleLike = (id: string) => {
    setLikedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <AppView useSafeArea backgroundColor="#ffffff" avoidKeyboard  withPadding={false} className="flex-1" centered={false}>
      {/* Fixed Header */}
    <AppHeader/>

      {/* Scrollable Content */}
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
        style={{ flex: 1 }}
        keyboardShouldPersistTaps="handled"
        refreshControl={<RefreshControl refreshing={false} onRefresh={() => {}} />}
      >
        <FadeIn duration={600}>
        {/* Hero Section */}
        <HeroSection />
        
        {/* Lister Dashboard Section */}
        {isLister && (
          <View className="px-6 mt-6 mb-4">
            <SectionHeader 
              title="Developer Dashboard"
              actionText=""
            />
            
            {/* Lister Action Cards */}
            <View className="flex-row gap-3 mb-4">
              <TouchableOpacity
                onPress={handleAddProperty}
                className="flex-1 bg-primary-100 rounded-2xl p-4 flex-row items-center"
                style={{
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                  elevation: 4,
                }}
                activeOpacity={0.8}
              >
                <View className="w-12 h-12 bg-white rounded-full items-center justify-center mr-3">
                  <PlusIcon size={24} color="#1E5BF2" />
                </View>
                <View className="flex-1">
                  <ThemedText className="text-white font-semibold text-base">
                    Add Property
                  </ThemedText>
                  <ThemedText className="text-white opacity-80 text-sm">
                    List new property
                  </ThemedText>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => router.push('/(others)/properties/lister/analytics')}
                className="flex-1 bg-green-600 rounded-2xl p-4 flex-row items-center"
                style={{
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                  elevation: 4,
                }}
                activeOpacity={0.8}
              >
                <View className="w-12 h-12 bg-white rounded-full items-center justify-center mr-3">
                  <ChartBarIcon size={24} color="#059669" />
                </View>
                <View className="flex-1">
                  <ThemedText className="text-white font-semibold text-base">
                    Analytics
                  </ThemedText>
                  <ThemedText className="text-white opacity-80 text-sm">
                    View insights
                  </ThemedText>
                </View>
              </TouchableOpacity>
            </View>

            {/* Lister Stats Cards - Top Row */}
            <View className="flex-row gap-3 mb-3">
              <View className="flex-1 bg-white rounded-2xl p-4 border border-gray-100">
                <View className="flex-row items-center mb-2">
                  <HomeIcon size={20} color="#1E5BF2" />
                  <ThemedText className="text-gray-600 font-medium ml-2 text-sm">Properties</ThemedText>
                </View>
                <ThemedText className="text-2xl font-bold text-gray-900">12</ThemedText>
                <ThemedText className="text-green-600 text-xs font-medium">+2 this month</ThemedText>
              </View>

              <View className="flex-1 bg-white rounded-2xl p-4 border border-gray-100">
                <View className="flex-row items-center mb-2">
                  <UserGroupIcon size={20} color="#059669" />
                  <ThemedText className="text-gray-600 font-medium ml-2 text-sm">Customers</ThemedText>
                </View>
                <ThemedText className="text-2xl font-bold text-gray-900">48</ThemedText>
                <ThemedText className="text-green-600 text-xs font-medium">+8 this month</ThemedText>
              </View>
            </View>

            {/* Revenue Card - Full Width */}
            <View className="bg-white rounded-2xl p-4 border border-gray-100 mb-3">
              <View className="flex-row items-center mb-2">
                <CurrencyDollarIcon size={20} color="#DC2626" />
                <ThemedText className="text-gray-600 font-medium ml-2 text-sm">Total Revenue</ThemedText>
              </View>
              <ThemedText className="text-3xl font-bold text-gray-900">GHS 2.4M</ThemedText>
              <ThemedText className="text-green-600 text-sm font-medium">+15% this month</ThemedText>
            </View>

            {/* Property Type Cards */}
            <View className="flex-row gap-3 mb-6">
              <View className="flex-1 bg-blue-50 rounded-2xl p-4 border border-blue-100">
                <View className="flex-row items-center mb-2">
                  <ThemedText className="text-blue-800 font-semibold text-sm">🏠 For Sale</ThemedText>
                </View>
                <ThemedText className="text-2xl font-bold text-blue-900">8</ThemedText>
                <ThemedText className="text-blue-600 text-xs font-medium">Active listings</ThemedText>
              </View>

              <View className="flex-1 bg-green-50 rounded-2xl p-4 border border-green-100">
                <View className="flex-row items-center mb-2">
                  <ThemedText className="text-green-800 font-semibold text-sm">🏠 For Rent</ThemedText>
                </View>
                <ThemedText className="text-2xl font-bold text-green-900">3</ThemedText>
                <ThemedText className="text-green-600 text-xs font-medium">Available now</ThemedText>
              </View>

              <View className="flex-1 bg-purple-50 rounded-2xl p-4 border border-purple-100">
                <View className="flex-row items-center mb-2">
                  <ThemedText className="text-purple-800 font-semibold text-sm">📅 Booking</ThemedText>
                </View>
                <ThemedText className="text-2xl font-bold text-purple-900">1</ThemedText>
                <ThemedText className="text-purple-600 text-xs font-medium">Viewing scheduled</ThemedText>
              </View>
            </View>
          </View>
        )}
        
        {/* Progress Card - Only show for buyers */}
        {!isLister && <ProgressCard onPress={handleProgressPress} />}
        
        {/* Lister's Properties Section */}
        {isLister && (
          <View className="px-6 mt-6">
            <SectionHeader 
              title="My Properties"
              actionText="View All"
              onActionPress={() => router.push('/(others)/properties/lister')}
            />
            
            {/* Sample lister's properties */}
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false} 
              className="flex-row mb-6"
              contentContainerStyle={{ paddingHorizontal: 0 }}
            >
              {[
                {
                  id: 'lister1',
                  title: 'Luxury Villa',
                  location: 'East Legon, Accra',
                  price: 'GHS 250,000',
                  deposit: '30% = GHS 75,000',
                  bedrooms: 4,
                  bathrooms: 3,
                  garage: 2,
                  type: 'sell' as const,
                  image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80',
                  views: 124,
                  inquiries: 8,
                },
                {
                  id: 'lister2',
                  title: 'Modern Apartment',
                  location: 'Spintex, Accra',
                  price: 'GHS 120,000',
                  deposit: '30% = GHS 36,000',
                  bedrooms: 3,
                  bathrooms: 2,
                  garage: 1,
                  type: 'rent' as const,
                  image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
                  views: 89,
                  inquiries: 5,
                },
                {
                  id: 'lister3',
                  title: 'Executive Mansion',
                  location: 'Cantonments, Accra',
                  price: 'GHS 320,000',
                  deposit: '30% = GHS 96,000',
                  bedrooms: 5,
                  bathrooms: 4,
                  garage: 3,
                  type: 'sell' as const,
                  image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2053&q=80',
                  views: 156,
                  inquiries: 12,
                },
              ].map((property) => (
                <View key={property.id} className="mr-4" style={{ width: 280 }}>
                  {/* Custom Lister Property Card */}
                  <TouchableOpacity
                    onPress={() => openDetails(property)}
                    className="bg-white rounded-2xl overflow-hidden"
                    style={{
                      shadowColor: '#000',
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.1,
                      shadowRadius: 8,
                      elevation: 4,
                    }}
                    activeOpacity={0.8}
                  >
                    {/* Property Image */}
                    <View className="h-48 relative">
                      <Image 
                        source={{ uri: property.image }} 
                        className="w-full h-full"
                        resizeMode="cover"
                      />
                      {/* Property Type Badge */}
                      <View className="absolute top-3 left-3">
                        <View 
                          className="px-3 py-1 rounded-full"
                          style={{ 
                            backgroundColor: property.type === 'sell' ? '#1E5BF2' : 
                                           property.type === 'rent' ? '#059669' : '#8B5CF6'
                          }}
                        >
                          <ThemedText className="text-white text-xs font-semibold">
                            {property.type === 'sell' ? 'For Sale' : 
                             property.type === 'rent' ? 'For Rent' : 'Booking'}
                          </ThemedText>
                        </View>
                      </View>
                      
                      {/* Like Button */}
                      <TouchableOpacity
                        onPress={() => toggleLike(property.id)}
                        className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full items-center justify-center"
                      >
                        <ThemedText className={`text-lg ${!!likedMap[property.id] ? '❤️' : '🤍'}`}>
                          {!!likedMap[property.id] ? '❤️' : '🤍'}
                        </ThemedText>
                      </TouchableOpacity>
                    </View>

                    {/* Property Details */}
                    <View className="p-4">
                      <ThemedText className="text-gray-900 font-bold text-lg mb-1">
                        {property.title}
                      </ThemedText>
                      <View className="flex-row items-center mb-2">
                        <ThemedText className="text-gray-500 text-sm">📍</ThemedText>
                        <ThemedText className="text-gray-600 text-sm ml-1">
                          {property.location}
                        </ThemedText>
                      </View>
                      
                      <ThemedText className="text-primary-100 font-bold text-xl mb-3">
                        {property.price}
                      </ThemedText>

                      {/* Property Features */}
                      <View className="flex-row items-center mb-3">
                        <View className="flex-row items-center mr-4">
                          <ThemedText className="text-gray-500 text-sm">🛏️</ThemedText>
                          <ThemedText className="text-gray-600 text-sm ml-1">{property.bedrooms}</ThemedText>
                        </View>
                        <View className="flex-row items-center mr-4">
                          <ThemedText className="text-gray-500 text-sm">🚿</ThemedText>
                          <ThemedText className="text-gray-600 text-sm ml-1">{property.bathrooms}</ThemedText>
                        </View>
                        <View className="flex-row items-center">
                          <ThemedText className="text-gray-500 text-sm">🚗</ThemedText>
                          <ThemedText className="text-gray-600 text-sm ml-1">{property.garage}</ThemedText>
                        </View>
                      </View>

                      {/* Lister Stats - Clean Design */}
                      <View className="bg-gray-50 rounded-xl p-3">
                        <View className="flex-row justify-between items-center">
                          <View className="flex-row items-center">
                            <View className="w-2 h-2 bg-blue-500 rounded-full mr-2" />
                            <ThemedText className="text-gray-700 text-sm font-medium">
                              {property.views} views
                            </ThemedText>
                          </View>
                          <View className="flex-row items-center">
                            <View className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                            <ThemedText className="text-gray-700 text-sm font-medium">
                              {property.inquiries} inquiries
                            </ThemedText>
                          </View>
                        </View>
                      </View>
                    </View>
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
          </View>
        )}
        
        {/* Search Button */}
        <View className="px-6 mt-8">
          <TouchableOpacity
            onPress={handleSearchPress}
            className="bg-white rounded-2xl p-4 border border-gray-100 flex-row items-center"
            style={{
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 8,
              elevation: 4,
            }}
            activeOpacity={0.8}
          >
            <View className="w-12 h-12 bg-primary-100 rounded-full items-center justify-center mr-4">
              <MagnifyingGlassIcon size={24} color="white" />
            </View>
            <View className="flex-1">
              <ThemedText className="text-gray-800 font-semibold text-lg mb-1">
                Search Properties
              </ThemedText>
              <ThemedText className="text-gray-500 text-sm">
                Find your perfect home with our advanced search
              </ThemedText>
            </View>
          </TouchableOpacity>
        </View>
        
        {/* Featured Properties Section */}
        <SectionHeader 
          title="Featured Properties"
          actionText="View All"
          onActionPress={handleViewAllProperties}
        />
        
        {/* Featured Property Cards - Horizontal Scroll */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          className="flex-row mb-6"
          contentContainerStyle={{ paddingHorizontal: 24 }}
        >
          {featuredProperties.map((property) => (
            <View key={property.id} className="mr-4" style={{ width: 280 }}>
              <PropertyCard
                title={property.title}
                location={property.location}
                price={property.price}
                deposit={property.deposit}
                bedrooms={property.bedrooms}
                bathrooms={property.bathrooms}
                garage={property.garage}
                image={property.image}
                type={property.type}
                liked={!!likedMap[property.id]}
                onToggleLike={() => toggleLike(property.id)}
                onPress={() => openDetails(property)}
                onApplyPress={() => handleApplyProperty(property.id)}
              />
            </View>
          ))}
        </ScrollView>

        {/* Top Properties Section */}
        <SectionHeader 
          title="Top Properties"
          actionText="View All"
          onActionPress={handleViewAllProperties}
        />
        
        {/* Top Property Cards - Horizontal Scroll */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          className="flex-row mb-6"
          contentContainerStyle={{ paddingHorizontal: 24 }}
        >
          {topProperties.map((property) => (
            <View key={property.id} className="mr-4" style={{ width: 280 }}>
              <PropertyCard
                title={property.title}
                location={property.location}
                price={property.price}
                deposit={property.deposit}
                bedrooms={property.bedrooms}
                bathrooms={property.bathrooms}
                garage={property.garage}
                image={property.image}
                type={property.type}
                liked={!!likedMap[property.id]}
                onToggleLike={() => toggleLike(property.id)}
                onPress={() => openDetails(property)}
                onApplyPress={() => handleApplyProperty(property.id)}
              />
            </View>
          ))}
        </ScrollView>

        {/* Cheap Properties Section */}
        <SectionHeader 
          title="Cheap Properties"
          actionText="View All"
          onActionPress={handleViewAllProperties}
        />
        
        {/* Cheap Property Cards - Horizontal Scroll */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          className="flex-row"
          contentContainerStyle={{ paddingHorizontal: 24 }}
        >
          {cheapProperties.map((property) => (
            <View key={property.id} className="mr-4" style={{ width: 280 }}>
              <PropertyCard
                title={property.title}
                location={property.location}
                price={property.price}
                deposit={property.deposit}
                bedrooms={property.bedrooms}
                bathrooms={property.bathrooms}
                garage={property.garage}
                image={property.image}
                type={property.type}
                liked={!!likedMap[property.id]}
                onToggleLike={() => toggleLike(property.id)}
                onPress={() => openDetails(property)}
                onApplyPress={() => handleApplyProperty(property.id)}
              />
            </View>
          ))}
        </ScrollView>
        
        {/* Bottom Spacing for Tab Bar */}
        <View className="h-24" />
        </FadeIn>
      </ScrollView>

      {/* Property Search Bottom Sheet */}
      <PropertySearchBottomSheet
        visible={searchSheetVisible}
        onClose={() => setSearchSheetVisible(false)}
        onSearch={handleSearch}
      />
      </AppView>
  );
}
