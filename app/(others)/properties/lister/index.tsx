import { AppView } from '@/components/AppView'
import PropertyCard from '@/components/cards/PropertyCard'
import { Header } from '@/components/Header'
import { BottomSheet } from '@/components/ui/BottomSheet'
import Input from '@/components/ui/input'
import { ThemedText } from '@/components/ui/ThemedText'
import { useToast } from '@/context/ToastContext'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectCurrentUser, updateUserProfile } from '@/store/slices/authSlice'
import { useUpdateProfileMutation } from '@/store/services/profileApi'
import { getErrorMessage } from '@/lib/error-handler'
import { useLocalSearchParams, useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Dimensions, Image, TouchableOpacity, View } from 'react-native'
import { RefreshControl, ScrollView } from 'react-native-gesture-handler'
import {
  CalendarIcon,
  CheckBadgeIcon,
  EnvelopeIcon,
  GlobeAltIcon,
  MapPinIcon,
  PencilIcon,
  PhoneIcon,
  PlusIcon,
  ShareIcon,
  StarIcon
} from 'react-native-heroicons/outline'
import { ChevronLeftIcon, HeartIcon as HeartSolid } from 'react-native-heroicons/solid'

const { width } = Dimensions.get('window')

export default function ListerProfileScreen() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const currentUser = useAppSelector(selectCurrentUser)
  const { showToast } = useToast()
  const params = useLocalSearchParams<{
    name?: string
    company?: string
    initials?: string
    memberSince?: string
  }>()

  // RTK Query mutation
  const [updateProfile, { isLoading: isUpdatingProfile }] = useUpdateProfileMutation()

  const [activeTab, setActiveTab] = useState<'about' | 'properties' | 'reviews'>('about')
  const [liked, setLiked] = useState(false)
  const [likedProperties, setLikedProperties] = useState<Set<string>>(new Set())
  const [writeReviewVisible, setWriteReviewVisible] = useState(false)
  const [newReviewText, setNewReviewText] = useState('')
  const [newReviewRating, setNewReviewRating] = useState(5)
  const [selectedProperty, setSelectedProperty] = useState('')

  // Edit states
  const [editAboutVisible, setEditAboutVisible] = useState(false)
  const [editContactVisible, setEditContactVisible] = useState(false)
  const [editSocialsVisible, setEditSocialsVisible] = useState(false)
  
  // Form states
  const [aboutText, setAboutText] = useState('')
  const [website, setWebsite] = useState('')
  const [facebook, setFacebook] = useState('')
  const [instagram, setInstagram] = useState('')
  const [linkedin, setLinkedin] = useState('')

  // Get user data from Redux or use params/defaults
  const listerData = {
    name: currentUser?.businessName || params.name || 'Your Business Name',
    initials: currentUser?.businessName ? currentUser.businessName.slice(0, 2).toUpperCase() : params.initials || 'YB',
    memberSince: params.memberSince || '2025',
    bio: currentUser?.bio || null,
    coverImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=2070&q=80',
    profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    location: currentUser?.city && currentUser?.region ? `${currentUser.city}, ${currentUser.region}` : 'Not set yet',
    propertiesCount: 24,
    rating: 4.8,
    reviewsCount: 156,
    website: currentUser?.website || null,
    socials: {
      facebook: currentUser?.facebook || null,
      instagram: currentUser?.instagram || null,
      linkedin: currentUser?.linkedin || null
    },
    stats: {
      propertiesSold: 156,
      propertiesRented: 89,
      yearsActive: 10
    },
    isVerified: true // You can add verification logic here
  }

  // Mock properties by this lister
  const listerProperties = [
    {
      id: '1',
      title: 'Modern 3-Bedroom Villa',
      location: 'East Legon, Accra',
      price: 'GHS 850,000',
      deposit: 'GHS 255,000',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2070&q=80',
      type: 'sell' as const,
      bedrooms: 3,
      bathrooms: 2,
      garage: 2,
      area: '250 m²',
      liked: likedProperties.has('1'),
      onToggleLike: () => toggleLike('1'),
      onPress: () => openPropertyDetails('1')
    },
    {
      id: '2',
      title: 'Luxury Apartment Complex',
      location: 'Cantonments, Accra',
      price: 'GHS 4,500',
      deposit: 'GHS 1,350',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2070&q=80',
      type: 'rent' as const,
      bedrooms: 2,
      bathrooms: 2,
      garage: 1,
      area: '180 m²',
      liked: likedProperties.has('2'),
      onToggleLike: () => toggleLike('2'),
      onPress: () => openPropertyDetails('2')
    },
    {
      id: '3',
      title: 'Gated Community House',
      location: 'Kasoa, Central Region',
      price: 'GHS 650,000',
      deposit: 'GHS 195,000',
      image: 'https://images.unsplash.com/photo-1600585154340-1e4e6fcba4f6?auto=format&fit=crop&w=2070&q=80',
      type: 'sell' as const,
      bedrooms: 4,
      bathrooms: 3,
      garage: 2,
      area: '320 m²',
      liked: likedProperties.has('3'),
      onToggleLike: () => toggleLike('3'),
      onPress: () => openPropertyDetails('3')
    }
  ]

  // Mock reviews for the lister
  const [reviews, setReviews] = useState([
    {
      id: '1',
      name: 'Ama Boateng',
      date: '2 weeks ago',
      rating: 5,
      text: 'Excellent service! Regal Properties helped us find our dream home. Very professional and responsive team.',
      property: 'Modern 3-Bedroom Villa'
    },
    {
      id: '2',
      name: 'Kofi Mensah',
      date: '1 month ago',
      rating: 4,
      text: 'Great experience overall. The property was exactly as described. Would recommend to anyone looking for quality homes.',
      property: 'Luxury Apartment Complex'
    },
    {
      id: '3',
      name: 'Akosua Owusu',
      date: '2 months ago',
      rating: 5,
      text: 'Outstanding customer service and beautiful properties. The team was very helpful throughout the entire process.',
      property: 'Gated Community House'
    }
  ])

  const toggleLike = (propertyId: string) => {
    setLikedProperties(prev => {
      const newSet = new Set(prev)
      if (newSet.has(propertyId)) {
        newSet.delete(propertyId)
      } else {
        newSet.add(propertyId)
      }
      return newSet
    })
  }

  const openPropertyDetails = (propertyId: string) => {
    const property = listerProperties.find(p => p.id === propertyId)
    if (property) {
      router.push({
        pathname: '/(others)/properties/[details]',
        params: {
          details: property.id,
          title: property.title,
          price: property.price,
          location: property.location,
          type: property.type,
          image: property.image
        }
      })
    }
  }

  const handleWriteReview = () => {
    setWriteReviewVisible(true)
  }

  const handleSubmitReview = () => {
    if (!newReviewText.trim()) return
    
    const newReview = {
      id: String(Date.now()),
      name: 'You',
      date: 'Just now',
      rating: newReviewRating,
      text: newReviewText.trim(),
      property: selectedProperty || 'General Service'
    }
    
    setReviews(prev => [newReview, ...prev])
    setNewReviewText('')
    setNewReviewRating(5)
    setSelectedProperty('')
    setWriteReviewVisible(false)
  }

  // Edit handlers
  const handleEditAbout = () => {
    setAboutText(listerData.bio || '')
    setEditAboutVisible(true)
  }

  const handleSaveAbout = async () => {
    if (aboutText.length > 500) {
      showToast('About text cannot exceed 500 characters', 'error')
      return
    }

    try {
      console.log('Updating bio:', aboutText)
      
      const result = await updateProfile({
        bio: aboutText,
      }).unwrap()

      console.log('Bio update response:', result)

      // Update user profile in Redux with the response from API
      dispatch(updateUserProfile({
        bio: result.user.bio,
      }))
      
      showToast(result.message || 'About section updated successfully!', 'success')
      setEditAboutVisible(false)
    } catch (error: any) {
      console.error('Update bio error:', error)
      
      const message = getErrorMessage(error)
      showToast(message, 'error')
    }
  }

  const handleEditContact = () => {
    setWebsite(listerData.website || '')
    setEditContactVisible(true)
  }

  const handleSaveContact = async () => {
    try {
      console.log('Updating website:', website)
      
      const result = await updateProfile({
        website: website,
      }).unwrap()

      console.log('Website update response:', result)

      // Update user profile in Redux with the response from API
      dispatch(updateUserProfile({
        website: result.user.website,
      }))
      
      showToast(result.message || 'Website updated successfully!', 'success')
      setEditContactVisible(false)
    } catch (error: any) {
      console.error('Update website error:', error)
      
      const message = getErrorMessage(error)
      showToast(message, 'error')
    }
  }

  const handleEditSocials = () => {
    setFacebook(listerData.socials.facebook || '')
    setInstagram(listerData.socials.instagram || '')
    setLinkedin(listerData.socials.linkedin || '')
    setEditSocialsVisible(true)
  }

  const handleSaveSocials = async () => {
    try {
      console.log('Updating social media:', { facebook, instagram, linkedin })
      
      const result = await updateProfile({
        facebook: facebook,
        instagram: instagram,
        linkedin: linkedin,
      }).unwrap()

      console.log('Social media update response:', result)

      // Update user profile in Redux with the response from API
      dispatch(updateUserProfile({
        facebook: result.user.facebook,
        instagram: result.user.instagram,
        linkedin: result.user.linkedin,
      }))
      
      showToast(result.message || 'Social media updated successfully!', 'success')
      setEditSocialsVisible(false)
    } catch (error: any) {
      console.error('Update social media error:', error)
      
      const message = getErrorMessage(error)
      showToast(message, 'error')
    }
  }

  return (

      <AppView useSafeArea  withPadding={false} centered={false}>

        
<Header
            title="Lister Profile"
            leftComponent={
              <TouchableOpacity onPress={() => router.back()}>
                <ChevronLeftIcon size={24} color="#000" />
              </TouchableOpacity>
            }
            rightComponent={
              <TouchableOpacity onPress={() => {}} className="p-2">
                <ShareIcon size={20} color="#000" />
              </TouchableOpacity>
            }
            className="bg-white border-b px-3 border-gray-100"
          />
        <ScrollView 
         className="pb-24 "
         showsVerticalScrollIndicator={false}
         contentContainerStyle={{ flexGrow: 1 }}
         style={{ flex: 1 }}
         keyboardShouldPersistTaps="handled"
         refreshControl={<RefreshControl refreshing={false} onRefresh={() => {}} />}
         >
          
     

          {/* Cover Image */}
          <View className="relative">
            <Image 
              source={{ uri: listerData.coverImage }} 
              className="w-full h-48" 
              resizeMode="cover" 
            />
            <View 
              className="absolute inset-0"
              style={{ backgroundColor: 'rgba(0, 0, 0, 0.2)' }}
            />
            
            {/* Profile Image */}
            <View className="absolute -bottom-12 left-6">
              <View className="w-24 h-24 rounded-full border-4 border-white bg-gray-200 overflow-hidden">
                <Image 
                  source={{ uri: listerData.profileImage }} 
                  className="w-full h-full" 
                  resizeMode="cover" 
                />
              </View>
            </View>

            {/* Follow Button */}
            <View className="absolute bottom-4 right-6">
              <TouchableOpacity 
                onPress={() => setLiked(!liked)}
                className={`px-6 py-2 rounded-full ${liked ? 'bg-red-500' : 'bg-white'}`}
                activeOpacity={0.8}
              >
                <View className="flex-row items-center">
                  <HeartSolid size={16} color={liked ? '#FFFFFF' : '#EF4444'} />
                  <ThemedText className={`ml-2 font-semibold ${liked ? 'text-white' : 'text-red-500'}`}>
                    {liked ? 'Following' : 'Follow'}
                  </ThemedText>
                </View>
              </TouchableOpacity>
            </View>
          </View>

          {/* Profile Info */}
          <View className="px-6 pt-16 ">
            <View className="flex-row items-start justify-between mb-4">
              <View className="flex-1">
                <View className="flex-row gap-3 items-center mb-1">
                  <ThemedText className="text-xl font-bold text-gray-900">{listerData.name}</ThemedText>
                  {listerData.isVerified && (
                    <CheckBadgeIcon size={24} color="#10B981" className="ml-2" />
                  )}
                </View>
                <View className="flex-row items-center mt-1">
                  <MapPinIcon size={16} color="#6B7280" />
                  <ThemedText className="text-gray-600 text-sm ml-1">{listerData.location}</ThemedText>
                </View>
                <View className="flex-row items-center mt-1">
                  <CalendarIcon size={16} color="#6B7280" />
                  <ThemedText className="text-gray-600 text-sm ml-1">Member since {listerData.memberSince}</ThemedText>
                </View>
              </View>
              
              {/* Rating */}
              <View className="items-end">
                <View className="flex-row items-center">
                  <StarIcon size={16} color="#F59E0B" />
                  <ThemedText className="text-gray-900 font-semibold ml-1">{listerData.rating}</ThemedText>
                </View>
                <ThemedText className="text-gray-600 text-sm">{listerData.reviewsCount} reviews</ThemedText>
              </View>
            </View>

            {/* Stats */}
            <View className="flex-row justify-between bg-white rounded-xl p-4 mb-4" style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 }}>
              <View className="items-center">
                <ThemedText className="text-2xl font-bold text-gray-900">{listerData.stats.propertiesSold}</ThemedText>
                <ThemedText className="text-gray-600 text-sm">Properties Sold</ThemedText>
              </View>
              <View className="items-center">
                <ThemedText className="text-2xl font-bold text-gray-900">{listerData.stats.propertiesRented}</ThemedText>
                <ThemedText className="text-gray-600 text-sm">Properties Rented</ThemedText>
              </View>
              <View className="items-center">
                <ThemedText className="text-2xl font-bold text-gray-900">{listerData.stats.yearsActive}</ThemedText>
                <ThemedText className="text-gray-600 text-sm">Years Active</ThemedText>
              </View>
            </View>

            {/* Tabs */}
            <View className="flex-row mb-4">
              {(['about', 'properties', 'reviews'] as const).map((tab) => (
                <TouchableOpacity 
                  key={tab} 
                  onPress={() => setActiveTab(tab)} 
                  className={`flex-1 py-3 rounded-xl mx-1 ${activeTab === tab ? 'bg-primary-100' : 'bg-gray-100'}`}
                  activeOpacity={0.8}
                >
                  <ThemedText className={`text-center text-sm font-medium ${activeTab === tab ? 'text-white' : 'text-gray-700'}`}>
                    {tab === 'about' ? 'About' : tab === 'properties' ? `Properties (${listerData.propertiesCount})` : 'Reviews'}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </View>

            {/* Tab Content */}
            {activeTab === 'about' && (
              <View className="gap-4 mb-5">
                {/* Bio */}
                <View className="bg-white rounded-xl p-4" style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 }}>
                  <View className="flex-row items-center justify-between mb-2">
                    <ThemedText className="text-gray-800 font-semibold">About</ThemedText>
                    <TouchableOpacity onPress={handleEditAbout} className="p-1">
                      <PencilIcon size={16} color="#6B7280" />
                    </TouchableOpacity>
                  </View>
                  <ThemedText className="text-gray-700 text-sm leading-6">
                    {listerData.bio || 'Bio not added'}
                  </ThemedText>
                </View>

                {/* Contact Info */}
                <View className="bg-white rounded-xl p-4" style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 }}>
                  <View className="flex-row items-center justify-between mb-3">
                    <ThemedText className="text-gray-800 font-semibold">Contact Information</ThemedText>
                    <TouchableOpacity onPress={handleEditContact} className="p-1">
                      <PencilIcon size={16} color="#6B7280" />
                    </TouchableOpacity>
                  </View>
                  <View style={{ gap: 12 }}>
                    {/* Address Information */}
                    <View className="flex-row items-start">
                      <MapPinIcon size={18} color="#6B7280" className="mt-0.5" />
                      <View className="ml-3 flex-1">
                        <ThemedText className="text-gray-700 text-sm">
                          {currentUser?.streetAddress || 'Not set yet'}
                        </ThemedText>
                        <ThemedText className="text-gray-700 text-sm">
                          {currentUser?.city && currentUser?.region 
                            ? `${currentUser.city}, ${currentUser.region}` 
                            : 'Not set yet'
                          }
                        </ThemedText>
                        <ThemedText className="text-gray-700 text-sm">
                          {currentUser?.postalCode || 'Not set yet'}
                        </ThemedText>
                      </View>
                    </View>
                    
                    {/* Phone */}
                    <View className="flex-row items-center">
                      <PhoneIcon size={18} color="#6B7280" />
                      <ThemedText className="text-gray-700 text-sm ml-3">
                        {currentUser?.phone || 'Not set yet'}
                      </ThemedText>
                    </View>
                    
                    {/* Email */}
                    <View className="flex-row items-center">
                      <EnvelopeIcon size={18} color="#6B7280" />
                      <ThemedText className="text-gray-700 text-sm ml-3">
                        {currentUser?.email || 'Not set yet'}
                      </ThemedText>
                    </View>
                    
                    {/* Website */}
                    <View className="flex-row items-center">
                      <GlobeAltIcon size={18} color="#6B7280" />
                      <ThemedText className="text-gray-700 text-sm ml-3">
                        {listerData.website || 'Not set yet'}
                      </ThemedText>
                    </View>
                  </View>
                </View>

                {/* Social Media */}
                <View className="bg-white rounded-xl p-4" style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 }}>
                  <View className="flex-row items-center justify-between mb-3">
                    <ThemedText className="text-gray-800 font-semibold">Social Media</ThemedText>
                    <TouchableOpacity onPress={handleEditSocials} className="p-1">
                      <PencilIcon size={16} color="#6B7280" />
                    </TouchableOpacity>
                  </View>
                  <View style={{ gap: 12 }}>
                    <TouchableOpacity className="flex-row items-center" activeOpacity={0.8}>
                      <View className="w-8 h-8 bg-blue-600 rounded-full items-center justify-center">
                        <ThemedText className="text-white text-xs font-bold">f</ThemedText>
                      </View>
                      <ThemedText className="text-gray-700 text-sm ml-3">
                        Facebook: {listerData.socials.facebook ? `@${listerData.socials.facebook}` : 'Not set yet'}
                      </ThemedText>
                    </TouchableOpacity>
                    <TouchableOpacity className="flex-row items-center" activeOpacity={0.8}>
                      <View className="w-8 h-8 bg-pink-600 rounded-full items-center justify-center">
                        <ThemedText className="text-white text-xs font-bold">@</ThemedText>
                      </View>
                      <ThemedText className="text-gray-700 text-sm ml-3">
                        Instagram: {listerData.socials.instagram ? `@${listerData.socials.instagram}` : 'Not set yet'}
                      </ThemedText>
                    </TouchableOpacity>
                    <TouchableOpacity className="flex-row items-center" activeOpacity={0.8}>
                      <View className="w-8 h-8 bg-blue-700 rounded-full items-center justify-center">
                        <ThemedText className="text-white text-xs font-bold">in</ThemedText>
                      </View>
                      <ThemedText className="text-gray-700 text-sm ml-3">
                        LinkedIn: {listerData.socials.linkedin || 'Not set yet'}
                      </ThemedText>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )}

            {activeTab === 'properties' && (
              <View>
                <ThemedText className="text-gray-800 font-semibold mb-3">Properties ({listerData.propertiesCount})</ThemedText>
                <View style={{ gap: 16 }}>
                  {listerProperties.map((property) => (
                    <PropertyCard key={property.id} {...property} />
                  ))}
                </View>
              </View>
            )}

            {activeTab === 'reviews' && (
              <View className='gap-4 mb-5'>
                <View className="flex-row items-center justify-between mb-3">
                  <ThemedText className="text-gray-800 font-semibold">Reviews ({reviews.length})</ThemedText>
                  <TouchableOpacity 
                    onPress={handleWriteReview}
                    className="bg-primary-100 py-2 px-4 rounded-xl"
                    activeOpacity={0.8}
                  >
                    <ThemedText className="text-white font-medium text-sm">Write Review</ThemedText>
                  </TouchableOpacity>
                </View>
                <View style={{ gap: 16 }}>
                  {reviews.map((review) => (
                    <View key={review.id} className="bg-white rounded-xl p-4" style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 }}>
                      <View className="flex-row items-center justify-between mb-2">
                        <View className="flex-row items-center">
                          <View className="w-8 h-8 rounded-full bg-gray-100 items-center justify-center mr-3">
                            <ThemedText className="text-gray-700 text-xs font-bold">
                              {review.name.split(' ').map(p => p[0]).join('').slice(0, 2)}
                            </ThemedText>
                          </View>
                          <View>
                            <ThemedText className="text-gray-800 text-sm font-medium">{review.name}</ThemedText>
                            <ThemedText className="text-gray-500 text-xs">{review.date}</ThemedText>
                          </View>
                        </View>
                        <View className="flex-row items-center">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <StarIcon key={i} size={14} color={i < review.rating ? '#F59E0B' : '#D1D5DB'} />
                          ))}
                        </View>
                      </View>
                      <ThemedText className="text-gray-700 text-sm mb-2">{review.text}</ThemedText>
                      <View className="bg-gray-50 rounded-lg p-2">
                        <ThemedText className="text-gray-600 text-xs">Property: {review.property}</ThemedText>
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </View>
        </ScrollView>
  

      {/* Edit About Bottom Sheet */}
      <BottomSheet
        visible={editAboutVisible}
        onClose={() => setEditAboutVisible(false)}
        title="Edit About Section"
        snapPoints={["90%"]}
        closeOnBackdropPress={false}
        initialSnapIndex={0}
      >
        <ScrollView 
          className="flex-1" 
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: 100 }}
        >
          <View className="px-4 py-4">
            <ThemedText className="text-gray-800 font-medium mb-4">About Your Business</ThemedText>
            <ThemedText className="text-gray-600 text-sm mb-8">
              Tell potential clients about your business, experience, and what makes you unique. (Max 500 characters)
            </ThemedText>
            
            <View className="relative mb-6">
              <Input
                value={aboutText}
                onChangeText={setAboutText}
                placeholder="Describe your business, experience, and specialties..."
                multiline
                numberOfLines={6}
                className="h-64"
                maxLength={500}
              />
              <View className="absolute bottom-2 right-2 bg-gray-100 px-2 py-1 rounded">
                <ThemedText className={`text-xs ${aboutText.length > 450 ? 'text-red-500' : 'text-gray-500'}`}>
                  {aboutText.length}/500
                </ThemedText>
              </View>
            </View>
            
            <TouchableOpacity
              onPress={handleSaveAbout}
              className="bg-primary-100 py-3 rounded-xl items-center mt-4"
              activeOpacity={0.85}
              disabled={isUpdatingProfile}
            >
              <ThemedText className="text-white font-semibold">
                {isUpdatingProfile ? 'Saving...' : 'Save Changes'}
              </ThemedText>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </BottomSheet>

      {/* Edit Contact Bottom Sheet */}
      <BottomSheet
        visible={editContactVisible}
        onClose={() => setEditContactVisible(false)}
        title="Edit Contact Information"
        snapPoints={["90%"]}
        initialSnapIndex={0}
      >
        <ScrollView 
          className="flex-1" 
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: 100 }}
        >
          <View className="px-4 py-4">
            <ThemedText className="text-gray-800 font-medium mb-8">Update your website</ThemedText>
              
            <Input
              label="Website"
              value={website}
              onChangeText={setWebsite}
              placeholder="www.yourbusiness.com"
              autoCapitalize="none"
              className='mb-4'
            />
          
            <TouchableOpacity
              onPress={handleSaveContact}
              className="bg-primary-100 py-3 rounded-xl items-center mt-6 mb-8"
              activeOpacity={0.85}
              disabled={isUpdatingProfile}
            >
              <ThemedText className="text-white font-semibold">
                {isUpdatingProfile ? 'Saving...' : 'Save Changes'}
              </ThemedText>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </BottomSheet>

      {/* Edit Socials Bottom Sheet */}
      <BottomSheet
        visible={editSocialsVisible}
        onClose={() => setEditSocialsVisible(false)}
        title="Edit Social Media"
        snapPoints={["90%"]}
        initialSnapIndex={0}
      >
        <ScrollView 
          className="flex-1" 
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: 100 }}
        >
          <View className="px-4 py-4">
            <ThemedText className="text-gray-800 font-medium mb-8">Update your social media profiles</ThemedText>
            
            <Input
              label="Facebook"
              value={facebook}
              onChangeText={setFacebook}
              placeholder="yourbusiness"
                autoCapitalize="none"
                className='mb-4'
            />
            
            <Input
              label="Instagram"
              value={instagram}
              onChangeText={setInstagram}
              placeholder="yourbusiness_gh"
              autoCapitalize="none"
              className='mb-4'
            />
            
            <Input
              label="LinkedIn"
              value={linkedin}
              onChangeText={setLinkedin}
              placeholder="your-business-ltd"
              autoCapitalize="none"
            />
            
            <TouchableOpacity
              onPress={handleSaveSocials}
              className="bg-primary-100 py-3 rounded-xl items-center mt-6"
              activeOpacity={0.85}
              disabled={isUpdatingProfile}
            >
              <ThemedText className="text-white font-semibold">
                {isUpdatingProfile ? 'Saving...' : 'Save Changes'}
              </ThemedText>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </BottomSheet>

      {/* Write Review Bottom Sheet */}
      <BottomSheet
        visible={writeReviewVisible}
        onClose={() => setWriteReviewVisible(false)}
        title="Write a Review"
        snapPoints={["80%"]}
        initialSnapIndex={0}
      >
        <ScrollView 
          className="flex-1" 
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: 100 }}
        >
          <View className="px-4 py-4">
            <ThemedText className="text-gray-800 font-medium mb-4">Your Rating</ThemedText>
            <View className="flex-row items-center mb-8">
              {([1,2,3,4,5] as const).map((n) => (
                <TouchableOpacity key={n} onPress={() => setNewReviewRating(n)} className="mr-1">
                  <StarIcon size={28} color={n <= newReviewRating ? '#F59E0B' : '#D1D5DB'} />
                </TouchableOpacity>
              ))}
            </View>

            <ThemedText className="text-gray-800 font-medium mb-4">Property (Optional)</ThemedText>
            <View className="flex-row flex-wrap mb-8" style={{ gap: 8 }}>
            {listerProperties.map((property) => (
              <TouchableOpacity
                key={property.id}
                onPress={() => setSelectedProperty(property.title)}
                className={`px-3 py-2 rounded-full border ${
                  selectedProperty === property.title 
                    ? 'bg-primary-100 border-primary-200' 
                    : 'bg-gray-100 border-gray-200'
                }`}
                activeOpacity={0.8}
              >
                <ThemedText className={`text-xs ${
                  selectedProperty === property.title ? 'text-white' : 'text-gray-700'
                }`}>
                  {property.title}
                </ThemedText>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              onPress={() => setSelectedProperty('')}
              className={`px-3 py-2 rounded-full border ${
                selectedProperty === '' 
                  ? 'bg-primary-100 border-primary-200' 
                  : 'bg-gray-100 border-gray-200'
              }`}
              activeOpacity={0.8}
            >
              <ThemedText className={`text-xs ${
                selectedProperty === '' ? 'text-white' : 'text-gray-700'
              }`}>
                General Service
              </ThemedText>
            </TouchableOpacity>
          </View>

          <Input
            label="Your Review"
            value={newReviewText}
            onChangeText={setNewReviewText}
            placeholder="Share your experience with this lister..."
            multiline
          />
          
            <TouchableOpacity
              onPress={handleSubmitReview}
              className="bg-primary-100 py-3 rounded-xl items-center mt-6"
              activeOpacity={0.85}
            >
              <ThemedText className="text-white font-semibold">Submit Review</ThemedText>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </BottomSheet>

      {/* Floating Action Button for Add Property */}
      <TouchableOpacity
        className="absolute bottom-24 right-6 w-14 h-14 bg-primary-100 rounded-full items-center justify-center"
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 8,
          zIndex: 1000,
        }}
        activeOpacity={0.8}
        onPress={() => router.push('/(others)/properties/create')}
      >
        <PlusIcon size={24} color="white" />
      </TouchableOpacity>
      </AppView>
  )
}