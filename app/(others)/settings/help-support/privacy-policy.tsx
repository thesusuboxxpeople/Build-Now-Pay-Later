import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import { ThemedText } from '@/components/ui/ThemedText'
import { useRouter } from 'expo-router'
import { TouchableOpacity, View } from 'react-native'
import { RefreshControl, ScrollView } from 'react-native-gesture-handler'
import {
    ChevronLeftIcon,
    DocumentTextIcon,
    EyeIcon,
    LockClosedIcon,
    ShieldCheckIcon
} from 'react-native-heroicons/outline'

export default function PrivacyPolicyScreen() {
  const router = useRouter()

  const sections = [
    {
      id: '1',
      title: '1. Information We Collect',
      content: 'We collect personal information including your name, email, phone number, address, identification documents, income verification, and payment information. We also collect usage data, device information, and location data (with your permission) to improve our services.'
    },
    {
      id: '2',
      title: '2. How We Use Your Information',
      content: 'We use your information to provide our services, verify your identity, process payments, communicate with you about your account and properties, send important updates and notifications, improve our services, and comply with legal requirements.'
    },
    {
      id: '3',
      title: '3. Information Sharing',
      content: 'We may share your information with property developers, payment processors, financial institutions, and service providers who help us operate our platform. We do not sell your personal information to third parties for marketing purposes.'
    },
    {
      id: '4',
      title: '4. Data Security',
      content: 'We implement industry-standard security measures to protect your information, including encryption, secure servers, and access controls. However, no method of transmission over the internet is 100% secure.'
    },
    {
      id: '5',
      title: '5. Data Retention',
      content: 'We retain your information for as long as necessary to provide our services and comply with legal obligations. Account information is typically retained for 7 years after account closure, while transaction records may be retained longer for legal compliance.'
    },
    {
      id: '6',
      title: '6. Your Rights',
      content: 'You have the right to access, update, correct, or delete your personal information. You can also opt out of marketing communications, request data portability, and object to certain processing activities. Contact us to exercise these rights.'
    },
    {
      id: '7',
      title: '7. Cookies and Tracking',
      content: 'We use cookies and similar technologies to improve your experience, analyze usage patterns, and provide personalized content. You can control cookie settings through your device or browser preferences.'
    },
    {
      id: '8',
      title: '8. Third-Party Services',
      content: 'Our app may contain links to third-party websites or integrate with third-party services. We are not responsible for the privacy practices of these third parties. Please review their privacy policies before providing any information.'
    },
    {
      id: '9',
      title: '9. Children\'s Privacy',
      content: 'Our services are not intended for children under 18. We do not knowingly collect personal information from children. If we become aware that we have collected information from a child, we will take steps to delete it promptly.'
    },
    {
      id: '10',
      title: '10. International Transfers',
      content: 'Your information may be transferred to and processed in countries other than Ghana. We ensure appropriate safeguards are in place to protect your information in accordance with applicable data protection laws.'
    },
    {
      id: '11',
      title: '11. Changes to This Policy',
      content: 'We may update this Privacy Policy from time to time. We will notify you of significant changes through the app or email. Continued use of our services after changes constitutes acceptance of the updated policy.'
    },
    {
      id: '12',
      title: '12. Contact Us',
      content: 'For questions about this Privacy Policy or to exercise your privacy rights, contact us at privacy@bnpl.com.gh or call +233 20 123 4567. Our privacy team is available Monday-Friday, 8:00 AM - 6:00 PM.'
    }
  ]

  return (
    <AppView 
      useSafeArea 
   
      withPadding={true} 
      centered={false}
   
    >
        <Header
          title="Privacy Policy"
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
        <View className="bg-green-50 rounded-2xl p-4 mb-6 border border-green-100">
          <View className="flex-row items-center mb-2">
            <ShieldCheckIcon size={20} color="#10B981" />
            <ThemedText className="text-green-800 font-semibold ml-2">Privacy Policy</ThemedText>
          </View>
          <ThemedText className="text-green-700 text-sm">
            Your privacy is important to us. This policy explains how Build Now Pay Later collects, uses, and protects your personal information.
          </ThemedText>
        </View>

        {/* Privacy Commitment */}
        <View className="bg-blue-50 rounded-2xl p-4 mb-6 border border-blue-100">
          <View className="flex-row items-center mb-2">
            <LockClosedIcon size={20} color="#1E5BF2" />
            <ThemedText className="text-blue-800 font-semibold ml-2">Our Privacy Commitment</ThemedText>
          </View>
          <ThemedText className="text-blue-700 text-sm mb-2">
            We are committed to protecting your privacy and ensuring the security of your personal information. We follow industry best practices and comply with applicable data protection laws.
          </ThemedText>
          <View className="flex-row items-center mt-2">
            <EyeIcon size={16} color="#1E5BF2" />
            <ThemedText className="text-blue-700 text-sm ml-1">
              Your data is encrypted and securely stored
            </ThemedText>
          </View>
        </View>

        {/* Privacy Sections */}
        <View className="mb-6">
          <ThemedText className="text-gray-500 text-sm font-semibold mb-3 uppercase tracking-wide">
            PRIVACY POLICY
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

        {/* Data Rights */}
        <View className="bg-purple-50 rounded-2xl p-4 mb-6 border border-purple-100">
          <View className="flex-row items-center mb-2">
            <DocumentTextIcon size={20} color="#8B5CF6" />
            <ThemedText className="text-purple-800 font-semibold ml-2">Your Data Rights</ThemedText>
          </View>
          <ThemedText className="text-purple-700 text-sm mb-2">
            You have control over your personal information. You can:
          </ThemedText>
          <ThemedText className="text-purple-700 text-sm">
            • Access and download your data{'\n'}
            • Update or correct your information{'\n'}
            • Delete your account and data{'\n'}
            • Opt out of marketing communications{'\n'}
            • Request data portability
          </ThemedText>
        </View>

        {/* Contact Privacy Team */}
        <View className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
          <ThemedText className="text-gray-800 font-semibold mb-2">Privacy Questions?</ThemedText>
          <ThemedText className="text-gray-600 text-sm mb-3">
            Our privacy team is here to help with any questions about how we handle your data.
          </ThemedText>
          <TouchableOpacity 
            className="bg-gray-200 py-2 px-4 rounded-xl items-center"
            onPress={() => router.push('/(others)/settings/help-support/contact-support')}
          >
            <ThemedText className="text-gray-700 font-medium">Contact Privacy Team</ThemedText>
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
