import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import { ThemedText } from '@/components/ui/ThemedText'
import { useToast } from '@/context/ToastContext'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { RefreshControl, ScrollView } from 'react-native-gesture-handler'
import {
  CheckCircleIcon,
  ChevronLeftIcon,
  ClockIcon,
  CreditCardIcon,
  DocumentTextIcon,
  EnvelopeIcon,
  ExclamationTriangleIcon,
  ShieldCheckIcon,
  UserIcon
} from 'react-native-heroicons/outline'

type VerificationStatus = 'pending' | 'in_progress' | 'verified' | 'rejected' | 'not_started'

interface VerificationStep {
  id: string
  title: string
  description: string
  status: VerificationStatus
  required: boolean
  icon: React.ReactNode
}

export default function AccountVerificationScreen() {
  const router = useRouter()
  const { showToast } = useToast()

  const [verificationSteps, setVerificationSteps] = useState<VerificationStep[]>([
    {
      id: '1',
      title: 'Personal Information',
      description: 'Complete your personal details',
      status: 'verified',
      required: true,
      icon: <UserIcon size={24} color="#10B981" />
    },
    {
      id: '2',
      title: 'Email Verification',
      description: 'Verify your email address',
      status: 'verified',
      required: true,
      icon: <EnvelopeIcon size={24} color="#10B981" />
    },
    {
      id: '3',
      title: 'Phone Number Verification',
      description: 'Verify your phone number with OTP',
      status: 'verified',
      required: true,
      icon: <CheckCircleIcon size={24} color="#10B981" />
    },
    {
      id: '4',
      title: 'KYC Documents',
      description: 'Upload required identity documents',
      status: 'in_progress',
      required: true,
      icon: <DocumentTextIcon size={24} color="#F59E0B" />
    },
    {
      id: '5',
      title: 'Bank Account Verification',
      description: 'Link and verify your bank account',
      status: 'not_started',
      required: true,
      icon: <CreditCardIcon size={24} color="#6B7280" />
    }
  ])

  const getStatusIcon = (status: VerificationStatus) => {
    switch (status) {
      case 'verified':
        return <CheckCircleIcon size={20} color="#10B981" />
      case 'in_progress':
        return <ClockIcon size={20} color="#F59E0B" />
      case 'rejected':
        return <ExclamationTriangleIcon size={20} color="#EF4444" />
      case 'not_started':
        return <ClockIcon size={20} color="#6B7280" />
      default:
        return <ClockIcon size={20} color="#6B7280" />
    }
  }

  const getStatusText = (status: VerificationStatus) => {
    switch (status) {
      case 'verified':
        return 'Verified'
      case 'in_progress':
        return 'In Progress'
      case 'rejected':
        return 'Rejected'
      case 'not_started':
        return 'Not Started'
      default:
        return 'Pending'
    }
  }

  const getStatusColor = (status: VerificationStatus) => {
    switch (status) {
      case 'verified':
        return 'text-green-600'
      case 'in_progress':
        return 'text-yellow-600'
      case 'rejected':
        return 'text-red-600'
      case 'not_started':
        return 'text-gray-500'
      default:
        return 'text-gray-500'
    }
  }

  const getOverallStatus = () => {
    const completed = verificationSteps.filter(step => step.status === 'verified').length
    const total = verificationSteps.length
    const percentage = (completed / total) * 100

    if (percentage === 100) return { status: 'verified', text: 'Fully Verified', color: 'text-green-600' }
    if (percentage >= 50) return { status: 'partial', text: 'Partially Verified', color: 'text-yellow-600' }
    return { status: 'pending', text: 'Verification Required', color: 'text-red-600' }
  }

  const handleStepAction = (step: VerificationStep) => {
    switch (step.id) {
      case '1':
        router.push('/(others)/settings/personal-information')
        break
      case '2':
        showToast('Email verification already completed', 'info')
        break
      case '3':
        showToast('Phone verification already completed', 'info')
        break
      case '4':
        router.push('/(others)/settings/kyc-documents')
        break
      case '5':
        showToast('Bank verification coming soon', 'info')
        break
      default:
        showToast('Feature coming soon', 'info')
    }
  }

  const getActionText = (step: VerificationStep) => {
    switch (step.status) {
      case 'verified':
        return 'Completed'
      case 'in_progress':
        return 'Continue'
      case 'rejected':
        return 'Try Again'
      default:
        return 'Start'
    }
  }

  const overallStatus = getOverallStatus()

  return (
    <AppView 
      useSafeArea 
   
      withPadding={false} 
      centered={false}
    
    >

<Header
          title="Account Verification"
          leftComponent={
            <TouchableOpacity onPress={() => router.back()}>
              <ChevronLeftIcon size={24} color="#000" />
            </TouchableOpacity>
          }
          className="bg-white border-b px-6 border-gray-100"
        />
      <ScrollView className="px-6 py-6" 
      showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}
       style={{ flex: 1 }} keyboardShouldPersistTaps="handled" 
       refreshControl={<RefreshControl refreshing={false} onRefresh={() => {}} />}>
        {/* Overall Status Card */}
        <View className="bg-white rounded-2xl p-6 mb-6 border border-gray-100">
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-row items-center">
              <ShieldCheckIcon size={32} color="#1E40AF" />
              <View className="ml-3">
                <ThemedText className="text-xl font-bold text-gray-800">Verification Status</ThemedText>
                <ThemedText className={`text-base font-semibold ${overallStatus.color}`}>
                  {overallStatus.text}
                </ThemedText>
              </View>
            </View>
          </View>

          {/* Progress Bar */}
          <View className="mb-4">
            <View className="flex-row justify-between mb-2">
              <ThemedText className="text-sm text-gray-600">Progress</ThemedText>
              <ThemedText className="text-sm font-medium text-gray-800">
                {verificationSteps.filter(step => step.status === 'verified').length}/{verificationSteps.length} Complete
              </ThemedText>
            </View>
            <View className="w-full bg-gray-200 rounded-full h-2">
              <View 
                className="bg-primary-100 h-2 rounded-full"
                style={{ 
                  width: `${(verificationSteps.filter(step => step.status === 'verified').length / verificationSteps.length) * 100}%` 
                }}
              />
            </View>
          </View>

          {/* Status Message */}
          {overallStatus.status === 'verified' && (
            <View className="bg-green-50 p-3 rounded-xl border border-green-100">
              <ThemedText className="text-green-800 font-medium text-sm">
                🎉 Congratulations! Your account is fully verified and you can access all features.
              </ThemedText>
            </View>
          )}
          
          {overallStatus.status === 'partial' && (
            <View className="bg-yellow-50 p-3 rounded-xl border border-yellow-100">
              <ThemedText className="text-yellow-800 font-medium text-sm">
                ⚠️ Complete the remaining verification steps to unlock all features.
              </ThemedText>
            </View>
          )}

          {overallStatus.status === 'pending' && (
            <View className="bg-red-50 p-3 rounded-xl border border-red-100">
              <ThemedText className="text-red-800 font-medium text-sm">
                📋 Please complete all verification steps to access your account features.
              </ThemedText>
            </View>
          )}
        </View>

        {/* Verification Steps */}
        <View className="mb-6">
          <ThemedText className="text-lg font-semibold text-gray-800 mb-4">Verification Steps</ThemedText>
          
          {verificationSteps.map((step, index) => (
            <View key={step.id} className={`${index === 0 ? '' : 'mt-4'}`}>
              <View className="bg-white rounded-2xl p-4 border border-gray-100">
                <View className="flex-row items-start justify-between">
                  <View className="flex-1 flex-row items-start">
                    <View className="mr-4 mt-1">
                      {step.icon}
                    </View>
                    
                    <View className="flex-1">
                      <View className="flex-row items-center mb-1">
                        <ThemedText className="text-gray-800 font-semibold text-base">{step.title}</ThemedText>
                        {step.required && (
                          <View className="ml-2 bg-red-100 px-2 py-0.5 rounded-full">
                            <ThemedText className="text-red-600 text-xs font-medium">Required</ThemedText>
                          </View>
                        )}
                      </View>
                      <ThemedText className="text-gray-600 text-sm mb-2">{step.description}</ThemedText>
                    </View>
                  </View>

                  <View className="items-center">
                    {getStatusIcon(step.status)}
                    <ThemedText className={`text-xs font-medium mt-1 ${getStatusColor(step.status)}`}>
                      {getStatusText(step.status)}
                    </ThemedText>
                  </View>
                </View>

                {/* Action Button */}
                {step.status !== 'verified' && (
                  <TouchableOpacity
                    onPress={() => handleStepAction(step)}
                    className={`mt-3 py-3 px-4 rounded-xl items-center ${
                      step.status === 'rejected' 
                        ? 'bg-red-100' 
                        : step.status === 'in_progress' 
                        ? 'bg-primary-100' 
                        : 'bg-gray-100'
                    }`}
                    activeOpacity={0.8}
                  >
                    <ThemedText className={`font-medium ${
                      step.status === 'rejected' 
                        ? 'text-red-700' 
                        : step.status === 'in_progress' 
                        ? 'text-white' 
                        : 'text-gray-700'
                    }`}>
                      {getActionText(step)}
                    </ThemedText>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ))}
        </View>

        {/* Help Section */}
        <View className="bg-blue-50 rounded-2xl p-4 mb-8 border border-blue-100">
          <ThemedText className="text-blue-800 font-semibold mb-2">💡 Need Help?</ThemedText>
          <ThemedText className="text-blue-700 text-sm mb-3">
            If you're having trouble with verification, our support team is here to help.
          </ThemedText>
          <TouchableOpacity 
            className="bg-blue-100 py-2 px-4 rounded-xl items-center"
            onPress={() => showToast('Contact support feature coming soon', 'info')}
          >
            <ThemedText className="text-blue-700 font-medium">Contact Support</ThemedText>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </AppView>
  )
}
