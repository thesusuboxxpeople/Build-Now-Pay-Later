import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import { BottomSheet } from '@/components/ui/BottomSheet'
import { ThemedText } from '@/components/ui/ThemedText'
import Input from '@/components/ui/input'
import { useToast } from '@/context/ToastContext'
import { useAppSelector } from '@/store/hooks'
import { selectCurrentUser } from '@/store/slices/authSlice'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { VideoView, useVideoPlayer } from 'expo-video'
import React, { useMemo, useState } from 'react'
import { Dimensions, Image, ScrollView, TouchableOpacity, View } from 'react-native'
import { RefreshControl } from 'react-native-gesture-handler'
import { AcademicCapIcon, BuildingLibraryIcon, BuildingOfficeIcon, CalendarIcon, ChevronLeftIcon, EyeIcon, MapPinIcon, PlusIcon, StarIcon } from 'react-native-heroicons/outline'
import { HeartIcon as HeartSolid } from 'react-native-heroicons/solid'

const { width } = Dimensions.get('window')

export default function PropertyDetailsScreen() {
  const router = useRouter()
  const currentUser = useAppSelector(selectCurrentUser)
  const { showToast } = useToast()
  const params = useLocalSearchParams<{
    id?: string
    title?: string
    price?: string
    location?: string
    type?: 'rent' | 'sell' | 'booking' | ''
    image?: string
  }>()

  // Check if user is a lister
  const isLister = currentUser?.customerType === 'lister' || currentUser?.role === 'lister'

  const [mediaTab, setMediaTab] = useState<'images' | 'videos'>('images')
  const [activeTab, setActiveTab] = useState<'overview' | 'details' | 'reviews' | 'price'>('overview')
  const [liked, setLiked] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [writeVisible, setWriteVisible] = useState(false)
  const [scheduleViewingVisible, setScheduleViewingVisible] = useState(false)
  const [preferredDate, setPreferredDate] = useState('')
  const [preferredTime, setPreferredTime] = useState('')
  const [viewingNotes, setViewingNotes] = useState('')
  type Review = { id: string; name: string; date: string; rating: number; text: string; liked: boolean }
  const [reviews, setReviews] = useState<Review[]>([
    { id: 'r1', name: 'Ama Boateng', date: 'Sep 20, 2025', rating: 5, text: 'Beautiful home in a quiet community. Loved the finishing.', liked: false },
    { id: 'r2', name: 'Kofi Mensah', date: 'Aug 14, 2025', rating: 4, text: 'Great location, close to everything. Parking is a bit tight.', liked: false },
    { id: 'r3', name: 'Akosua Owusu', date: 'Jul 03, 2025', rating: 5, text: 'Very modern and clean. Highly recommended!', liked: false },
    { id: 'r4', name: 'Yaw Asare', date: 'Jun 11, 2025', rating: 3, text: 'Good value for money. Could improve on water pressure.', liked: false },
    { id: 'r5', name: 'Efua Naa', date: 'May 27, 2025', rating: 4, text: 'Security is top-notch. Family friendly area.', liked: false },
  ])
  const [newReviewText, setNewReviewText] = useState('')
  const [newReviewRating, setNewReviewRating] = useState(5)

  const images = useMemo(() => {
    // Mock images; first slot from param image if present
    const base = params.image ? [params.image] : []
    return [
      ...base,
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&w=2070&q=80',
      'https://images.unsplash.com/photo-1600585154340-1e4e6fcba4f6?auto=format&fit=crop&w=2070&q=80',
      'https://images.unsplash.com/photo-1600585154154-1a53a78fbb1d?auto=format&fit=crop&w=2070&q=80',
    ]
  }, [params.image])

  const videos = useMemo(() => {
    // Mock videos
    return [
      'https://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4',
      'https://d23dyxeqlo5psv.cloudfront.net/for_bigger_joyrides.mp4',
    ]
  }, [])

  // Create video players for each video - hooks must be called at the top level
  const videoPlayer1 = useVideoPlayer(videos[0])
  const videoPlayer2 = useVideoPlayer(videos[1])
  const videoPlayers = [videoPlayer1, videoPlayer2]

  const actionLabel = params.type === 'rent' ? 'Rent Now' : params.type === 'sell' ? 'Buy Now' : 'Book Viewing'
  const badgeColor = params.type === 'rent' ? '#10B981' : params.type === 'sell' ? '#1E5BF2' : '#8B5CF6'

  const handleAddProperty = () => {
    router.push('/(others)/properties/create')
  }

  const handleScheduleViewing = () => {
    setScheduleViewingVisible(true)
  }

  const handleSubmitViewing = () => {
    if (!preferredDate || !preferredTime) {
      showToast('Please select your preferred date and time', 'error')
      return
    }
    
    // Simulate API call
    setTimeout(() => {
      setScheduleViewingVisible(false)
      setPreferredDate('')
      setPreferredTime('')
      setViewingNotes('')
      showToast('Viewing request submitted! You will be notified when the lister accepts your request.', 'success')
    }, 1000)
  }

  return (

      <AppView useSafeArea  withPadding={false} centered={false}>
              <Header
          title={params.title || 'Property Details'}
          leftComponent={
            <TouchableOpacity onPress={() => router.back()}>
              <ChevronLeftIcon size={24} color="#000" />
            </TouchableOpacity>
          }
          className="bg-white border-b px-3 border-gray-100"
        />
        <ScrollView 
         showsVerticalScrollIndicator={false}
         contentContainerStyle={{ flexGrow: 1, paddingBottom: 120}}
         style={{ flex: 1 }}
         keyboardShouldPersistTaps="handled"
         refreshControl={<RefreshControl refreshing={false} onRefresh={() => {}} />}
        >


        {/* Media Tabs */}
        <View className="flex-row px-2 my-2">
          {(['images','videos'] as const).map((tab) => (
            <TouchableOpacity key={tab} onPress={() => { setMediaTab(tab); setCurrentIndex(0) }} className={`flex-1 py-3 rounded-xl mx-1 ${mediaTab===tab?'bg-primary-100':'bg-gray-100'}`}>
              <ThemedText className={`text-center text-sm font-medium ${mediaTab===tab?'text-white':'text-gray-700'}`}>
                {tab === 'images' ? 'Images' : 'Videos'}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>

        {/* Media Slider */}
        {mediaTab === 'images' ? (
          <>
            <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}
              onScroll={(e) => {
                const idx = Math.round(e.nativeEvent.contentOffset.x / width)
                setCurrentIndex(idx)
              }}
              scrollEventThrottle={16}
            >
              {images.map((uri, idx) => (
                <View key={idx} style={{ width }} className="bg-gray-100">
                  <Image source={{ uri }} className="w-full h-64" resizeMode="cover" />
                </View>
              ))}
            </ScrollView>
            <View className="flex-row items-center justify-center mt-2 mb-3">
              {images.map((_, idx) => (
                <View key={idx} className="mx-0.5 rounded-full" style={{ width: 6, height: 6, backgroundColor: idx === currentIndex ? '#1E5BF2' : '#E5E7EB' }} />
              ))}
            </View>
          </>
        ) : (
          <>
            <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}
              onScroll={(e) => {
                const idx = Math.round(e.nativeEvent.contentOffset.x / width)
                setCurrentIndex(idx)
              }}
              scrollEventThrottle={16}
            >
              {videos.map((uri, idx) => (
                <View key={idx} style={{ width }} className="bg-black items-center justify-center">
                  <VideoView
                    player={videoPlayers[idx]}
                    style={{ width: width, height: 256 }}
                    allowsFullscreen
                    allowsPictureInPicture
                    contentFit="cover"
                  />
                </View>
              ))}
            </ScrollView>
            <View className="flex-row items-center justify-center mt-2 mb-3">
              {videos.map((_, idx) => (
                <View key={idx} className="mx-0.5 rounded-full" style={{ width: 6, height: 6, backgroundColor: idx === currentIndex ? '#1E5BF2' : '#E5E7EB' }} />
              ))}
            </View>
          </>
        )}

        {/* Title, Price, Meta */}
        <View className="px-6">
          <View className="flex-row items-start justify-between mb-2">
            <View className="flex-1 pr-3">
              <ThemedText className="text-xl font-bold text-gray-900">{params.title}</ThemedText>
              <ThemedText className="text-gray-600 text-sm mt-1">{params.location}</ThemedText>
            </View>
            <View className="items-end">
              {!!params.type && (
                <View className="px-2 py-1 rounded-full mb-2" style={{ backgroundColor: badgeColor }}>
                  <ThemedText className="text-white text-xs font-semibold">
                    {params.type === 'rent' ? 'For Rent' : params.type === 'sell' ? 'For Sale' : 'Booking'}
                  </ThemedText>
                </View>
              )}
              <ThemedText className="text-xl font-bold" style={{ color: '#1E5BF2' }}>{params.price}</ThemedText>
            </View>
          </View>

          {/* Views + Like */}
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-row items-center">
              <EyeIcon size={18} color="#6B7280" />
              <ThemedText className="text-gray-600 text-sm ml-2">2,345 views</ThemedText>
            </View>
            <TouchableOpacity onPress={() => setLiked((v) => !v)} className="w-9 h-9 rounded-full bg-gray-100 items-center justify-center">
                <HeartSolid size={20} color={liked ? '#EF4444' : '#6B7280'} />
            </TouchableOpacity>
          </View>

          {/* Tabs */}
          <View className="flex-row mb-3">
            {(['overview','details','reviews','price'] as const).map((tab) => (
              <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} className={`flex-1 py-2 rounded-xl mx-0.5 ${activeTab===tab?'bg-primary-100':'bg-gray-100'}`}>
                <ThemedText className={`text-center text-xs font-medium ${activeTab===tab?'text-white':'text-gray-700'}`}>
                  {tab === 'overview' ? 'Overview' : tab === 'details' ? 'Details' : tab === 'reviews' ? 'Reviews' : 'Price'}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </View>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <View className="bg-white rounded-2xl p-4 border border-gray-100">
              <ThemedText className="text-gray-800 font-semibold mb-2">Overview</ThemedText>
              <ThemedText className="text-gray-700 text-sm mb-3">
                Modern family home in a serene, gated community with 24/7 security, landscaped gardens, and easy access to essential services.
              </ThemedText>
              <ThemedText className="text-gray-800 font-semibold mb-2">Proximity</ThemedText>
              <View className="bg-gray-50 rounded-xl p-3 border border-gray-100 mb-3">
                <View className="flex-row items-center mb-2">
                  <MapPinIcon size={18} color="#6B7280" />
                  <ThemedText className="text-gray-700 text-sm ml-2">200m to main road</ThemedText>
                </View>
                <View className="flex-row items-center mb-2">
                  <BuildingOfficeIcon size={18} color="#6B7280" />
                  <ThemedText className="text-gray-700 text-sm ml-2">0.8km to MaxMart Supermarket</ThemedText>
                </View>
                <View className="flex-row items-center mb-2">
                  <AcademicCapIcon size={18} color="#6B7280" />
                  <ThemedText className="text-gray-700 text-sm ml-2">1.2km to community school</ThemedText>
                </View>
                <View className="flex-row items-center">
                  <BuildingLibraryIcon size={18} color="#6B7280" />
                  <ThemedText className="text-gray-700 text-sm ml-2">1.5km to clinic/hospital</ThemedText>
                </View>
              </View>
              <ThemedText className="text-gray-800 font-semibold mb-2">Condition</ThemedText>
              <View className="flex-row flex-wrap" style={{ rowGap: 8 }}>
                {['Newly Built','Furnished','Gated Community','All Utilities Available'].map((a) => (
                  <View key={a} className="bg-gray-100 px-3 py-1 rounded-full mr-2 mb-2">
                    <ThemedText className="text-gray-700 text-xs">{a}</ThemedText>
                  </View>
                ))}
              </View>

                    {/* Lister Profile Section */}
            <View className="bg-white rounded-2xl p-4 border border-gray-100 mb-4">
              <ThemedText className="text-gray-800 font-semibold mb-3">Property Lister</ThemedText>
              <View className="flex-row items-center">
                <View className="w-12 h-12 rounded-full bg-primary-100 items-center justify-center mr-3">
                  <ThemedText className="text-white font-bold text-lg">RG</ThemedText>
                </View>
                <View className="flex-1">
                  <ThemedText className="text-gray-900 font-semibold text-base">Regal Properties Ltd</ThemedText>
                  <ThemedText className="text-gray-600 text-sm">Member since Jan 2020</ThemedText>
                </View>
                <TouchableOpacity 
                  className="bg-gray-100 py-2 px-4 rounded-xl" 
                  activeOpacity={0.85}
                  onPress={() => router.push({
                    pathname: '/(others)/properties/lister',
                    params: {
                      name: 'Regal Properties Ltd',
                      initials: 'RG',
                      memberSince: 'Jan 2020'
                    }
                  })}
                >
                  <ThemedText className="text-gray-700 font-medium text-sm">View</ThemedText>
                </TouchableOpacity>
              </View>
            </View>

            {/* Schedule Viewing Section */}
            <TouchableOpacity 
              className="bg-white rounded-2xl p-4 border border-gray-100"
              activeOpacity={0.8}
              onPress={handleScheduleViewing}
            >
              <View className="flex-row items-center">
                <View className="w-12 h-12 rounded-full bg-blue-50 items-center justify-center mr-3">
                  <CalendarIcon size={24} color="#1E5BF2" />
                </View>
                <View className="flex-1">
                  <ThemedText className="text-gray-900 font-semibold text-base mb-1">Schedule a Viewing</ThemedText>
                  <ThemedText className="text-gray-600 text-sm">Book a convenient time to visit this property</ThemedText>
                </View>
                <View className="w-6 h-6 rounded-full bg-blue-100 items-center justify-center">
                  <ThemedText className="text-blue-600 text-xs font-bold">→</ThemedText>
                </View>
              </View>
            </TouchableOpacity>
            </View>
          )}

          {activeTab === 'details' && (
            <View className="bg-white rounded-2xl p-4 border border-gray-100 mb-4">
              <ThemedText className="text-gray-800 font-semibold mb-2">Property Details</ThemedText>
              <View className="">
                {[
                  ['Property Size','250 m²'],
                  ['Lot Size','400 m²'],
                  ['Bedrooms','3'],
                  ['Bathrooms','2'],
                  ['Parking','1 Covered Garage'],
                  ['Floors','2'],
                  ['Year Built','2021'],
                  ['Furnishing','Fully Furnished'],
                  ['Utilities','Electricity, Water, Internet'],
                  ['Ownership','Freehold'],
                  ['Developer','BNPL Verified'],
                ].map(([k,v], idx) => (
                  <View key={String(k)} className={`flex-row items-center justify-between py-2 ${idx>0?'border-t border-gray-100':''}`}>
                    <ThemedText className="text-gray-600 text-sm">{k}</ThemedText>
                    <ThemedText className="text-gray-800 text-sm font-medium">{v}</ThemedText>
                  </View>
                ))}
              </View>
            </View>
          )}

          {activeTab === 'reviews' && (
            <View className="bg-white rounded-2xl p-4 border border-gray-100 mb-4">
              <ThemedText className="text-gray-800 font-semibold mb-3">Reviews</ThemedText>
              {reviews.slice(0,5).map((r) => (
                <View key={r.id} className="mb-4">
                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center">
                      <View className="w-8 h-8 rounded-full bg-gray-100 items-center justify-center mr-2">
                        <ThemedText className="text-gray-700 text-xs font-bold">{r.name.split(' ').map(p=>p[0]).join('').slice(0,2)}</ThemedText>
                      </View>
                      <View>
                        <ThemedText className="text-gray-800 text-sm font-medium">{r.name}</ThemedText>
                        <ThemedText className="text-gray-500 text-xs">{r.date}</ThemedText>
                      </View>
                    </View>
                    <View className="flex-row items-center">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <StarIcon key={i} size={14} color={i < r.rating ? '#F59E0B' : '#D1D5DB'} />
                      ))}
                    </View>
                  </View>
                  <ThemedText className="text-gray-700 text-sm mt-2">{r.text}</ThemedText>
                  <View className="flex-row items-center mt-2">
                      <TouchableOpacity onPress={() => setReviews(prev => prev.map(x => x.id===r.id ? { ...x, liked: !x.liked } : x))} className="w-9 h-9 rounded-full bg-gray-100 items-center justify-center" activeOpacity={0.85}>
                        <HeartSolid size={18} color={r.liked ? '#EF4444' : '#6B7280'} />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
              <TouchableOpacity onPress={() => setWriteVisible(true)} className="bg-gray-200 py-2 px-4 rounded-xl items-center">
                <ThemedText className="text-gray-700 font-medium">Write a Review</ThemedText>
              </TouchableOpacity>
            </View>
          )}

            {activeTab === 'price' && (
              <View className="bg-white rounded-2xl p-4 border border-gray-100 mb-4">
                <ThemedText className="text-gray-800 font-semibold mb-3">Pricing Details</ThemedText>
                
                {params.type === 'rent' && (
                  <View>
                    <View className="bg-blue-50 rounded-xl p-4 border border-blue-100 mb-4">
                      <ThemedText className="text-blue-800 font-semibold text-lg mb-2">Monthly Rent</ThemedText>
                      <ThemedText className="text-blue-600 text-2xl font-bold">{params.price}</ThemedText>
                      <ThemedText className="text-blue-600 text-sm mt-1">per month</ThemedText>
                    </View>
                    
                    <View style={{ gap: 12 }}>
                      <View className="flex-row justify-between items-center py-2 border-b border-gray-100">
                        <ThemedText className="text-gray-600">Security Deposit</ThemedText>
                        <ThemedText className="text-gray-800 font-medium">1 month rent</ThemedText>
                      </View>
                      <View className="flex-row justify-between items-center py-2 border-b border-gray-100">
                        <ThemedText className="text-gray-600">Agency Fee</ThemedText>
                        <ThemedText className="text-gray-800 font-medium">GHS 500</ThemedText>
                      </View>
                      <View className="flex-row justify-between items-center py-2">
                        <ThemedText className="text-gray-600">Total Move-in Cost</ThemedText>
                        <ThemedText className="text-gray-800 font-bold">2 months + GHS 500</ThemedText>
                      </View>
                    </View>
                  </View>
                )}

                {params.type === 'sell' && (
                  <View>
                    <View className="bg-green-50 rounded-xl p-4 border border-green-100 mb-4">
                      <ThemedText className="text-green-800 font-semibold text-lg mb-2">Property Price</ThemedText>
                      <ThemedText className="text-green-600 text-2xl font-bold">{params.price}</ThemedText>
                    </View>
                    
                    <View style={{ gap: 12 }}>
                      <View className="flex-row justify-between items-center py-2 border-b border-gray-100">
                        <ThemedText className="text-gray-600">Initial Deposit (30%)</ThemedText>
                        <ThemedText className="text-gray-800 font-medium">GHS 75,000</ThemedText>
                      </View>
                      <View className="flex-row justify-between items-center py-2 border-b border-gray-100">
                        <ThemedText className="text-gray-600">Remaining Balance</ThemedText>
                        <ThemedText className="text-gray-800 font-medium">GHS 175,000</ThemedText>
                      </View>
                      <View className="flex-row justify-between items-center py-2 border-b border-gray-100">
                        <ThemedText className="text-gray-600">Legal Fees</ThemedText>
                        <ThemedText className="text-gray-800 font-medium">GHS 5,000</ThemedText>
                      </View>
                      <View className="flex-row justify-between items-center py-2 border-b border-gray-100">
                        <ThemedText className="text-gray-600">Registration Fee</ThemedText>
                        <ThemedText className="text-gray-800 font-medium">GHS 2,500</ThemedText>
                      </View>
                      <View className="bg-primary-100 rounded-xl p-3 mt-3">
                        <View className="flex-row justify-between items-center">
                          <ThemedText className="text-white font-semibold">Total Move-in Cost</ThemedText>
                          <ThemedText className="text-white font-bold">GHS 82,500</ThemedText>
                        </View>
                        <ThemedText className="text-white text-sm mt-1">Move in with just 30% deposit!</ThemedText>
                      </View>
                    </View>
                    
                    <View className="bg-gray-50 rounded-xl p-3 mt-4">
                      <ThemedText className="text-gray-800 font-medium mb-2">Flexible Payment Options</ThemedText>
                      <View className="flex-row justify-between items-center py-1">
                        <ThemedText className="text-gray-600 text-sm">Daily payments</ThemedText>
                        <ThemedText className="text-gray-800 text-sm font-medium">GHS 200/day</ThemedText>
                      </View>
                      <View className="flex-row justify-between items-center py-1">
                        <ThemedText className="text-gray-600 text-sm">Weekly payments</ThemedText>
                        <ThemedText className="text-gray-800 text-sm font-medium">GHS 1,400/week</ThemedText>
                      </View>
                      <View className="flex-row justify-between items-center py-1">
                        <ThemedText className="text-gray-600 text-sm">Monthly payments</ThemedText>
                        <ThemedText className="text-gray-800 text-sm font-medium">GHS 6,000/month</ThemedText>
                      </View>
                    </View>
                  </View>
                )}

                {params.type === 'booking' && (
                  <View>
                    <View className="bg-purple-50 rounded-xl p-4 border border-purple-100 mb-4">
                      <ThemedText className="text-purple-800 font-semibold text-lg mb-2">Booking Fee</ThemedText>
                      <ThemedText className="text-purple-600 text-2xl font-bold">{params.price}</ThemedText>
                      <ThemedText className="text-purple-600 text-sm mt-1">to secure your viewing</ThemedText>
                    </View>
                    
                    <View style={{ gap: 12 }}>
                      <View className="flex-row justify-between items-center py-2 border-b border-gray-100">
                        <ThemedText className="text-gray-600">Booking Duration</ThemedText>
                        <ThemedText className="text-gray-800 font-medium">7 days</ThemedText>
                      </View>
                      <View className="flex-row justify-between items-center py-2 border-b border-gray-100">
                        <ThemedText className="text-gray-600">Refundable</ThemedText>
                        <ThemedText className="text-green-600 font-medium">Yes (if not interested)</ThemedText>
                      </View>
                      <View className="flex-row justify-between items-center py-2">
                        <ThemedText className="text-gray-600">Viewing Schedule</ThemedText>
                        <ThemedText className="text-gray-800 font-medium">Flexible timing</ThemedText>
                      </View>
                    </View>
                    
                    <View className="bg-purple-100 rounded-xl p-3 mt-4">
                      <ThemedText className="text-purple-800 font-medium mb-1">What's Included</ThemedText>
                      <ThemedText className="text-purple-700 text-sm">• Priority viewing slot</ThemedText>
                      <ThemedText className="text-purple-700 text-sm">• Personal property tour</ThemedText>
                      <ThemedText className="text-purple-700 text-sm">• Detailed property information</ThemedText>
                      <ThemedText className="text-purple-700 text-sm">• Full refund if not interested</ThemedText>
                    </View>
                  </View>
                )}
              </View>
            )}

      

          </View>
        </ScrollView>
   

      {/* Fixed Action Button - Outside AppView */}
      <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-4">
        <TouchableOpacity 
          className="bg-primary-100 py-4 rounded-xl items-center" 
          activeOpacity={0.85}
          onPress={() => router.push({
            pathname: '/(others)/properties/check',
            params: {
              id: params.id,
              title: params.title,
              price: params.price,
              location: params.location,
              type: params.type,
              image: params.image
            }
          })}
        >
          <ThemedText className="text-white font-semibold text-base">{actionLabel}</ThemedText>
        </TouchableOpacity>
      </View>

      {/* Floating Action Button for Listers */}
      {isLister && (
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
      )}
      {/* Write Review Bottom Sheet */}
      <BottomSheet
        visible={writeVisible}
        onClose={() => setWriteVisible(false)}
        title="Write a Review"
        snapPoints={["78%"]}
        initialSnapIndex={0}
      >
        <ScrollView 
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: 100 }}
        >
          <View className="px-4 py-4">
            <ThemedText className="text-gray-800 font-medium mb-4">Your Rating</ThemedText>
            <View className="flex-row items-center mb-6">
              {([1,2,3,4,5] as const).map((n) => (
                <TouchableOpacity key={n} onPress={() => setNewReviewRating(n)} className="mr-1">
                  <StarIcon size={22} color={n <= newReviewRating ? '#F59E0B' : '#D1D5DB'} />
                </TouchableOpacity>
              ))}
            </View>
            <Input
              label="Your Review"
              value={newReviewText}
              onChangeText={setNewReviewText}
              placeholder="Share your experience..."
              multiline
            />
            <TouchableOpacity
              onPress={() => {
                if (!newReviewText.trim()) return
                setReviews(prev => [{ id: String(Date.now()), name: 'You', date: new Date().toDateString(), rating: newReviewRating, text: newReviewText.trim(), liked: false }, ...prev])
                setNewReviewText('')
                setNewReviewRating(5)
                setWriteVisible(false)
              }}
              className="bg-primary-100 py-3 rounded-xl items-center mt-6"
              activeOpacity={0.85}
            >
              <ThemedText className="text-white font-semibold">Submit Review</ThemedText>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </BottomSheet>

      {/* Schedule Viewing Bottom Sheet */}
      <BottomSheet
        visible={scheduleViewingVisible}
        onClose={() => setScheduleViewingVisible(false)}
        title="Schedule a Viewing"
        snapPoints={["80%"]}
        initialSnapIndex={0}
      >
        <ScrollView 
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: 100 }}
        >
          <View className="px-4 py-4">
            {/* Property Info */}
            <View className="bg-gray-50 rounded-xl p-4 mb-6">
              <ThemedText className="text-gray-800 font-semibold text-lg mb-2">{params.title}</ThemedText>
              <ThemedText className="text-gray-600 text-sm mb-2">{params.location}</ThemedText>
              <View className="flex-row items-center">
                <View className="px-2 py-1 rounded-full mr-2" style={{ backgroundColor: badgeColor }}>
                  <ThemedText className="text-white text-xs font-semibold">
                    {params.type === 'rent' ? 'For Rent' : params.type === 'sell' ? 'For Sale' : 'Booking'}
                  </ThemedText>
                </View>
                <ThemedText className="text-gray-800 font-semibold">{params.price}</ThemedText>
              </View>
            </View>

            {/* Information */}
            <View className="bg-blue-50 rounded-xl p-4 mb-6 border border-blue-100">
              <ThemedText className="text-blue-800 font-semibold mb-2">How it works</ThemedText>
              <ThemedText className="text-blue-700 text-sm mb-2">• Select your preferred date and time</ThemedText>
              <ThemedText className="text-blue-700 text-sm mb-2">• Add any special requests or notes</ThemedText>
              <ThemedText className="text-blue-700 text-sm">• The property lister will review and confirm your viewing</ThemedText>
            </View>

            {/* Date Selection */}
            <View className="mb-6">
              <ThemedText className="text-gray-800 font-medium mb-4">Preferred Date*</ThemedText>
              <Input
                label="Select Date"
                value={preferredDate}
                onChangeText={setPreferredDate}
                placeholder="e.g., Tomorrow, Dec 25, 2024"
              />
            </View>

            {/* Time Selection */}
            <View className="mb-6">
              <ThemedText className="text-gray-800 font-medium mb-4">Preferred Time*</ThemedText>
              <Input
                label="Select Time"
                value={preferredTime}
                onChangeText={setPreferredTime}
                placeholder="e.g., 2:00 PM, Morning, Afternoon"
              />
            </View>

            {/* Additional Notes */}
            <View className="mb-6">
              <ThemedText className="text-gray-800 font-medium mb-4">Additional Notes (Optional)</ThemedText>
              <Input
                label="Special Requests"
                value={viewingNotes}
                onChangeText={setViewingNotes}
                placeholder="Any special requests, questions, or additional information..."
                multiline
              />
            </View>

            {/* Contact Info */}
            <View className="bg-green-50 rounded-xl p-4 mb-6 border border-green-100">
              <ThemedText className="text-green-800 font-semibold mb-2">Your Contact Information</ThemedText>
              <ThemedText className="text-green-700 text-sm mb-1">Name: {currentUser?.businessName || currentUser?.fullName || 'User'}</ThemedText>
              <ThemedText className="text-green-700 text-sm mb-1">Phone: {currentUser?.phone || 'Not provided'}</ThemedText>
              <ThemedText className="text-green-700 text-sm">Email: {currentUser?.email || 'Not provided'}</ThemedText>
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              onPress={handleSubmitViewing}
              className="bg-primary-100 py-4 rounded-xl items-center"
              activeOpacity={0.85}
            >
              <ThemedText className="text-white font-semibold text-base">Submit Viewing Request</ThemedText>
            </TouchableOpacity>

            {/* Footer Note */}
            <View className="mt-4">
              <ThemedText className="text-gray-500 text-xs text-center">
                You will receive a notification when the lister responds to your viewing request
              </ThemedText>
            </View>
          </View>
        </ScrollView>
      </BottomSheet>
      </AppView>
 
  )
}
