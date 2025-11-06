import React, { useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { CurrencyDollarIcon, MagnifyingGlassIcon } from 'react-native-heroicons/outline';
import { ThemedText } from './ThemedText';
import Input from './input';

interface PropertySearchProps {
  onSearch?: (searchData: SearchData) => void;
}

interface SearchData {
  propertyType: 'rent' | 'sell' | 'booking';
  city: string;
  minPrice: string;
  maxPrice: string;
  searchQuery: string;
}

export default function PropertySearch({ onSearch }: PropertySearchProps) {
  const [activeTab, setActiveTab] = useState<'rent' | 'sell' | 'booking'>('sell');
  const [city, setCity] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    const searchData: SearchData = {
      propertyType: activeTab,
      city,
      minPrice,
      maxPrice,
      searchQuery,
    };
    onSearch?.(searchData);
  };

  const cities = [
    'Accra', 'Kumasi', 'Tamale', 'Sekondi-Takoradi', 'Sunyani', 
    'Cape Coast', 'Koforidua', 'Ho', 'Bolgatanga', 'Wa'
  ];

  const getTabLabel = (type: string) => {
    switch (type) {
      case 'rent': return 'For Rent';
      case 'sell': return 'For Sale';
      case 'booking': return 'Booking';
      default: return type;
    }
  };

  const getTabIcon = (type: string) => {
    switch (type) {
      case 'rent': return '🏠';
      case 'sell': return '💰';
      case 'booking': return '📅';
      default: return '🏠';
    }
  };

  return (
    <View className="bg-white rounded-2xl p-4 mx-6 mb-6" style={{
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    }}>
      {/* Property Type Tabs */}
      <View className="flex-row mb-4">
        {(['sell', 'rent', 'booking'] as const).map((type) => (
          <TouchableOpacity
            key={type}
            onPress={() => setActiveTab(type)}
            className={`flex-1 py-3 px-4 rounded-xl mx-1 ${
              activeTab === type ? 'bg-primary-100' : 'bg-gray-100'
            }`}
            activeOpacity={0.8}
          >
            <View className="items-center">
              <ThemedText className="text-lg mb-1">{getTabIcon(type)}</ThemedText>
              <ThemedText className={`text-xs font-medium ${
                activeTab === type ? 'text-white' : 'text-gray-600'
              }`}>
                {getTabLabel(type)}
              </ThemedText>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Search Input */}
      <View className="mb-4">
        <Input
          label="What are you looking for?"
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="e.g., 3 bedroom house, apartment, villa..."
          leftIcon={<MagnifyingGlassIcon size={20} color="#6B7280" />}
        />
      </View>

      {/* City Selection */}
      <View className="mb-4">
        <ThemedText className="text-sm font-medium text-gray-700 mb-2">City</ThemedText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
          {cities.map((cityName) => (
            <TouchableOpacity
              key={cityName}
              onPress={() => setCity(cityName)}
              className={`mr-2 px-4 py-2 rounded-full border ${
                city === cityName 
                  ? 'bg-primary-100 border-primary-100' 
                  : 'bg-gray-50 border-gray-200'
              }`}
              activeOpacity={0.8}
            >
              <ThemedText className={`text-sm font-medium ${
                city === cityName ? 'text-white' : 'text-gray-600'
              }`}>
                {cityName}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Price Range */}
      <View className="mb-4">
        <ThemedText className="text-sm font-medium text-gray-700 mb-2">Price Range (GHS)</ThemedText>
        <View className="flex-row gap-3">
          <View className="flex-1">
            <Input
              label="Min Price"
              value={minPrice}
              onChangeText={setMinPrice}
              placeholder="0"
              keyboardType="numeric"
              leftIcon={<CurrencyDollarIcon size={20} color="#6B7280" />}
            />
          </View>
          <View className="flex-1">
            <Input
              label="Max Price"
              value={maxPrice}
              onChangeText={setMaxPrice}
              placeholder="No limit"
              keyboardType="numeric"
              leftIcon={<CurrencyDollarIcon size={20} color="#6B7280" />}
            />
          </View>
        </View>
      </View>

      {/* Quick Filters */}
      <View className="mb-4">
        <ThemedText className="text-sm font-medium text-gray-700 mb-2">Quick Filters</ThemedText>
        <View className="flex-row flex-wrap gap-2">
          {[
            { label: '1-2 Bedrooms', value: '1-2' },
            { label: '3+ Bedrooms', value: '3+' },
            { label: 'Furnished', value: 'furnished' },
            { label: 'Parking', value: 'parking' },
            { label: 'Garden', value: 'garden' },
            { label: 'Pool', value: 'pool' }
          ].map((filter) => (
            <TouchableOpacity
              key={filter.value}
              className="bg-gray-100 px-3 py-2 rounded-full border border-gray-200"
              activeOpacity={0.8}
            >
              <ThemedText className="text-sm text-gray-600">{filter.label}</ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Search Button */}
      <TouchableOpacity
        onPress={handleSearch}
        className="bg-primary-100 py-4 rounded-xl items-center"
        activeOpacity={0.8}
      >
        <View className="flex-row items-center">
          <MagnifyingGlassIcon size={20} color="white" />
          <ThemedText className="text-white font-semibold ml-2 text-base">
            Search Properties
          </ThemedText>
        </View>
      </TouchableOpacity>
    </View>
  );
}




