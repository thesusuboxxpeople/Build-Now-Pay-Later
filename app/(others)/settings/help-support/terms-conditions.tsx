import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import { ThemedText } from '@/components/ui/ThemedText'
import { useRouter } from 'expo-router'
import { TouchableOpacity, View } from 'react-native'
import { RefreshControl, ScrollView } from 'react-native-gesture-handler'
import {
    ChevronLeftIcon,
    DocumentTextIcon,
    ExclamationTriangleIcon,
    ShieldCheckIcon
} from 'react-native-heroicons/outline'

export default function TermsConditionsScreen() {
  const router = useRouter()

  const sections = [
    {
      id: '1',
      title: '1. Acceptance of Terms',
      content: 'By accessing and using Build Now Pay Later (BNPL) services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.'
    },
    {
      id: '2',
      title: '2. Service Description',
      content: 'BNPL is a digital mortgage marketplace that connects real estate developers with new homeowners seeking flexible home ownership options. Our service allows buyers to make an initial deposit, move into their home, and complete payment through daily, weekly, or monthly contributions.'
    },
    {
      id: '3',
      title: '3. User Eligibility',
      content: 'To use our services, you must be at least 18 years old, a legal resident of Ghana, and have the legal capacity to enter into binding contracts. You must provide accurate and complete information during registration and verification processes.'
    },
    {
      id: '4',
      title: '4. Property and Payment Terms',
      content: 'Properties are subject to availability and developer terms. A minimum 30% deposit is required to secure a property. Payment schedules are agreed upon at the time of application and may be subject to change with prior notice. Late payments may incur additional fees.'
    },
    {
      id: '5',
      title: '5. User Responsibilities',
      content: 'Users are responsible for maintaining the confidentiality of their account information, providing accurate information, and complying with all applicable laws and regulations. Users must notify us immediately of any unauthorized use of their account.'
    },
    {
      id: '6',
      title: '6. Privacy and Data Protection',
      content: 'We collect and process personal information in accordance with our Privacy Policy and applicable data protection laws. Your information is used to provide services, verify identity, process payments, and communicate with you about your account and our services.'
    },
    {
      id: '7',
      title: '7. Fees and Charges',
      content: 'Our fees include a GHS 50 signup fee, 10% charge on premature withdrawals, mortgage interest on financed homes, and commissions on property sales. All fees are clearly disclosed before you commit to any service.'
    },
    {
      id: '8',
      title: '8. Limitation of Liability',
      content: 'BNPL shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services. Our total liability shall not exceed the amount you have paid for our services in the 12 months preceding the claim.'
    },
    {
      id: '9',
      title: '9. Termination',
      content: 'We may terminate or suspend your account at any time for violation of these terms, fraudulent activity, or other reasons at our discretion. You may terminate your account by contacting our support team.'
    },
    {
      id: '10',
      title: '10. Dispute Resolution',
      content: 'Any disputes arising from these terms or our services shall be resolved through binding arbitration in Ghana, in accordance with Ghanaian law. Users waive the right to participate in class action lawsuits.'
    },
    {
      id: '11',
      title: '11. Changes to Terms',
      content: 'We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting. Continued use of our services after changes constitutes acceptance of the new terms.'
    },
    {
      id: '12',
      title: '12. Contact Information',
      content: 'For questions about these terms, please contact us at support@bnpl.com.gh or call +233 20 123 4567. Our support team is available Monday-Friday, 8:00 AM - 6:00 PM.'
    }
  ]

  return (
    <AppView 
      useSafeArea 

      withPadding={true} 
      centered={false}

    >
        <Header
          title="Terms & Conditions"
          leftComponent={
            <TouchableOpacity onPress={() => router.back()}>
              <ChevronLeftIcon size={24} color="#000" />
            </TouchableOpacity>
          }
          className="bg-white border-b border-gray-100"
        />
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom:100}} 
      showsVerticalScrollIndicator={false} 
      style={{ flex: 1 }} keyboardShouldPersistTaps="handled" 
       refreshControl={<RefreshControl refreshing={false} onRefresh={() => {}} />}
       className=" py-4">
        {/* Header */}
        <View className="bg-blue-50 rounded-2xl p-4 mb-6 border border-blue-100">
          <View className="flex-row items-center mb-2">
            <DocumentTextIcon size={20} color="#1E5BF2" />
            <ThemedText className="text-blue-800 font-semibold ml-2">Terms & Conditions</ThemedText>
          </View>
          <ThemedText className="text-blue-700 text-sm">
            Please read these terms carefully before using Build Now Pay Later services. By using our app, you agree to these terms.
          </ThemedText>
        </View>

        {/* Important Notice */}
        <View className="bg-yellow-50 rounded-2xl p-4 mb-6 border border-yellow-100">
          <View className="flex-row items-center mb-2">
            <ExclamationTriangleIcon size={20} color="#F59E0B" />
            <ThemedText className="text-yellow-800 font-semibold ml-2">Important Notice</ThemedText>
          </View>
          <ThemedText className="text-yellow-700 text-sm">
            These terms constitute a legally binding agreement. We recommend keeping a copy for your records. If you have questions, please contact our support team before agreeing.
          </ThemedText>
        </View>

        {/* Terms Sections */}
        <View className="mb-6">
          <ThemedText className="text-gray-500 text-sm font-semibold mb-3 uppercase tracking-wide">
            TERMS OF SERVICE
          </ThemedText>
          <View className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            {sections.map((section, index) => (
              <View key={section.id} className={`p-4 ${index < sections.length - 1 ? 'border-b border-gray-100' : ''}`}>
                <ThemedText className="text-gray-800 font-semibold mb-2">{section.title}</ThemedText>
                <ThemedText className="text-gray-600 text-sm leading-5">{section.content}</ThemedText>
              </View>
            ))}
          </View>
        </View>

        {/* Privacy Notice */}
        <View className="bg-green-50 rounded-2xl p-4 mb-6 border border-green-100">
          <View className="flex-row items-center mb-2">
            <ShieldCheckIcon size={20} color="#10B981" />
            <ThemedText className="text-green-800 font-semibold ml-2">Privacy Protection</ThemedText>
          </View>
          <ThemedText className="text-green-700 text-sm mb-2">
            Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your information.
          </ThemedText>
          <TouchableOpacity 
            className="bg-green-200 py-2 px-4 rounded-xl items-center mt-2"
            onPress={() => router.push('/(others)/settings/help-support/privacy-policy')}
          >
            <ThemedText className="text-green-700 font-medium">View Privacy Policy</ThemedText>
          </TouchableOpacity>
        </View>

        {/* Contact Support */}
        <View className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
          <ThemedText className="text-gray-800 font-semibold mb-2">Questions About Terms?</ThemedText>
          <ThemedText className="text-gray-600 text-sm mb-3">
            If you have questions about these terms and conditions, our legal team is here to help.
          </ThemedText>
          <TouchableOpacity 
            className="bg-gray-200 py-2 px-4 rounded-xl items-center"
            onPress={() => router.push('/(others)/settings/help-support/contact-support')}
          >
            <ThemedText className="text-gray-700 font-medium">Contact Support</ThemedText>
          </TouchableOpacity>
        </View>

        {/* Last Updated */}
        <View className="mt-6 items-center">
          <ThemedText className="text-gray-400 text-xs">
            Last updated: November 10, 2024
          </ThemedText>
        </View>
      </ScrollView>
    </AppView>
  )
}
