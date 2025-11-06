import React, { useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { CurrencyDollarIcon, MagnifyingGlassIcon, MapPinIcon } from 'react-native-heroicons/outline';
import { BottomSheet } from './BottomSheet';
import { ThemedText } from './ThemedText';
import Input from './input';

interface PropertySearchBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  onSearch?: (searchData: SearchData) => void;
}

interface SearchData {
  propertyType: 'rent' | 'sell' | 'booking';
  city: string;
  minPrice: string;
  maxPrice: string;
  searchQuery: string;
}

export default function PropertySearchBottomSheet({ 
  visible, 
  onClose, 
  onSearch 
}: PropertySearchBottomSheetProps) {
  const [activeTab, setActiveTab] = useState<'rent' | 'sell' | 'booking'>('sell');
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [customCity, setCustomCity] = useState('');
  const [customCities, setCustomCities] = useState<string[]>([]);
  const [showCustomCityInput, setShowCustomCityInput] = useState(false);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    const allCities = [...selectedCities, ...customCities];
    const searchData: SearchData = {
      propertyType: activeTab,
      city: allCities.join(', '), // Join multiple cities with comma
      minPrice,
      maxPrice,
      searchQuery,
    };
    onSearch?.(searchData);
    onClose();
  };

  const toggleCity = (cityName: string) => {
    setSelectedCities(prev => 
      prev.includes(cityName) 
        ? prev.filter(c => c !== cityName)
        : [...prev, cityName]
    );
  };

  const addCustomCity = () => {
    if (customCity.trim() && !customCities.includes(customCity.trim())) {
      setCustomCities(prev => [...prev, customCity.trim()]);
      setCustomCity('');
    }
  };

  const removeCustomCity = (cityToRemove: string) => {
    setCustomCities(prev => prev.filter(city => city !== cityToRemove));
  };

  const removeSelectedCity = (cityToRemove: string) => {
    setSelectedCities(prev => prev.filter(city => city !== cityToRemove));
  };

  const cities = [
    // Greater Accra Region
    'Accra', 'Tema', 'Kasoa', 'Madina', 'Adenta', 'Ashaiman', 'Nungua', 'Teshie', 'Labadi', 'Korle-Bu',
    // Ashanti Region  
    'Kumasi', 'Obuasi', 'Ejisu', 'Mampong', 'Konongo', 'Bekwai', 'Offinso', 'Juaben', 'Asante-Mampong',
    // Northern Region
    'Tamale', 'Savelugu', 'Yendi', 'Kpandai', 'Karaga', 'Sagnarigu', 'Tolon', 'Gushiegu',
    // Western Region
    'Sekondi-Takoradi', 'Tarkwa', 'Prestea', 'Bogoso', 'Axim', 'Half Assini', 'Elubo', 'Asankragua',
    // Central Region
    'Cape Coast', 'Kasoa', 'Swedru', 'Winneba', 'Saltpond', 'Elmina', 'Dunkwa-on-Offin', 'Apam',
    // Eastern Region
    'Koforidua', 'Akosombo', 'Mpraeso', 'Nkawkaw', 'Begoro', 'Akropong', 'Suhum', 'Kade',
    // Volta Region
    'Ho', 'Keta', 'Hohoe', 'Kpando', 'Anloga', 'Keta', 'Adidome', 'Sogakope', 'Akatsi',
    // Upper East Region
    'Bolgatanga', 'Navrongo', 'Bawku', 'Paga', 'Bongo', 'Sandema', 'Zuarungu', 'Fumbisi',
    // Upper West Region
    'Wa', 'Lawra', 'Jirapa', 'Nandom', 'Tumu', 'Hamile', 'Gwollu', 'Wechiau',
    // Brong-Ahafo Region
    'Sunyani', 'Techiman', 'Berekum', 'Wenchi', 'Dormaa Ahenkro', 'Nkoranza', 'Bechem', 'Kintampo',
    // Western North Region
    'Sefwi Wiawso', 'Bibiani', 'Juaboso', 'Sefwi Bekwai', 'Awaso', 'Adabokrom', 'Sefwi Akontombra'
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
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title="Search Properties"
      snapPoints={[ "75%", "90%"]}
      initialSnapIndex={1}
    >
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* Property Type Tabs */}
        <View className="flex-row mb-6">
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
        <View className="mb-6">
          <Input
            label="What are you looking for?"
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="e.g., 3 bedroom house, apartment..."
            leftIcon={<MagnifyingGlassIcon size={20} color="#6B7280" />}
          />
        </View>

        {/* City Selection */}
        <View className="mb-6">
          <ThemedText className="text-sm font-medium text-gray-700 mb-3">
            Select Cities/Towns (Multiple selection allowed)
          </ThemedText>
          
          {/* Popular Cities Scroll */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row mb-3">
            {cities.slice(0, 15).map((cityName) => (
              <TouchableOpacity
                key={cityName}
                onPress={() => toggleCity(cityName)}
                className={`mr-2 px-4 py-2 rounded-full border ${
                  selectedCities.includes(cityName)
                    ? 'bg-primary-100 border-primary-100' 
                    : 'bg-gray-50 border-gray-200'
                }`}
                activeOpacity={0.8}
              >
                <ThemedText className={`text-sm font-medium ${
                  selectedCities.includes(cityName) ? 'text-white' : 'text-gray-600'
                }`}>
                  {cityName}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Selected Cities Display */}
          {selectedCities.length > 0 && (
            <View className="mb-3 p-3 bg-gray-50 rounded-xl border border-gray-200">
              <ThemedText className="text-xs font-medium text-gray-600 mb-2">Selected Cities:</ThemedText>
              <View className="flex-row flex-wrap">
                {selectedCities.map((cityName) => (
                  <View key={cityName} className="bg-primary-100 rounded-full px-3 py-1 mr-2 mb-2 flex-row items-center">
                    <ThemedText className="text-white text-xs font-medium mr-2">{cityName}</ThemedText>
                    <TouchableOpacity onPress={() => removeSelectedCity(cityName)}>
                      <ThemedText className="text-white text-xs font-bold">×</ThemedText>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Custom City Input */}
          {!showCustomCityInput && (
            <TouchableOpacity
              onPress={() => setShowCustomCityInput(true)}
              className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-xl p-4 items-center"
              activeOpacity={0.8}
            >
              <View className="flex-row items-center">
                <MapPinIcon size={20} color="#6B7280" />
                <ThemedText className="text-gray-600 text-sm ml-2">
                  Add custom cities manually
                </ThemedText>
              </View>
            </TouchableOpacity>
          )}

          {showCustomCityInput && (
            <View className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <ThemedText className="text-sm font-medium text-gray-700 mb-3">Add Custom Cities</ThemedText>
              <View className="mb-3">
                <View className="flex-row gap-2">
                  <View className="flex-1">
                    <Input
                      value={customCity}
                      onChangeText={setCustomCity}
                      placeholder="Enter city name"
                      leftIcon={<MapPinIcon size={20} color="#6B7280" />}
                    />
                  </View>
                  <TouchableOpacity
                    onPress={addCustomCity}
                    className="bg-primary-100 px-3 py-3 rounded-xl items-center justify-center min-w-[60px]"
                    activeOpacity={0.8}
                  >
                    <ThemedText className="text-white font-medium text-sm">Add</ThemedText>
                  </TouchableOpacity>
                </View>
              </View>
              
              {customCities.length > 0 && (
                <View className="p-3 bg-blue-50 rounded-xl border border-blue-100">
                  <ThemedText className="text-xs font-medium text-blue-700 mb-2">Custom Cities Added:</ThemedText>
                  <View className="flex-row flex-wrap">
                    {customCities.map((cityName) => (
                      <View key={cityName} className="bg-blue-100 rounded-full px-3 py-1 mr-2 mb-2 flex-row items-center">
                        <ThemedText className="text-blue-800 text-xs font-medium mr-2">{cityName}</ThemedText>
                        <TouchableOpacity onPress={() => removeCustomCity(cityName)}>
                          <ThemedText className="text-blue-800 text-xs font-bold">×</ThemedText>
                        </TouchableOpacity>
                      </View>
                    ))}
                  </View>
                </View>
              )}

              <TouchableOpacity
                onPress={() => setShowCustomCityInput(false)}
                className="bg-gray-200 py-2 px-4 rounded-xl items-center mt-3"
                activeOpacity={0.8}
              >
                <ThemedText className="text-gray-600 text-sm">Done</ThemedText>
              </TouchableOpacity>
            </View>
          )}

          {/* Summary */}
          {(selectedCities.length > 0 || customCities.length > 0) && (
            <View className="bg-primary-50 border border-primary-100 rounded-xl p-3 mt-3">
              <View className="flex-row items-center">
                <MapPinIcon size={16} color="#1E40AF" />
                <ThemedText className="text-primary-100 font-medium ml-2 text-sm">
                  {selectedCities.length + customCities.length} cities selected
                </ThemedText>
              </View>
            </View>
          )}
        </View>

        {/* Price Range */}
        <View className="mb-6">
          <ThemedText className="text-sm font-medium text-gray-700 mb-3">Price Range (GHS)</ThemedText>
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

        {/* Search Button */}
        <TouchableOpacity
          onPress={handleSearch}
          className="bg-primary-100 py-4 rounded-xl items-center mb-6"
          activeOpacity={0.8}
        >
          <View className="flex-row items-center">
            <MagnifyingGlassIcon size={20} color="white" />
            <ThemedText className="text-white font-semibold ml-2 text-base">
              Search Properties
            </ThemedText>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </BottomSheet>
  );
}
