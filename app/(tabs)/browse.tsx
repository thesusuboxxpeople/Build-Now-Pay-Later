import { FadeIn } from '@/components/Animation';
import { AppHeader } from '@/components/Appheader';
import { AppView } from '@/components/AppView';
import { PropertyCard } from '@/components/cards';
import Bell from '@/components/ui/Bell';
import Input from '@/components/ui/input';
import ProfileIcon from '@/components/ui/ProfileIcon';
import PropertySearchBottomSheet from '@/components/ui/PropertySearchBottomSheet';
import { ThemedText } from '@/components/ui/ThemedText';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, TouchableOpacity, View } from 'react-native';
import { AdjustmentsHorizontalIcon, BellIcon, MagnifyingGlassIcon, XMarkIcon } from 'react-native-heroicons/outline';

export default function BrowseScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ searchData?: string }>();
  const [searchSheetVisible, setSearchSheetVisible] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [activeType, setActiveType] = useState<'all' | 'sell' | 'rent' | 'booking'>('all');
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});
  const [appliedFilters, setAppliedFilters] = useState<{
    propertyType?: string;
    cities?: string[];
    minPrice?: string;
    maxPrice?: string;
    searchQuery?: string;
  }>({});

  const handleNotificationPress = () => {
    console.log('Notification pressed');
  };

  const handleProfilePress = () => {
    console.log('Profile pressed');
  };

  // Sample properties (would come from API)
  const allProperties = [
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

  const matchesSearch = (p: any) => {
    if (!searchText.trim() && !appliedFilters.searchQuery) return true;
    const query = (searchText.trim() || appliedFilters.searchQuery || '').toLowerCase();
    return (
      p.title.toLowerCase().includes(query) ||
      p.location.toLowerCase().includes(query)
    );
  };

  const typeMatches = (p: any) => {
    const filterType = appliedFilters.propertyType || activeType;
    return filterType === 'all' ? true : p.type === filterType;
  };

  const cityMatches = (p: any) => {
    if (!appliedFilters.cities || appliedFilters.cities.length === 0) return true;
    return appliedFilters.cities.some(city => 
      p.location.toLowerCase().includes(city.toLowerCase())
    );
  };

  const priceMatches = (p: any) => {
    if (!appliedFilters.minPrice && !appliedFilters.maxPrice) return true;
    
    // Extract numeric value from price string (e.g., "GHS 120,000" -> 120000)
    const priceValue = parseInt(p.price.replace(/[^\d]/g, ''));
    const minPrice = appliedFilters.minPrice ? parseInt(appliedFilters.minPrice) : 0;
    const maxPrice = appliedFilters.maxPrice ? parseInt(appliedFilters.maxPrice) : Infinity;
    
    return priceValue >= minPrice && priceValue <= maxPrice;
  };

  const filteredProperties = allProperties.filter((p) => 
    typeMatches(p) && matchesSearch(p) && cityMatches(p) && priceMatches(p)
  );

  const handleAdvancedSearch = (searchData: any) => {
    // Apply filters from bottom sheet
    const newFilters: typeof appliedFilters = {};
    
    if (searchData?.propertyType) {
      newFilters.propertyType = searchData.propertyType;
      setActiveType(searchData.propertyType as 'sell' | 'rent' | 'booking');
    }
    
    if (searchData?.city) {
      newFilters.cities = searchData.city.split(',').map((c: string) => c.trim());
    }
    
    if (searchData?.minPrice) {
      newFilters.minPrice = searchData.minPrice;
    }
    
    if (searchData?.maxPrice) {
      newFilters.maxPrice = searchData.maxPrice;
    }
    
    if (searchData?.searchQuery) {
      newFilters.searchQuery = searchData.searchQuery;
      setSearchText(searchData.searchQuery);
    }
    
    setAppliedFilters(prev => ({ ...prev, ...newFilters }));
  };

  const clearAllFilters = () => {
    setAppliedFilters({});
    setSearchText('');
    setActiveType('all');
  };

  const hasActiveFilters = () => {
    return Object.keys(appliedFilters).length > 0 || searchText.trim() !== '' || activeType !== 'all';
  };

  // Handle search parameters from home screen
  useEffect(() => {
    if (params.searchData) {
      try {
        const searchData = JSON.parse(params.searchData);
        handleAdvancedSearch(searchData);
      } catch (error) {
        console.error('Error parsing search data:', error);
      }
    }
  }, [params.searchData]);

  return (
    <AppView useSafeArea backgroundColor="#ffffff" avoidKeyboard  withPadding={false} className="flex-1" centered={false}>
      {/* Fixed Header */}
      <AppHeader/>


        {/* Top Search + Filter Row */}
        <View className="px-6 pt-6">
            <View className="flex-row items-center">
              <View className="flex-1">
                <Input
                  value={searchText}
                  onChangeText={setSearchText}
                  placeholder="Search properties, locations..."
                  leftIcon={<MagnifyingGlassIcon size={20} color="#6B7280" />}
                />
              </View>
              <TouchableOpacity
                onPress={() => setSearchSheetVisible(true)}
                className="ml-3 w-12 h-12 rounded-xl items-center justify-center bg-gray-100"
                activeOpacity={0.8}
              >
                <AdjustmentsHorizontalIcon size={22} color="#1F2937" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Quick Type Filters */}
          <View className="px-6 mt-4">
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
              {([
                { key: 'all', label: 'All' },
                { key: 'sell', label: 'For Sale' },
                { key: 'rent', label: 'For Rent' },
                { key: 'booking', label: 'Booking' },
              ] as const).map((tab) => (
                <TouchableOpacity
                  key={tab.key}
                  onPress={() => setActiveType(tab.key as any)}
                  className={`mr-2 px-4 py-2 rounded-full border ${
                    activeType === tab.key
                      ? 'bg-primary-100 border-primary-100'
                      : 'bg-gray-50 border-gray-200'
                  }`}
                  activeOpacity={0.85}
                >
                  <ThemedText className={`text-sm font-medium ${
                    activeType === tab.key ? 'text-white' : 'text-gray-700'
                  }`}>
                    {tab.label}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Results Count and Clear Filters */}
          <View className="px-6 mt-4 mb-2">
            <View className="flex-row items-center justify-between">
              <ThemedText className="text-gray-500 text-sm">
                Showing {filteredProperties.length} properties
              </ThemedText>
              {hasActiveFilters() && (
                <TouchableOpacity
                  onPress={clearAllFilters}
                  className="flex-row items-center bg-gray-100 px-3 py-1 rounded-full"
                  activeOpacity={0.8}
                >
                  <XMarkIcon size={14} color="#6B7280" />
                  <ThemedText className="text-gray-600 text-xs ml-1">Clear Filters</ThemedText>
                </TouchableOpacity>
              )}
            </View>
          </View>

      {/* Scrollable Content */}
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
        style={{ flex: 1 }}
        keyboardShouldPersistTaps="handled"
        refreshControl={<RefreshControl refreshing={false} onRefresh={() => {}} />}
      >
      
        <FadeIn duration={600}>
        

          {/* Properties List or No Results */}
          {filteredProperties.length > 0 ? (
            <View className="px-6" style={{ gap: 16 }}>
              {filteredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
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
                  onApplyPress={() => openDetails(property)}
                />
              ))}
            </View>
          ) : (
            <View className="flex-1 items-center justify-center px-6 py-12">
              {/* <Image
                source={{ uri: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=300&q=80' }}
                className="w-48 h-48 rounded-2xl mb-6"
                resizeMode="cover"
              /> */}
              <ThemedText className="text-xl font-bold text-gray-800 text-center mb-2">
                No Properties Found
              </ThemedText>
              <ThemedText className="text-gray-500 text-center mb-6 leading-5">
                We couldn't find any properties matching your search criteria.{'\n'}
                Try adjusting your filters or search terms.
              </ThemedText>
              <TouchableOpacity
                onPress={clearAllFilters}
                className="bg-primary-100 px-6 py-3 rounded-xl"
                activeOpacity={0.8}
              >
                <ThemedText className="text-white font-semibold">Clear All Filters</ThemedText>
              </TouchableOpacity>
            </View>
          )}

          {/* Bottom Spacing for Tab Bar */}
          <View className="h-24" />
        </FadeIn>
      </ScrollView>

      {/* Advanced Filter Bottom Sheet */}
      <PropertySearchBottomSheet
        visible={searchSheetVisible}
        onClose={() => setSearchSheetVisible(false)}
        onSearch={handleAdvancedSearch}
      />
    </AppView>
  );
}


