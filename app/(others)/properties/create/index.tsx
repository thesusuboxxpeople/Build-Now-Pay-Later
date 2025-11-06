import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import { BottomSheet } from '@/components/ui/BottomSheet'
import { ThemedText } from '@/components/ui/ThemedText'
import Button from '@/components/ui/button'
import Input from '@/components/ui/input'
import { useToast } from '@/context/ToastContext'
import { formatCedisInput } from '@/lib/money'
import * as ImagePicker from 'expo-image-picker'
import { useRouter } from 'expo-router'
import React, { useRef, useState } from 'react'
import { Alert, Dimensions, Image, ScrollView, TouchableOpacity, View } from 'react-native'
import {
    ArrowLeftIcon,
    DocumentTextIcon,
    EyeIcon,
    HomeIcon,
    MapPinIcon,
    PhotoIcon,
    VideoCameraIcon
} from 'react-native-heroicons/outline'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Swiper from 'react-native-swiper'

const { width } = Dimensions.get('window')

 interface PropertyData {
  // Basic Info
  title: string
  city: string
  area: string
  type: 'rent' | 'sell' | 'booking'
  price: string
  
  // Details
  description: string
  amenities: string[]
  conditions: string[]
  proximity: {
    mainRoad: string
    supermarket: string
    school: string
    hospital: string
  }
  
  // Property Details
  propertySize?: string
  lotSize?: string
  bedrooms?: string
  bathrooms?: string
  parking?: string
  floors?: string
  yearBuilt?: string
  furnishing?: string
  utilities?: string
  
  // Type specific
  rentYears?: string
  bookingMaxDays?: string
  bookingOpenTime?: string
  bookingCloseTime?: string
  
  // Media
  primaryImage?: string
  images: string[]
  videos: string[]
}

