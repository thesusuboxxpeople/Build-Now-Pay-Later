import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import { ThemedText } from '@/components/ui/ThemedText'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { RefreshControl, ScrollView } from 'react-native-gesture-handler'
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  QuestionMarkCircleIcon
} from 'react-native-heroicons/outline'

interface FAQ {
  id: string
  question: string
  answer: string
  category: string
}

export default function FAQScreen() {
  const router = useRouter()
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null)

  const faqs: FAQ[] = [
    // General Questions
    {
      id: '1',
      question: 'How does Build Now Pay Later work?',
      answer: 'BNPL allows you to pay a 30% deposit to lock a property and move in immediately. You then complete payment through daily, weekly, or monthly contributions using mobile money or bank deductions.',
      category: 'general'
    },
    {
      id: '2',
      question: 'What is the minimum deposit required?',
      answer: 'The minimum deposit is 30% of the property value. This allows you to secure your property and move in while you complete the remaining payment.',
      category: 'general'
    },
    {
      id: '3',
      question: 'How do I apply for a property?',
      answer: 'Browse available properties, select one you like, and click "Apply Now". Fill out the application form and pay the required deposit to secure your property.',
      category: 'general'
    },
    // Payment Questions
    {
      id: '4',
      question: 'What payment methods are accepted?',
      answer: 'We accept Mobile Money (MTN, Vodafone, AirtelTigo), bank transfers, and credit/debit cards. All payments are secure and encrypted.',
      category: 'payments'
    },
    {
      id: '5',
      question: 'Can I change my payment schedule?',
      answer: 'Yes, you can change your payment schedule by contacting our support team. Changes may be subject to approval and could affect your payment terms.',
      category: 'payments'
    },
    {
      id: '6',
      question: 'What happens if I miss a payment?',
      answer: 'We\'ll send you reminders and work with you to catch up. Late fees may apply, but we\'re committed to helping you stay on track with your payments.',
      category: 'payments'
    },
    // Property Questions
    {
      id: '7',
      question: 'Can I visit properties before applying?',
      answer: 'Yes! We encourage property visits. Contact the developer directly or our support team to arrange a viewing appointment.',
      category: 'properties'
    },
    {
      id: '8',
      question: 'What if there are issues with my property?',
      answer: 'Contact our support team immediately. We work with developers to ensure quality and will help resolve any issues with your property.',
      category: 'properties'
    },
    {
      id: '9',
      question: 'Can I transfer my property to someone else?',
      answer: 'Property transfers are possible but require approval and may involve transfer fees. Contact our support team for more information.',
      category: 'properties'
    },
    // Account Questions
    {
      id: '10',
      question: 'How do I verify my account?',
      answer: 'Complete the KYC process by uploading required documents like ID, proof of address, and income verification. This helps us provide better service and secure your account.',
      category: 'account'
    },
    {
      id: '11',
      question: 'How do I reset my password?',
      answer: 'Go to the login screen and tap "Forgot Password". Enter your email and follow the instructions sent to your email to reset your password.',
      category: 'account'
    },
    {
      id: '12',
      question: 'How do I update my personal information?',
      answer: 'Go to Profile > Personal Information to update your details. Some changes may require verification.',
      category: 'account'
    }
  ]

  const categories = [
    { id: 'general', title: 'General Questions', icon: <QuestionMarkCircleIcon size={20} color="#1E5BF2" /> },
    { id: 'payments', title: 'Payments', icon: <QuestionMarkCircleIcon size={20} color="#10B981" /> },
    { id: 'properties', title: 'Properties', icon: <QuestionMarkCircleIcon size={20} color="#8B5CF6" /> },
    { id: 'account', title: 'Account', icon: <QuestionMarkCircleIcon size={20} color="#F59E0B" /> }
  ]

  const getFAQsByCategory = (category: string) => {
    return faqs.filter(faq => faq.category === category)
  }

  const toggleFAQ = (id: string) => {
    setExpandedFAQ(expandedFAQ === id ? null : id)
  }

  const FAQItem = ({ faq }: { faq: FAQ }) => {
    const isExpanded = expandedFAQ === faq.id
    
    return (
      <TouchableOpacity 
        className="border-b border-gray-100 p-4"
        onPress={() => toggleFAQ(faq.id)}
      >
        <View className="flex-row items-center justify-between">
          <View className="flex-1 mr-3">
            <ThemedText className="text-gray-800 font-medium text-sm">
              {faq.question}
            </ThemedText>
          </View>
          <View className="ml-2">
            {isExpanded ? (
              <ChevronDownIcon size={20} color="#6B7280" />
            ) : (
              <ChevronRightIcon size={20} color="#6B7280" />
            )}
          </View>
        </View>
        {isExpanded && (
          <View className="mt-3">
            <ThemedText className="text-gray-600 text-sm leading-5">
              {faq.answer}
            </ThemedText>
          </View>
        )}
      </TouchableOpacity>
    )
  }

  return (
    <AppView 
      useSafeArea 

      withPadding={true} 
      centered={false}

    >

<Header
          title="FAQ"
          leftComponent={
            <TouchableOpacity onPress={() => router.back()}>
              <ChevronLeftIcon size={24} color="#000" />
            </TouchableOpacity>
          }
          className="bg-white border-b border-gray-100"
        />
      <ScrollView className="flex-1 pt-5" showsVerticalScrollIndicator={false}
       contentContainerStyle={{ flexGrow: 1, paddingBottom:100 }}
       style={{ flex: 1 }} keyboardShouldPersistTaps="handled" 
       refreshControl={<RefreshControl refreshing={false} onRefresh={() => {}} />}>
        {/* Introduction */}
        <View className="bg-blue-50 rounded-2xl p-4 mb-6 border border-blue-100">
          <View className="flex-row items-center mb-2">
            <QuestionMarkCircleIcon size={20} color="#1E5BF2" />
            <ThemedText className="text-blue-800 font-semibold ml-2">Frequently Asked Questions</ThemedText>
          </View>
          <ThemedText className="text-blue-700 text-sm">
            Find answers to common questions about Build Now Pay Later. Can't find what you're looking for? Contact our support team.
          </ThemedText>
        </View>

        {/* FAQ Categories */}
        {categories.map((category) => {
          const categoryFAQs = getFAQsByCategory(category.id)
          
          return (
            <View key={category.id} className="mb-6">
              <View className="flex-row items-center mb-3">
                {category.icon}
                <ThemedText className="text-gray-500 text-sm font-semibold ml-2 uppercase tracking-wide">
                  {category.title}
                </ThemedText>
              </View>
              <View className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                {categoryFAQs.map((faq, index) => (
                  <FAQItem 
                    key={faq.id}
                    faq={faq}
                  />
                ))}
              </View>
            </View>
          )
        })}

        {/* Contact Support */}
        <View className="bg-gray-50 rounded-2xl p-4 mt-6 border border-gray-100">
          <ThemedText className="text-gray-800 font-semibold mb-2">Still Need Help?</ThemedText>
          <ThemedText className="text-gray-600 text-sm mb-3">
            Can't find the answer you're looking for? Our support team is here to help.
          </ThemedText>
          <TouchableOpacity 
            className="bg-gray-200 py-2 px-4 rounded-xl items-center"
            onPress={() => router.push('/(others)/settings/help-support')}
          >
            <ThemedText className="text-gray-700 font-medium">Contact Support</ThemedText>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </AppView>
  )
}
