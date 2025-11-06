import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import { ThemedText } from '@/components/ui/ThemedText'
import Button from '@/components/ui/button'
import { useToast } from '@/context/ToastContext'
import * as ImagePicker from 'expo-image-picker'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { Alert, Image, ScrollView, TouchableOpacity, View } from 'react-native'
import { RefreshControl } from 'react-native-gesture-handler'
import { CameraIcon, CheckCircleIcon, ChevronLeftIcon, ClockIcon, DocumentTextIcon, HomeIcon, UserIcon } from 'react-native-heroicons/outline'

type DocumentStatus = 'pending' | 'uploaded' | 'verified' | 'rejected'
type UserType = 'buyer' | 'lister'

interface Document {
  id: string
  name: string
  description: string
  required: boolean
  status: DocumentStatus
  file?: any
  category: 'identity' | 'financial' | 'property' | 'employment'
}

export default function KYCDocumentsScreen() {
  const router = useRouter()
  const { showToast } = useToast()

  // Determine user type (this would come from user profile in real app)
  const [userType] = useState<UserType>('buyer') // Default to buyer

  const [documents, setDocuments] = useState<Document[]>([
    // Identity Documents (Both Buyer & Lister)
    {
      id: '1',
      name: 'Ghana Card (Front)',
      description: 'Upload the front side of your Ghana Card',
      required: true,
      status: 'pending' as DocumentStatus,
      category: 'identity' as const
    },
    {
      id: '2', 
      name: 'Ghana Card (Back)',
      description: 'Upload the back side of your Ghana Card',
      required: true,
      status: 'pending' as DocumentStatus,
      category: 'identity' as const
    },
    {
      id: '3',
      name: 'Proof of Address',
      description: 'Utility bill or bank statement (not older than 3 months)',
      required: true,
      status: 'pending' as DocumentStatus,
      category: 'identity' as const
    },
    // Financial Documents
    {
      id: '4',
      name: 'Bank Statement',
      description: 'Last 3 months bank statement showing income',
      required: true,
      status: 'pending' as DocumentStatus,
      category: 'financial' as const
    },
    {
      id: '5',
      name: 'Salary Slip/Income Proof',
      description: 'Latest salary slip or income verification',
      required: false,
      status: 'pending' as DocumentStatus,
      category: 'financial' as const
    },
    // Property Documents (For Listers)
    ...(userType === 'lister' ? [
      {
        id: '6',
        name: 'Property Title Deed',
        description: 'Legal title deed or ownership document',
        required: true,
        status: 'pending' as DocumentStatus,
        category: 'property' as const
      },
      {
        id: '7',
        name: 'Building Permit',
        description: 'Valid building permit for the property',
        required: true,
        status: 'pending' as DocumentStatus,
        category: 'property' as const
      },
      {
        id: '8',
        name: 'Property Valuation Report',
        description: 'Recent property valuation from certified valuer',
        required: true,
        status: 'pending' as DocumentStatus,
        category: 'property' as const
      },
      {
        id: '9',
        name: 'Site Plan/Architectural Drawings',
        description: 'Site plan and architectural drawings of the property',
        required: false,
        status: 'pending' as DocumentStatus,
        category: 'property' as const
      }
    ] : []),
    // Employment Documents
    {
      id: '10',
      name: 'Employment Letter',
      description: 'Letter from your employer confirming employment',
      required: userType === 'buyer',
      status: 'pending' as DocumentStatus,
      category: 'employment' as const
    },
    {
      id: '11',
      name: 'Business Registration (If Self-Employed)',
      description: 'Business registration certificate and tax clearance',
      required: false,
      status: 'pending' as DocumentStatus,
      category: 'employment' as const
    }
  ].filter(doc => doc.required !== false || userType === 'buyer'))

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleImageSelect = async (documentId: string) => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()
      
      if (status !== 'granted') {
        Alert.alert('Permission needed', 'Sorry, we need camera roll permissions to select images.')
        return
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      })

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0]
        
        // Convert image asset to file-like object
        const file = {
          name: asset.fileName || `image_${Date.now()}.jpg`,
          size: asset.fileSize || 0,
          uri: asset.uri,
          type: 'image/jpeg',
        }

        setDocuments(prev => prev.map(doc => 
          doc.id === documentId 
            ? { ...doc, status: 'uploaded' as DocumentStatus, file }
            : doc
        ))
        showToast('Image uploaded successfully!', 'success')
      }
    } catch (error) {
      console.error('Error picking image:', error)
      Alert.alert('Error', 'Failed to select image. Please try again.')
    }
  }

  const getStatusIcon = (status: DocumentStatus) => {
    switch (status) {
      case 'verified':
        return <CheckCircleIcon size={20} color="#10B981" />
      case 'uploaded':
        return <ClockIcon size={20} color="#F59E0B" />
      case 'rejected':
        return <CheckCircleIcon size={20} color="#EF4444" />
      default:
        return <DocumentTextIcon size={20} color="#6B7280" />
    }
  }

  const getStatusText = (status: DocumentStatus) => {
    switch (status) {
      case 'verified':
        return 'Verified'
      case 'uploaded':
        return 'Under Review'
      case 'rejected':
        return 'Rejected'
      default:
        return 'Not Uploaded'
    }
  }

  const getStatusColor = (status: DocumentStatus) => {
    switch (status) {
      case 'verified':
        return 'text-green-600'
      case 'uploaded':
        return 'text-yellow-600'
      case 'rejected':
        return 'text-red-600'
      default:
        return 'text-gray-500'
    }
  }

  const getCategoryIcon = (category: Document['category']) => {
    switch (category) {
      case 'identity':
        return <UserIcon size={20} color="#6B7280" />
      case 'financial':
        return <CheckCircleIcon size={20} color="#6B7280" />
      case 'property':
        return <HomeIcon size={20} color="#6B7280" />
      case 'employment':
        return <DocumentTextIcon size={20} color="#6B7280" />
      default:
        return <DocumentTextIcon size={20} color="#6B7280" />
    }
  }

  const getCategoryColor = (category: Document['category']) => {
    switch (category) {
      case 'identity':
        return 'bg-blue-50 border-blue-100'
      case 'financial':
        return 'bg-green-50 border-green-100'
      case 'property':
        return 'bg-purple-50 border-purple-100'
      case 'employment':
        return 'bg-orange-50 border-orange-100'
      default:
        return 'bg-gray-50 border-gray-100'
    }
  }

  const getCategoryTitle = (category: Document['category']) => {
    switch (category) {
      case 'identity':
        return 'Identity Documents'
      case 'financial':
        return 'Financial Documents'
      case 'property':
        return 'Property Documents'
      case 'employment':
        return 'Employment Documents'
      default:
        return 'Other Documents'
    }
  }

  // Group documents by category
  const groupedDocuments = documents.reduce((acc, doc) => {
    if (!acc[doc.category]) {
      acc[doc.category] = []
    }
    acc[doc.category].push(doc)
    return acc
  }, {} as Record<string, Document[]>)

  // Get categories for tabs
  const categories = Object.keys(groupedDocuments)
  const [currentTab, setCurrentTab] = useState(0)

  const handleSubmitAll = async () => {
    const uploadedDocs = documents.filter(doc => doc.status === 'uploaded')
    const requiredDocs = documents.filter(doc => doc.required && doc.status !== 'uploaded' && doc.status !== 'verified')

    if (requiredDocs.length > 0) {
      showToast('Please upload all required documents', 'error')
      return
    }

    if (uploadedDocs.length === 0) {
      showToast('Please upload at least one document', 'error')
      return
    }

    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      showToast('Documents submitted for verification!', 'success')
      router.back()
    }, 2000)
  }

  return (
    <AppView useSafeArea  avoidKeyboard withPadding={true} className="flex-1">
      <Header
        title="KYC Documents"
        titleClassName="text-xl text-gray-800"
        leftComponent={
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeftIcon size={24} color="#000" />
          </TouchableOpacity>
        }
        className="bg-white border-b px-6 border-gray-100"
      />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}
       style={{ flex: 1 }} keyboardShouldPersistTaps="handled" 
       refreshControl={<RefreshControl refreshing={false} onRefresh={() => {}} />}>
        {/* User Type Info Card */}
        <View className={` rounded-2xl p-4 mb-4 border ${getCategoryColor(userType === 'buyer' ? 'financial' : 'property')}`}>
          <View className="flex-row items-center mb-2">
            {getCategoryIcon(userType === 'buyer' ? 'financial' : 'property')}
            <ThemedText className="text-gray-800 font-semibold ml-2 text-lg">
              {userType === 'buyer' ? 'Home Buyer' : 'Property Lister'} Verification
            </ThemedText>
          </View>
          <ThemedText className="text-gray-700 text-sm">
            {userType === 'buyer' 
              ? 'Complete your verification to secure your dream home with flexible payment options.'
              : 'Verify your property documents to list and sell homes through our platform.'
            }
          </ThemedText>
        </View>

        {/* Category Tabs */}
        <View className="flex-row  mb-4">
          {categories.map((category, index) => (
            <TouchableOpacity
              key={category}
              onPress={() => setCurrentTab(index)}
              className={`flex-1 py-2 px-3 rounded-xl mx-1 ${
                currentTab === index ? 'bg-primary-100' : 'bg-gray-100'
              }`}
              activeOpacity={0.8}
            >
              <View className="flex-row items-center justify-center">
                {getCategoryIcon(category as Document['category'])}
                <ThemedText className={`ml-1 text-xs font-medium ${
                  currentTab === index ? 'text-white' : 'text-gray-600'
                }`}>
                  {getCategoryTitle(category as Document['category']).split(' ')[0]}
                </ThemedText>
              </View>
            </TouchableOpacity>
          ))}
        </View>

         {/* Document Content */}
         <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
           <View className="">
             <View className="flex-row items-center mb-4">
               {getCategoryIcon(categories[currentTab] as Document['category'])}
               <ThemedText className="text-gray-800 font-semibold ml-2 text-lg">
                 {getCategoryTitle(categories[currentTab] as Document['category'])}
               </ThemedText>
             </View>

             {groupedDocuments[categories[currentTab]].map((document) => (
            <View key={document.id} className="mb-4">
              <View className="bg-white rounded-2xl p-4 border border-gray-100">
                {/* Document Header */}
                <View className="flex-row items-start justify-between mb-3">
                  <View className="flex-1 mr-3">
                    <View className="flex-row items-start mb-1">
                      <ThemedText className="text-gray-800 font-semibold text-base flex-1" style={{ flexWrap: 'wrap' }}>
                        {document.name}
                      </ThemedText>
                      {document.required && (
                        <View className="ml-2 bg-red-100 px-2 py-0.5 rounded-full" style={{ flexShrink: 0 }}>
                          <ThemedText className="text-red-600 text-xs font-medium">Required</ThemedText>
                        </View>
                      )}
                    </View>
                    <ThemedText className="text-gray-600 text-sm">{document.description}</ThemedText>
                  </View>
                  
                  <View className="items-center" style={{ flexShrink: 0 }}>
                    {getStatusIcon(document.status)}
                    <ThemedText className={`text-xs font-medium mt-1 ${getStatusColor(document.status)}`}>
                      {getStatusText(document.status)}
                    </ThemedText>
                  </View>
                </View>

                {/* Upload Button or Image Preview */}
                {document.status === 'pending' && (
                  <TouchableOpacity
                    onPress={() => handleImageSelect(document.id)}
                    className="border-2 border-dashed border-primary-100 rounded-xl p-6 items-center mt-2"
                    activeOpacity={0.8}
                  >
                    <View className="flex-row items-center justify-center">
                      <View className="flex-1">
                        <ThemedText className="text-gray-600 text-base mb-1 text-center">
                          Upload Image
                        </ThemedText>
                        <ThemedText className="text-gray-400 text-sm text-center">
                          Tap to select from gallery or camera
                        </ThemedText>
                      </View>
                      <View className="w-8 h-8 bg-primary-100 rounded-full items-center justify-center ml-4">
                        <CameraIcon size={20} color="#ffffff" />
                      </View>
                    </View>
                  </TouchableOpacity>
                )}

                {/* Image Preview */}
                {document.file && document.status === 'uploaded' && (
                  <View className="mt-3">
                    <Image
                      source={{ uri: document.file.uri }}
                      className="w-full h-48 rounded-xl"
                      resizeMode="cover"
                    />
                    <View className="flex-row gap-2 mt-3">
                      <TouchableOpacity
                        onPress={() => handleImageSelect(document.id)}
                        className="flex-1 bg-primary-100 py-3 px-4 rounded-xl items-center"
                        activeOpacity={0.8}
                      >
                        <ThemedText className="text-white font-medium">Change Image</ThemedText>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => {
                          setDocuments(prev => prev.map(doc => 
                            doc.id === document.id 
                              ? { ...doc, status: 'pending' as DocumentStatus, file: undefined }
                              : doc
                          ))
                          showToast('Image removed', 'info')
                        }}
                        className="flex-1 bg-red-100 py-3 px-4 rounded-xl items-center"
                        activeOpacity={0.8}
                      >
                        <ThemedText className="text-red-700 font-medium">Remove</ThemedText>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}

                {/* Rejected Status */}
                {document.status === 'rejected' && (
                  <View className="mt-3 bg-red-50 p-3 rounded-xl border border-red-100">
                    <ThemedText className="text-red-800 font-medium text-sm">Document Rejected</ThemedText>
                    <ThemedText className="text-red-700 text-sm mt-1">
                      Please upload a clearer image and ensure all text is visible.
                    </ThemedText>
                    <TouchableOpacity
                      onPress={() => handleImageSelect(document.id)}
                      className="mt-3 bg-red-100 py-3 px-4 rounded-xl items-center"
                      activeOpacity={0.8}
                    >
                      <ThemedText className="text-red-700 font-medium">Upload Again</ThemedText>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            </View>
          ))}
           </View>
         </ScrollView>

        {/* Submit Button */}
        <View className=" py-4 bg-white border-t border-gray-100">
          <Button
            title="Submit for Verification"
            onPress={handleSubmitAll}
            loading={isSubmitting}
            loadingText="Submitting..."
            variant="primary"
            size="lg"
            fullWidth
          />
        </View>
      </ScrollView>
    </AppView>
  )
}
