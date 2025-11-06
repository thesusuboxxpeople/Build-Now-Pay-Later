import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import { ThemedText } from '@/components/ui/ThemedText'
import { useToast } from '@/context/ToastContext'
import { useRouter } from 'expo-router'
import { Linking, TouchableOpacity, View } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import {
  ChatBubbleLeftRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  EnvelopeIcon,
  GlobeAltIcon,
  HeartIcon,
  PhoneIcon,
  QuestionMarkCircleIcon,
  StarIcon
} from 'react-native-heroicons/outline'

interface HelpItem {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  onPress: () => void
  isComingSoon?: boolean
}

interface FAQItem {
  id: string
  question: string
  answer: string
  category: 'general' | 'payment' | 'verification' | 'property'
}

export default function HelpSupportScreen() {
  const router = useRouter()
  const { showToast } = useToast()

  const openURL = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url)
      if (supported) {
        await Linking.openURL(url)
      } else {
        showToast('Unable to open link', 'error')
      }
    } catch (error) {
      showToast('Error opening link', 'error')
    }
  }

  const openEmail = () => {
    Linking.openURL('mailto:support@bnplghana.com?subject=Support Request')
  }

  const openPhone = () => {
    Linking.openURL('tel:+233123456789')
  }

  const helpItems: HelpItem[] = [
    {
      id: '1',
      title: 'Contact Support',
      description: 'Get help from our support team',
      icon: <ChatBubbleLeftRightIcon size={20} color="#1E5BF2" />,
      onPress: () => router.push('/(others)/settings/help-support/contact-support')
    },
    {
      id: '2',
      title: 'Email Support',
      description: 'support@bnplghana.com',
      icon: <EnvelopeIcon size={20} color="#1E5BF2" />,
      onPress: openEmail
    },
    {
      id: '3',
      title: 'Phone Support',
      description: '+233 123 456 789',
      icon: <PhoneIcon size={20} color="#1E5BF2" />,
      onPress: openPhone
    },
    {
      id: '4',
      title: 'Frequently Asked Questions',
      description: 'Find answers to common questions',
      icon: <QuestionMarkCircleIcon size={20} color="#1E5BF2" />,
      onPress: () => router.push('/(others)/settings/help-support/faq')
    },
    {
      id: '5',
      title: 'Live Chat',
      description: 'Chat with our support team',
      icon: <ChatBubbleLeftRightIcon size={20} color="#1E5BF2" />,
      onPress: () => showToast('Live chat coming soon', 'info'),
      isComingSoon: true
    }
  ]

  const socialLinks = [
    {
      id: '1',
      title: 'Facebook',
      description: '@BNPLGhana',
      icon: <GlobeAltIcon size={20} color="#1877F2" />,
      onPress: () => openURL('https://facebook.com/BNPLGhana')
    },
    {
      id: '2',
      title: 'Twitter',
      description: '@BNPLGhana',
      icon: <GlobeAltIcon size={20} color="#1DA1F2" />,
      onPress: () => openURL('https://twitter.com/BNPLGhana')
    },
    {
      id: '3',
      title: 'Instagram',
      description: '@BNPLGhana',
      icon: <GlobeAltIcon size={20} color="#E4405F" />,
      onPress: () => openURL('https://instagram.com/BNPLGhana')
    },
    {
      id: '4',
      title: 'LinkedIn',
      description: '@BNPLGhana',
      icon: <GlobeAltIcon size={20} color="#0077B5" />,
      onPress: () => openURL('https://linkedin.com/company/BNPLGhana')
    },
    {
      id: '5',
      title: 'Website',
      description: 'www.bnplghana.com',
      icon: <GlobeAltIcon size={20} color="#1E5BF2" />,
      onPress: () => openURL('https://www.bnplghana.com')
    }
  ]

  const faqs: FAQItem[] = [
    {
      id: '1',
      question: 'How does BNPL Ghana work?',
      answer: 'BNPL Ghana allows you to buy your dream home by paying just 30% upfront, move in immediately, and pay the rest flexibly through daily, weekly, or monthly payments.',
      category: 'general'
    },
    {
      id: '2',
      question: 'What payment methods do you accept?',
      answer: 'We accept Mobile Money (MoMo), bank transfers, and debit/credit cards for payments.',
      category: 'payment'
    },
    {
      id: '3',
      question: 'How long does verification take?',
      answer: 'Account verification typically takes 24-48 hours after all required documents are submitted.',
      category: 'verification'
    },
    {
      id: '4',
      question: 'Can I change my payment schedule?',
      answer: 'Yes, you can adjust your payment schedule from daily to weekly or monthly, subject to approval.',
      category: 'payment'
    },
    {
      id: '5',
      question: 'What happens if I miss a payment?',
      answer: 'We have flexible payment options. Contact our support team if you need to reschedule payments.',
      category: 'payment'
    },
    {
      id: '6',
      question: 'Are the properties verified?',
      answer: 'Yes, all properties listed on our platform are verified by our team and come with legal documentation.',
      category: 'property'
    }
  ]

  const MenuRow = ({ item, isLast = false }: { item: HelpItem, isLast?: boolean }) => (
    <TouchableOpacity 
      onPress={item.onPress}
      className={`flex-row items-center justify-between py-4 ${!isLast ? 'border-b border-gray-100' : ''}`}
      activeOpacity={0.7}
    >
      <View className="flex-row items-center flex-1">
        <View className="w-6 mr-4">{item.icon}</View>
        <View className="flex-1">
          <View className="flex-row items-center">
            <ThemedText className="text-gray-800 font-medium">{item.title}</ThemedText>
            {item.isComingSoon && (
              <View className="ml-2 bg-yellow-100 px-2 py-0.5 rounded-full">
                <ThemedText className="text-yellow-700 text-xs font-medium">Soon</ThemedText>
              </View>
            )}
          </View>
          <ThemedText className="text-gray-500 text-sm mt-1">{item.description}</ThemedText>
        </View>
      </View>
      <ChevronRightIcon size={20} color="#D1D5DB" />
    </TouchableOpacity>
  )

  const SocialRow = ({ item, isLast = false }: { item: HelpItem, isLast?: boolean }) => (
    <TouchableOpacity 
      onPress={item.onPress}
      className={`flex-row items-center justify-between py-3 ${!isLast ? 'border-b border-gray-100' : ''}`}
      activeOpacity={0.7}
    >
      <View className="flex-row items-center flex-1">
        <View className="w-6 mr-4">{item.icon}</View>
        <View className="flex-1">
          <ThemedText className="text-gray-800 font-medium">{item.title}</ThemedText>
          <ThemedText className="text-gray-500 text-sm mt-1">{item.description}</ThemedText>
        </View>
      </View>
      <ChevronRightIcon size={20} color="#D1D5DB" />
    </TouchableOpacity>
  )

  const FAQRow = ({ item, isLast = false }: { item: FAQItem, isLast?: boolean }) => (
    <TouchableOpacity 
      onPress={() => showToast(`FAQ: ${item.question}`, 'info')}
      className={`flex-row items-start justify-between py-4 ${!isLast ? 'border-b border-gray-100' : ''}`}
      activeOpacity={0.7}
    >
      <View className="flex-1">
        <ThemedText className="text-gray-800 font-medium mb-1">{item.question}</ThemedText>
        <ThemedText className="text-gray-500 text-sm leading-5">{item.answer}</ThemedText>
      </View>
    </TouchableOpacity>
  )

  return (
    <AppView 
      useSafeArea 

      withPadding={true} 
      centered={false}
   
    >
      
      <Header
          title="Help & Support"
          leftComponent={
            <TouchableOpacity onPress={() => router.back()}>
              <ChevronLeftIcon size={24} color="#000" />
            </TouchableOpacity>
          }
          className="bg-white border-b border-gray-100"
        />    
          <ScrollView  showsVerticalScrollIndicator={false}  className="">
        {/* Support Options */}
        <View className="mb-6 mt-3">
          <ThemedText className="text-gray-500 text-sm font-semibold mb-3 uppercase tracking-wide">GET HELP</ThemedText>
          <View className="bg-white p-2 rounded-2xl border border-gray-100">
            {helpItems.map((item, index) => (
              <MenuRow 
                key={item.id}
                item={item}
                isLast={index === helpItems.length - 1}
              />
            ))}
          </View>
        </View>

        {/* Social Media */}
        <View className="mb-6">
          <ThemedText className="text-gray-500 text-sm font-semibold mb-3 uppercase tracking-wide">FOLLOW US</ThemedText>
          <View className="bg-white p-2 rounded-2xl border border-gray-100">
            {socialLinks.map((item, index) => (
              <SocialRow 
                key={item.id}
                item={item}
                isLast={index === socialLinks.length - 1}
              />
            ))}
          </View>
        </View>

        {/* FAQ Section */}
        <View className="mb-6">
          <ThemedText className="text-gray-500 text-sm font-semibold mb-3 uppercase tracking-wide">FREQUENTLY ASKED QUESTIONS</ThemedText>
          <View className="bg-white p-2 rounded-2xl border border-gray-100">
            {faqs.map((item, index) => (
              <FAQRow 
                key={item.id}
                item={item}
                isLast={index === faqs.length - 1}
              />
            ))}
          </View>
        </View>

        {/* Legal Documents */}
        <View className="mb-6">
          <ThemedText className="text-gray-500 text-sm font-semibold mb-3 uppercase tracking-wide">LEGAL</ThemedText>
          <View className="bg-white p-2 rounded-2xl border border-gray-100">
            <MenuRow 
              item={{
                id: 'terms',
                title: 'Terms & Conditions',
                description: 'Read our terms of service',
                icon: <QuestionMarkCircleIcon size={20} color="#6B7280" />,
                onPress: () => router.push('/(others)/settings/help-support/terms-conditions')
              }}
            />
            <MenuRow 
              item={{
                id: 'privacy',
                title: 'Privacy Policy',
                description: 'How we protect your data',
                icon: <QuestionMarkCircleIcon size={20} color="#6B7280" />,
                onPress: () => router.push('/(others)/settings/help-support/privacy-policy')
              }}
              isLast={true}
            />
          </View>
        </View>

        {/* Support Hours */}
        <View className="bg-blue-50 rounded-2xl p-4 mb-6 border border-blue-100">
          <View className="flex-row items-center mb-2">
            <ClockIcon size={20} color="#1E5BF2" />
            <ThemedText className="text-blue-800 font-semibold ml-2">Support Hours</ThemedText>
          </View>
          <ThemedText className="text-blue-700 text-sm">
            Monday - Friday: 8:00 AM - 6:00 PM{'\n'}
            Saturday: 9:00 AM - 4:00 PM{'\n'}
            Sunday: Closed
          </ThemedText>
        </View>

        {/* App Info */}
        <View className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
          <View className="flex-row items-center mb-2">
            <HeartIcon size={20} color="#EF4444" />
            <ThemedText className="text-gray-800 font-semibold ml-2">Made with ❤️ in Ghana</ThemedText>
          </View>
          <ThemedText className="text-gray-600 text-sm mb-2">
            BNPL Ghana - Helping you own your dream home
          </ThemedText>
          <View className="flex-row items-center">
            <StarIcon size={16} color="#F59E0B" />
            <ThemedText className="text-gray-600 text-sm ml-1">Version 1.0.0</ThemedText>
          </View>
        </View>
      </ScrollView>
    </AppView>
  )
}