export default function CreatePropertyScreen() {
  const router = useRouter()
  const { showToast } = useToast()
  const swiperRef = useRef<Swiper | null>(null)
  const insets = useSafeAreaInsets()
  
  const [activeIndex, setActiveIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  
  const [propertyData, setPropertyData] = useState<PropertyData>({
    title: '',
    city: '',
    area: '',
    type: 'rent',
    price: '',
    description: '',
    amenities: [],
    conditions: [],
    proximity: {
      mainRoad: '',
      supermarket: '',
      school: '',
      hospital: ''
    },
    propertySize: '',
    lotSize: '',
    bedrooms: '',
    bathrooms: '',
    parking: '',
    floors: '',
    yearBuilt: '',
    furnishing: '',
    utilities: '',
    primaryImage: '',
    images: [],
    videos: []
  })
  
  const [errors, setErrors] = useState<Partial<PropertyData>>({})
  const [showYearPicker, setShowYearPicker] = useState(false)

  const validateStep1 = (): boolean => {
    const newErrors: Partial<PropertyData> = {}
    
    if (!propertyData.title.trim()) {
      newErrors.title = 'Property title is required'
    }
    if (!propertyData.city.trim()) {
      // @ts-ignore
      newErrors.city = 'City is required'
    }
    if (!propertyData.area.trim()) {
      // @ts-ignore
      newErrors.area = 'Area is required'
    }
    if (!propertyData.price.trim()) {
      newErrors.price = 'Price is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateStep2 = (): boolean => {
    const newErrors: Partial<PropertyData> = {}
    
    if (!propertyData.description.trim()) {
      newErrors.description = 'Description is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const goNext = () => {
    if (activeIndex === 0 && !validateStep1()) return
    if (activeIndex === 1 && !validateStep2()) return
    if (activeIndex === 2) return // Media step doesn't need validation
    
    swiperRef.current?.scrollBy(1, true)
  }

  const goPrev = () => {
    if (activeIndex === 0) return
    swiperRef.current?.scrollBy(-1, true)
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    
    // Simulate property creation
    setTimeout(() => {
      setIsLoading(false)
      showToast('Property created successfully!', 'success')
      router.back()
    }, 2000)
  }

  const updatePropertyData = (field: keyof PropertyData, value: any) => {
    setPropertyData(prev => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const updateProximity = (field: keyof PropertyData['proximity'], value: string) => {
    setPropertyData(prev => ({
      ...prev,
      proximity: { ...prev.proximity, [field]: value }
    }))
  }


  const toggleAmenity = (amenityName: string) => {
    setPropertyData(prev => {
      const isSelected = prev.amenities.includes(amenityName);
      if (isSelected) {
        // Remove amenity if already selected
        return {
          ...prev,
          amenities: prev.amenities.filter(amenity => amenity !== amenityName)
        };
      } else {
        // Add amenity if not selected
        return {
          ...prev,
          amenities: [...prev.amenities, amenityName]
        };
      }
    });
  }

  const removeAmenity = (index: number) => {
    setPropertyData(prev => ({
      ...prev,
      amenities: prev.amenities.filter((_, i) => i !== index)
    }))
  }

  const pickPrimaryImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()
      
      if (status !== 'granted') {
        Alert.alert('Permission needed', 'Sorry, we need camera roll permissions to select an image.')
        return
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      })

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setPropertyData(prev => ({
          ...prev,
          primaryImage: result.assets[0].uri
        }))
      }
    } catch (error) {
      console.error('Error picking primary image:', error)
      showToast('Failed to select primary image', 'error')
    }
  }

  const pickImages = async () => {
    if (propertyData.images.length >= 10) {
      showToast('Maximum 10 images allowed', 'error')
      return
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 0.8,
      selectionLimit: 10 - propertyData.images.length
    })

    if (!result.canceled) {
      const newImages = result.assets.map(asset => asset.uri)
      setPropertyData(prev => ({
        ...prev,
        images: [...prev.images, ...newImages]
      }))
    }
  }

  const removePrimaryImage = () => {
    setPropertyData(prev => ({
      ...prev,
      primaryImage: ''
    }))
  }

  const removeImage = (index: number) => {
    setPropertyData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }))
  }

  const pickVideos = async () => {
    if (propertyData.videos.length >= 5) {
      showToast('Maximum 5 videos allowed', 'error')
      return
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Videos,
      allowsMultipleSelection: true,
      quality: 0.8,
      selectionLimit: 5 - propertyData.videos.length
    })

    if (!result.canceled) {
      const newVideos = result.assets.map(asset => asset.uri)
      setPropertyData(prev => ({
        ...prev,
        videos: [...prev.videos, ...newVideos]
      }))
    }
  }

  const removeVideo = (index: number) => {
    setPropertyData(prev => ({
      ...prev,
      videos: prev.videos.filter((_, i) => i !== index)
    }))
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'rent': return '#059669'
      case 'sell': return '#1E5BF2'
      case 'booking': return '#8B5CF6'
      default: return '#6B7280'
    }
  }

  return (
    <AppView useSafeArea 
     withPadding={false} centered={false} avoidKeyboard className="flex-1 relative">
      <Header
        title="Create Property"
        leftComponent={
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeftIcon size={24} color="#000" />
          </TouchableOpacity>
        }
        className="bg-white border-b px-3 border-gray-100"
      />
       <ScrollView className="flex-1" showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: 120 }}>

      
      {/* Progress Indicator */}
      <View className="bg-white px-6 py-4 border-b border-gray-100">
        <View className="flex-row justify-center items-center">
          {[0, 1, 2, 3].map((index) => (
            <View key={index} className="flex-row items-center">
              <View className={`w-8 h-8 rounded-full items-center justify-center ${
                index <= activeIndex ? 'bg-primary-100' : 'bg-gray-200'
              }`}>
                <ThemedText className={`text-sm font-semibold ${
                  index <= activeIndex ? 'text-white' : 'text-gray-500'
                }`}>
                  {index + 1}
                </ThemedText>
              </View>
              {index < 3 && (
                <View className={`w-12 h-1 mx-2 ${
                  index < activeIndex ? 'bg-primary-100' : 'bg-gray-200'
                }`} />
              )}
            </View>
          ))}
        </View>
        <ThemedText className="text-center text-gray-600 text-sm mt-2">
          {activeIndex === 0 ? 'Basic Information' : 
           activeIndex === 1 ? 'Property Details' : 
           activeIndex === 2 ? 'Media Upload' : 'Review & Submit'}
        </ThemedText>
      </View>

      <View style={{ height: 750 }}>
        <Swiper
          ref={(ref) => { swiperRef.current = ref }}
          loop={false}
          showsPagination={false}
          showsButtons={false}
          onIndexChanged={(i) => setActiveIndex(i)}
        >
          {/* Step 1: Basic Information */}
          <View className="flex-1 h-fit" >
            <View className="px-6 py-4">
              <View className="bg-white h-fit rounded-2xl p-6 border border-gray-100">
                <View className="flex-row items-center mb-6">
                  <HomeIcon size={24} color="#1E5BF2" />
                  <ThemedText className="text-xl font-bold text-gray-800 ml-3">Basic Information</ThemedText>
                </View>

                <View className="gap-4">
                  <Input
                    label="Property Title*"
                    value={propertyData.title}
                    onChangeText={(text) => updatePropertyData('title', text)}
                    placeholder="e.g., Modern Family Home"
                    error={errors.title}
                  />

                  <View className="flex-row" style={{ gap: 8 }}>
                    <View style={{ flex: 1 }}>
                      <Input
                        label="City*"
                        value={propertyData.city}
                        onChangeText={(text) => updatePropertyData('city', text)}
                        placeholder="e.g., Accra"
                        // @ts-ignore
                        error={(errors as any).city}
                        leftIcon={<MapPinIcon size={20} color="#6B7280" />}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Input
                        label="Area*"
                        value={propertyData.area}
                        onChangeText={(text) => updatePropertyData('area', text)}
                        placeholder="e.g., East Legon"
                        // @ts-ignore
                        error={(errors as any).area}
                      />
                    </View>
                  </View>
              

                  {/* Property Type */}
                  <View>
                    <ThemedText className="text-sm font-medium text-gray-700 mb-2">Property Type*</ThemedText>
                    <View className="flex-row gap-3">
                      {(['rent', 'sell', 'booking'] as const).map((type) => (
                        <TouchableOpacity
                          key={type}
                          onPress={() => updatePropertyData('type', type)}
                          className={`flex-1 py-3 rounded-xl border-2 ${
                            propertyData.type === type 
                              ? 'border-primary-100 bg-primary-50' 
                              : 'border-gray-200 bg-white'
                          }`}
                          style={{
                            borderColor: propertyData.type === type ? getTypeColor(type) : '#E5E7EB'
                          }}
                          activeOpacity={0.8}
                        >
                          <ThemedText className={`text-center font-medium ${
                            propertyData.type === type ? 'text-primary-100' : 'text-gray-700'
                          }`}>
                            {type === 'rent' ? 'For Rent' : type === 'sell' ? 'For Sale' : 'For Booking'}
                          </ThemedText>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>

                  <Input
                    label="Price*"
                    value={propertyData.price}
                    onChangeText={(text) => {
                      const formatted = formatCedisInput(text)
                      updatePropertyData('price', formatted)
                    }}
                    placeholder="e.g., ₵2,500,000"
                    error={errors.price}
                    leftIcon={<ThemedText className="text-lg">₵</ThemedText>}
                  />

                  {/* Type-specific (Basic) */}
                  {propertyData.type === 'rent' && (
                    <TouchableOpacity
                      onPress={() => setShowYearPicker(true)}
                      className="bg-white border border-gray-200 rounded-xl px-4 py-3"
                    >
                      <ThemedText className="text-gray-500 text-sm mb-1">Rent Duration (years)*</ThemedText>
                      <ThemedText className={`text-gray-900 ${propertyData.rentYears ? '' : 'text-gray-400'}`}>
                        {propertyData.rentYears || 'Select duration'}
                      </ThemedText>
                    </TouchableOpacity>
                  )}
                  {propertyData.type === 'booking' && (
                    <View className="gap-3">
                      <Input
                        label="Maximum Booking Days (Optional)"
                        value={propertyData.bookingMaxDays || ''}
                        onChangeText={(text) => updatePropertyData('bookingMaxDays', text)}
                        placeholder="e.g., 30 (leave empty for unlimited)"
                      />
                      <View className="flex-row" style={{ gap: 8 }}>
                        <View style={{ flex: 1 }}>
                          <Input
                            label="Opening Time*"
                            value={propertyData.bookingOpenTime || ''}
                            onChangeText={(text) => updatePropertyData('bookingOpenTime', text)}
                            placeholder="e.g., 09:00 AM"
                          />
                        </View>
                        <View style={{ flex: 1 }}>
                          <Input
                            label="Closing Time*"
                            value={propertyData.bookingCloseTime || ''}
                            onChangeText={(text) => updatePropertyData('bookingCloseTime', text)}
                            placeholder="e.g., 06:00 PM"
                          />
                        </View>
                      </View>
                    </View>
                  )}
                </View>
              </View>
            </View>
          </View>

          {/* Step 2: Property Details */}
          <View className="flex-1">
            <ScrollView 
              showsVerticalScrollIndicator={true}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{ paddingBottom: 0 }}
              style={{ flex: 1 }}
              nestedScrollEnabled={true}
            >
              <View className="px-6 py-4">
                <View className="bg-white rounded-2xl p-6 border border-gray-100">
                  <View className="flex-row items-center mb-6">
                    <DocumentTextIcon size={24} color="#1E5BF2" />
                    <ThemedText className="text-xl font-bold text-gray-800 ml-3">Property Details</ThemedText>
                  </View>

                <View className="gap-4">
                  <View>
                    <ThemedText className="text-sm font-medium text-gray-700 mb-2">Description*</ThemedText>
                    <Input
                      value={propertyData.description}
                      onChangeText={(text) => updatePropertyData('description', text)}
                      placeholder="Describe your property..."
                      multiline
                      numberOfLines={4}
                      error={errors.description}
                    />
                  </View>

                  {/* Property Condition */}
                  <View>
                    <ThemedText className="text-sm font-medium text-gray-700 mb-2">Property Condition</ThemedText>
                    <View className="flex-row flex-wrap" style={{ gap: 8 }}>
                      {['Newly Built','Furnished','Gated Community','All Utilities Available'].map((cond) => {
                        const selected = propertyData.conditions.includes(cond)
                        return (
                          <TouchableOpacity
                            key={cond}
                            onPress={() => {
                              const exists = propertyData.conditions.includes(cond)
                              updatePropertyData(
                                'conditions',
                                exists
                                  ? propertyData.conditions.filter(c => c !== cond)
                                  : [...propertyData.conditions, cond]
                              )
                            }}
                            className={`px-3 py-2 rounded-full border ${selected ? 'bg-primary-100 border-primary-200' : 'bg-gray-100 border-gray-200'}`}
                            activeOpacity={0.8}
                          >
                            <ThemedText className={`text-xs ${selected ? 'text-white' : 'text-gray-700'}`}>{cond}</ThemedText>
                          </TouchableOpacity>
                        )
                      })}
                    </View>
                  </View>

                  {/* Property Details */}
                  <View>
                    <ThemedText className="text-sm font-medium text-gray-700 mb-3">Property Details</ThemedText>
                    <View className="gap-3">
                      <View className="flex-row" style={{ gap: 8 }}>
                        <View style={{ flex: 1 }}>
                          <Input
                            label="Property Size*"
                            value={propertyData.propertySize || ''}
                            onChangeText={(text) => updatePropertyData('propertySize', text)}
                            placeholder="e.g., 250 m²"
                          />
                        </View>
                        <View style={{ flex: 1 }}>
                          <Input
                            label="Lot Size*"
                            value={propertyData.lotSize || ''}
                            onChangeText={(text) => updatePropertyData('lotSize', text)}
                            placeholder="e.g., 400 m²"
                          />
                        </View>
                      </View>
                      
                      <View className="flex-row" style={{ gap: 8 }}>
                        <View style={{ flex: 1 }}>
                          <Input
                            label="Bedrooms*"
                            value={propertyData.bedrooms || ''}
                            onChangeText={(text) => updatePropertyData('bedrooms', text)}
                            placeholder="e.g., 3"
                          />
                        </View>
                        <View style={{ flex: 1 }}>
                          <Input
                            label="Bathrooms*"
                            value={propertyData.bathrooms || ''}
                            onChangeText={(text) => updatePropertyData('bathrooms', text)}
                            placeholder="e.g., 2"
                          />
                        </View>
                      </View>
                      
                      <View className="flex-row" style={{ gap: 8 }}>
                        <View style={{ flex: 1 }}>
                          <Input
                            label="Parking*"
                            value={propertyData.parking || ''}
                            onChangeText={(text) => updatePropertyData('parking', text)}
                            placeholder="e.g., 1 Covered Garage"
                          />
                        </View>
                        <View style={{ flex: 1 }}>
                          <Input
                            label="Floors*"
                            value={propertyData.floors || ''}
                            onChangeText={(text) => updatePropertyData('floors', text)}
                            placeholder="e.g., 2"
                          />
                        </View>
                      </View>
                      
                      <View className="flex-row" style={{ gap: 8 }}>
                        <View style={{ flex: 1 }}>
                          <Input
                            label="Year Built*"
                            value={propertyData.yearBuilt || ''}
                            onChangeText={(text) => updatePropertyData('yearBuilt', text)}
                            placeholder="e.g., 2021"
                          />
                        </View>
                        <View style={{ flex: 1 }}>
                          <Input
                            label="Furnishing*"
                            value={propertyData.furnishing || ''}
                            onChangeText={(text) => updatePropertyData('furnishing', text)}
                            placeholder="e.g., Fully Furnished"
                          />
                        </View>
                      </View>
                      
                      <Input
                        label="Utilities*"
                        value={propertyData.utilities || ''}
                        onChangeText={(text) => updatePropertyData('utilities', text)}
                        placeholder="e.g., Electricity, Water, Internet"
                      />
                    </View>
                  </View>

                  {/* Amenities */}
                  <View>
                    <ThemedText className="text-sm font-medium text-gray-700 mb-3">Amenities</ThemedText>
                    
                    {/* Predefined Amenities Grid */}
                    <View className="flex-row flex-wrap mb-4" style={{ gap: 8 }}>
                      {[
                        { name: 'Swimming Pool', icon: '🏊‍♂️' },
                        { name: 'Garden', icon: '🌳' },
                        { name: 'Gym', icon: '🏋️‍♂️' },
                        { name: 'Security', icon: '🔒' },
                        { name: 'Parking', icon: '🚗' },
                        { name: 'WiFi', icon: '📶' },
                        { name: 'Air Conditioning', icon: '❄️' }
                      ].map((amenity, index) => {
                        const isSelected = propertyData.amenities.includes(amenity.name);
                        return (
                          <TouchableOpacity
                            key={index}
                            onPress={() => toggleAmenity(amenity.name)}
                            className={`rounded-xl px-3 py-2 flex-row items-center border ${
                              isSelected 
                                ? 'bg-primary-100 border-primary-100' 
                                : 'bg-gray-100 border-gray-200'
                            }`}
                            activeOpacity={0.8}
                          >
                            <ThemedText className="text-lg mr-2">{amenity.icon}</ThemedText>
                            <ThemedText className={`text-sm font-medium ${
                              isSelected ? 'text-white' : 'text-gray-700'
                            }`}>
                              {amenity.name}
                            </ThemedText>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                    
                    {/* Selected Amenities */}
                    {propertyData.amenities.length > 0 && (
                      <View>
                        <ThemedText className="text-sm font-medium text-gray-600 mb-2">Selected Amenities ({propertyData.amenities.length})</ThemedText>
                        <View className="flex-row flex-wrap" style={{ gap: 8 }}>
                          {propertyData.amenities.map((amenity, index) => {
                            const amenityData = [
                              { name: 'Swimming Pool', icon: '🏊‍♂️' },
                              { name: 'Garden', icon: '🌳' },
                              { name: 'Gym', icon: '🏋️‍♂️' },
                              { name: 'Security', icon: '🔒' },
                              { name: 'Parking', icon: '🚗' },
                              { name: 'WiFi', icon: '📶' },
                              { name: 'Air Conditioning', icon: '❄️' }
                            ].find(a => a.name === amenity);
                            
                            return (
                              <View key={index} className="bg-primary-50 rounded-xl px-3 py-2 flex-row items-center border border-primary-100">
                                <ThemedText className="text-lg mr-2">{amenityData?.icon || '🏠'}</ThemedText>
                                <ThemedText className="text-primary-800 text-sm font-medium mr-2">{amenity}</ThemedText>
                                <TouchableOpacity onPress={() => removeAmenity(index)}>
                                  <ThemedText className="text-primary-600 text-sm font-bold">×</ThemedText>
                                </TouchableOpacity>
                              </View>
                            );
                          })}
                        </View>
                      </View>
                    )}
                  </View>

                  {/* Proximity */}
                  <View>
                    <ThemedText className="text-sm font-medium text-gray-700 mb-3">Proximity</ThemedText>
                    <View className="gap-3">
                      <Input
                        label="Distance to main road"
                        value={propertyData.proximity.mainRoad}
                        onChangeText={(text) => updateProximity('mainRoad', text)}
                        placeholder="e.g., 200m to main road"
                      />
                      <Input
                        label="Distance to supermarket"
                        value={propertyData.proximity.supermarket}
                        onChangeText={(text) => updateProximity('supermarket', text)}
                        placeholder="e.g., 0.8km to MaxMart"
                      />
                      <Input
                        label="Distance to school"
                        value={propertyData.proximity.school}
                        onChangeText={(text) => updateProximity('school', text)}
                        placeholder="e.g., 1.2km to community school"
                      />
                      <Input
                        label="Distance to hospital"
                        value={propertyData.proximity.hospital}
                        onChangeText={(text) => updateProximity('hospital', text)}
                        placeholder="e.g., 1.5km to clinic"
                      />
                    </View>
                  </View>
                  
                  {/* Extra spacing for better scrolling */}
                  <View style={{ height: 100 }} />
                </View>
              </View>
            </View>
            </ScrollView>
          </View>

          {/* Step 3: Media Upload */}
          <View className="flex-1">
            <ScrollView 
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{ paddingBottom: 200 }}
            >
              <View className="px-6 py-4">
                <View className="bg-white rounded-2xl p-6 border border-gray-100">
                  <View className="flex-row items-center mb-6">
                    <PhotoIcon size={24} color="#1E5BF2" />
                    <ThemedText className="text-xl font-bold text-gray-800 ml-3">Media Upload</ThemedText>
                  </View>

                {/* Primary Image */}
                <View className="mb-6">
                  <ThemedText className="text-gray-700 font-medium mb-3">Primary Image*</ThemedText>
                  <ThemedText className="text-gray-500 text-sm mb-4">This will be the main image displayed for your property</ThemedText>
                  
                  {propertyData.primaryImage ? (
                    <View className="relative">
                      <Image source={{ uri: propertyData.primaryImage }} className="w-full h-48 rounded-xl" resizeMode="cover" />
                      <TouchableOpacity
                        onPress={removePrimaryImage}
                        className="absolute top-3 right-3 w-8 h-8 bg-red-500 rounded-full items-center justify-center"
                        activeOpacity={0.8}
                      >
                        <ThemedText className="text-white text-lg font-bold">×</ThemedText>
                      </TouchableOpacity>
                      <View className="absolute bottom-3 left-3 bg-black bg-opacity-50 px-2 py-1 rounded">
                        <ThemedText className="text-white text-xs font-medium">Primary Image</ThemedText>
                      </View>
                    </View>
                  ) : (
                    <TouchableOpacity
                      onPress={pickPrimaryImage}
                      className="border-2 border-dashed border-gray-300 rounded-xl p-8 items-center"
                      activeOpacity={0.8}
                    >
                      <PhotoIcon size={32} color="#9CA3AF" />
                      <ThemedText className="text-gray-500 text-sm mt-2 text-center">
                        Tap to select primary image
                      </ThemedText>
                      <ThemedText className="text-gray-400 text-xs mt-1 text-center">
                        Recommended: 4:3 aspect ratio
                      </ThemedText>
                    </TouchableOpacity>
                  )}
                </View>

                {/* Additional Images */}
                <View className="mb-6">
                  <View className="flex-row items-center justify-between mb-3">
                    <ThemedText className="text-gray-700 font-medium">Additional Photos ({propertyData.images.length}/10)</ThemedText>
                    <TouchableOpacity
                      onPress={pickImages}
                      className="bg-green-600 px-4 py-2 rounded-xl flex-row items-center"
                      activeOpacity={0.8}
                    >
                      <PhotoIcon size={16} color="white" />
                      <ThemedText className="text-white font-medium text-sm ml-1">Add Photos</ThemedText>
                    </TouchableOpacity>
                  </View>
                  <View className="flex-row flex-wrap" style={{ gap: 8 }}>
                    {propertyData.images.map((image, index) => (
                      <View key={index} className="relative">
                        <Image source={{ uri: image }} className="w-20 h-20 rounded-xl" />
                        <TouchableOpacity
                          onPress={() => removeImage(index)}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full items-center justify-center"
                        >
                          <ThemedText className="text-white text-xs">×</ThemedText>
                        </TouchableOpacity>
                      </View>
                    ))}
                  </View>
                </View>

                {/* Videos */}
                <View>
                  <View className="flex-row items-center justify-between mb-3">
                    <ThemedText className="text-gray-700 font-medium">Videos</ThemedText>
                  </View>
                  
                  {/* Video Notice */}
                  <View className="bg-blue-50 rounded-xl p-4 border border-blue-100 mb-4">
                    <View className="flex-row items-start">
                      <VideoCameraIcon size={20} color="#3B82F6" />
                      <View className="flex-1 ml-3">
                        <ThemedText className="text-blue-800 font-semibold text-sm mb-1">Video Upload Notice</ThemedText>
                        <ThemedText className="text-blue-700 text-xs">
                          Video uploads will be available after your property is created. You can add up to 5 videos (max 50MB each) through the property management section.
                        </ThemedText>
                      </View>
                    </View>
                  </View>
                  
                  {/* Future Video Preview */}
                  <View className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                    <View className="flex-row items-center justify-center py-4">
                      <View className="w-16 h-16 bg-gray-200 rounded-xl items-center justify-center mr-3">
                        <VideoCameraIcon size={24} color="#9CA3AF" />
                      </View>
                      <View className="flex-1">
                        <ThemedText className="text-gray-600 font-medium text-sm">Video uploads coming soon</ThemedText>
                        <ThemedText className="text-gray-500 text-xs">Available after property creation</ThemedText>
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            </View>
            </ScrollView>
          </View>

          {/* Step 4: Review */}
          <View className="flex-1">
            <ScrollView 
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{ paddingBottom: 100 }}
            >
              <View className="px-6 py-4">
                <View className="bg-white rounded-2xl p-6 border border-gray-100">
                  <View className="flex-row items-center mb-6">
                    <EyeIcon size={24} color="#1E5BF2" />
                    <ThemedText className="text-xl font-bold text-gray-800 ml-3">Review & Submit</ThemedText>
                  </View>

                <View className="gap-4">
                  {/* Basic Info Review */}
                  <View className="bg-gray-50 rounded-xl p-4">
                    <ThemedText className="text-gray-800 font-semibold mb-2">Basic Information</ThemedText>
                    <View className="gap-1">
                      <ThemedText className="text-gray-700 text-sm"><ThemedText className="font-medium">Title:</ThemedText> {propertyData.title}</ThemedText>
                      <ThemedText className="text-gray-700 text-sm"><ThemedText className="font-medium">City:</ThemedText> {propertyData.city}</ThemedText>
                      <ThemedText className="text-gray-700 text-sm"><ThemedText className="font-medium">Area:</ThemedText> {propertyData.area}</ThemedText>
                      <ThemedText className="text-gray-700 text-sm"><ThemedText className="font-medium">Type:</ThemedText> {propertyData.type === 'rent' ? 'For Rent' : propertyData.type === 'sell' ? 'For Sale' : 'For Booking'}</ThemedText>
                      <ThemedText className="text-gray-700 text-sm"><ThemedText className="font-medium">Price:</ThemedText> {propertyData.price}</ThemedText>
                    </View>
                  </View>

                  {/* Description Review */}
                  <View className="bg-gray-50 rounded-xl p-4">
                    <ThemedText className="text-gray-800 font-semibold mb-2">Description</ThemedText>
                    <ThemedText className="text-gray-700 text-sm">{propertyData.description}</ThemedText>
                  </View>

                  {/* Conditions Review */}
                  {propertyData.conditions.length > 0 && (
                    <View className="bg-gray-50 rounded-xl p-4">
                      <ThemedText className="text-gray-800 font-semibold mb-2">Property Condition</ThemedText>
                      <View className="flex-row flex-wrap" style={{ gap: 4 }}>
                        {propertyData.conditions.map((c, index) => (
                          <View key={index} className="bg-gray-100 px-2 py-1 rounded">
                            <ThemedText className="text-gray-700 text-xs">{c}</ThemedText>
                          </View>
                        ))}
                      </View>
                    </View>
                  )}

                  {/* Type specific Review */}
                  {propertyData.type === 'rent' && (
                    <View className="bg-gray-50 rounded-xl p-4">
                      <ThemedText className="text-gray-800 font-semibold mb-2">Rent Details</ThemedText>
                      <ThemedText className="text-gray-700 text-sm">Duration: {propertyData.rentYears} years</ThemedText>
                    </View>
                  )}
                  {propertyData.type === 'booking' && (
                    <View className="bg-gray-50 rounded-xl p-4">
                      <ThemedText className="text-gray-800 font-semibold mb-2">Booking Details</ThemedText>
                      <ThemedText className="text-gray-700 text-sm">Max Days: {propertyData.bookingMaxDays || 'Unlimited'}</ThemedText>
                      <ThemedText className="text-gray-700 text-sm">Operating Hours: {propertyData.bookingOpenTime} - {propertyData.bookingCloseTime}</ThemedText>
                    </View>
                  )}
                  {/* Property Details Review */}
                  {(propertyData.propertySize || propertyData.bedrooms || propertyData.bathrooms) && (
                    <View className="bg-gray-50 rounded-xl p-4">
                      <ThemedText className="text-gray-800 font-semibold mb-2">Property Details</ThemedText>
                      <View className="gap-1">
                        {propertyData.propertySize && <ThemedText className="text-gray-700 text-sm"><ThemedText className="font-medium">Property Size:</ThemedText> {propertyData.propertySize}</ThemedText>}
                        {propertyData.lotSize && <ThemedText className="text-gray-700 text-sm"><ThemedText className="font-medium">Lot Size:</ThemedText> {propertyData.lotSize}</ThemedText>}
                        {propertyData.bedrooms && <ThemedText className="text-gray-700 text-sm"><ThemedText className="font-medium">Bedrooms:</ThemedText> {propertyData.bedrooms}</ThemedText>}
                        {propertyData.bathrooms && <ThemedText className="text-gray-700 text-sm"><ThemedText className="font-medium">Bathrooms:</ThemedText> {propertyData.bathrooms}</ThemedText>}
                        {propertyData.parking && <ThemedText className="text-gray-700 text-sm"><ThemedText className="font-medium">Parking:</ThemedText> {propertyData.parking}</ThemedText>}
                        {propertyData.floors && <ThemedText className="text-gray-700 text-sm"><ThemedText className="font-medium">Floors:</ThemedText> {propertyData.floors}</ThemedText>}
                        {propertyData.yearBuilt && <ThemedText className="text-gray-700 text-sm"><ThemedText className="font-medium">Year Built:</ThemedText> {propertyData.yearBuilt}</ThemedText>}
                        {propertyData.furnishing && <ThemedText className="text-gray-700 text-sm"><ThemedText className="font-medium">Furnishing:</ThemedText> {propertyData.furnishing}</ThemedText>}
                        {propertyData.utilities && <ThemedText className="text-gray-700 text-sm"><ThemedText className="font-medium">Utilities:</ThemedText> {propertyData.utilities}</ThemedText>}
                      </View>
                    </View>
                  )}

                  {/* Amenities Review */}
                  {propertyData.amenities.length > 0 && (
                    <View className="bg-gray-50 rounded-xl p-4">
                      <ThemedText className="text-gray-800 font-semibold mb-2">Amenities</ThemedText>
                      <View className="flex-row flex-wrap" style={{ gap: 8 }}>
                        {propertyData.amenities.map((amenity, index) => {
                          const amenityData = [
                            { name: 'Swimming Pool', icon: '🏊‍♂️' },
                            { name: 'Garden', icon: '🌳' },
                            { name: 'Gym', icon: '🏋️‍♂️' },
                            { name: 'Security', icon: '🔒' },
                            { name: 'Parking', icon: '🚗' },
                            { name: 'WiFi', icon: '📶' },
                            { name: 'Air Conditioning', icon: '❄️' }
                          ].find(a => a.name === amenity);
                          
                          return (
                            <View key={index} className="bg-primary-50 rounded-xl px-3 py-2 flex-row items-center border border-primary-100">
                              <ThemedText className="text-base mr-2">{amenityData?.icon || '🏠'}</ThemedText>
                              <ThemedText className="text-primary-800 text-sm font-medium">{amenity}</ThemedText>
                            </View>
                          );
                        })}
                      </View>
                    </View>
                  )}

                  {/* Media Review */}
                  <View className="bg-gray-50 rounded-xl p-4">
                    <ThemedText className="text-gray-800 font-semibold mb-2">Media</ThemedText>
                    
                    {/* Primary Image Review */}
                    {propertyData.primaryImage && (
                      <View className="mb-3">
                        <ThemedText className="text-gray-700 text-sm font-medium mb-2">Primary Image</ThemedText>
                        <Image source={{ uri: propertyData.primaryImage }} className="w-full h-32 rounded-lg" resizeMode="cover" />
                      </View>
                    )}
                    
                    <View className="gap-1">
                      <ThemedText className="text-gray-700 text-sm">Additional Photos: {propertyData.images.length}</ThemedText>
                      <ThemedText className="text-gray-700 text-sm">Videos: Will be available after creation</ThemedText>
                    </View>
                  </View>
                </View>
              </View>
            </View>
            </ScrollView>
          </View>
        </Swiper>
      </View>

     
      </ScrollView>
       {/* Controls at Bottom - Now part of scrollable content */}
       <View className="bg-white absolute bottom-0 left-0 right-0 px-6 py-3  border-t border-gray-100 mt-8">
        <View className="flex-row items-center justify-between">
          <TouchableOpacity 
            onPress={goPrev} 
            disabled={activeIndex === 0}
            className={`px-6 py-3 rounded-xl ${activeIndex === 0 ? 'bg-gray-100' : 'bg-gray-100'}`}
            style={activeIndex === 0 ? { opacity: 0.3 } : {}}
          >
            <ThemedText className={`font-semibold ${activeIndex === 0 ? 'text-gray-400' : 'text-gray-700'}`}>
              Back
            </ThemedText>
          </TouchableOpacity>

          {activeIndex < 3 ? (
            <Button title="Continue" onPress={goNext} variant="primary" size="md" />
          ) : (
            <Button 
              title="Create Property" 
              onPress={handleSubmit} 
              loading={isLoading} 
              variant="primary" 
              size="md" 
            />
          )}
        </View>
        </View>

        {/* Year Picker Bottom Sheet */}
        <BottomSheet visible={showYearPicker}
        snapPoints={['70%']}
         onClose={() => setShowYearPicker(false)} >
          <View className="px-4 py-4">
            <ThemedText className="text-lg font-semibold text-gray-800 mb-4">Select Rent Duration</ThemedText>
            <ScrollView showsVerticalScrollIndicator={false}>
              {[1, 2, 3, 4, 5].map((year) => (
                <TouchableOpacity
                  key={year}
                  onPress={() => {
                    updatePropertyData('rentYears', year.toString())
                    setShowYearPicker(false)
                  }}
                  className="py-4 px-4 border-b border-gray-100"
                  activeOpacity={0.7}
                >
                  <ThemedText className="text-gray-800 text-base">
                    {year} {year === 1 ? 'Year' : 'Years'}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </BottomSheet>
 
      </AppView>
    )
  }
   4