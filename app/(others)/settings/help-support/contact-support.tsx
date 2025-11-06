import { AppView } from '@/components/AppView'
import { Header } from '@/components/Header'
import { ThemedText } from '@/components/ui/ThemedText'
import Button from '@/components/ui/button'
import { useToast } from '@/context/ToastContext'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { Linking, TextInput, TouchableOpacity, View } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import {
  ChatBubbleLeftRightIcon,
  ChevronLeftIcon,
  ClockIcon,
  EnvelopeIcon,
  PaperAirplaneIcon,
  PhoneIcon
} from 'react-native-heroicons/outline'

interface ContactMethod {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  action: string
  value: string
}

export default function ContactSupportScreen() {
  const router = useRouter()
  const { showToast } = useToast()
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const contactMethods: ContactMethod[] = [
    {
      id: '1',
      title: 'Call Us',
      description: 'Speak with our support team directly',
      icon: <PhoneIcon size={20} color="#1E5BF2" />,
      action: 'call',
      value: '+233 20 123 4567'
    },
    {
      id: '2',
      title: 'Email Us',
      description: 'Send us a detailed message',
      icon: <EnvelopeIcon size={20} color="#10B981" />,
      action: 'email',
      value: 'support@bnpl.com.gh'
    },
  
  ]

  const handleContact = async (method: ContactMethod) => {
    try {
      switch (method.action) {
        case 'call':
          await Linking.openURL(`tel:${method.value}`)
          break
        case 'email':
          await Linking.openURL(`mailto:${method.value}`)
          break
        case 'chat':
          showToast('Live chat feature coming soon', 'info')
          break
      }
    } catch (error) {
      showToast('Unable to open contact method', 'error')
    }
  }

  const handleSubmitMessage = async () => {
    if (!message.trim()) {
      showToast('Please enter a message', 'error')
      return
    }

    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      showToast('Message sent successfully! We\'ll get back to you soon.', 'success')
      setMessage('')
    }, 2000)
  }

  const ContactMethodCard = ({ method }: { method: ContactMethod }) => (
    <TouchableOpacity 
      className="bg-white p-4 rounded-2xl border border-gray-100 mb-3"
      onPress={() => handleContact(method)}
    >
      <View className="flex-row items-center">
        <View className="w-12 h-12 bg-gray-50 rounded-xl items-center justify-center mr-4">
          {method.icon}
        </View>
        <View className="flex-1">
          <ThemedText className="text-gray-800 font-semibold">{method.title}</ThemedText>
          <ThemedText className="text-gray-500 text-sm mt-1">{method.description}</ThemedText>
          {method.action !== 'chat' && (
            <ThemedText className="text-blue-600 text-sm mt-1 font-medium">{method.value}</ThemedText>
          )}
        </View>
        <View className="ml-2">
          <PaperAirplaneIcon size={20} color="#6B7280" />
        </View>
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
          title="Contact Support"
          leftComponent={
            <TouchableOpacity onPress={() => router.back()}>
              <ChevronLeftIcon size={24} color="#000" />
            </TouchableOpacity>
          }
          className="bg-white border-b border-gray-100"
        />
      <ScrollView className=" pt-5 pb-10" contentContainerStyle={{ flexGrow: 1, paddingBottom:100}} showsVerticalScrollIndicator={false} >
        {/* Support Hours */}
        <View className="bg-green-50 rounded-2xl p-4 mb-6 border border-green-100">
          <View className="flex-row items-center mb-2">
            <ClockIcon size={20} color="#10B981" />
            <ThemedText className="text-green-800 font-semibold ml-2">Support Hours</ThemedText>
          </View>
          <ThemedText className="text-green-700 text-sm mb-1">
            Monday - Friday: 8:00 AM - 6:00 PM
          </ThemedText>
          <ThemedText className="text-green-700 text-sm">
            Saturday: 9:00 AM - 4:00 PM
          </ThemedText>
          <ThemedText className="text-green-600 text-xs mt-2">
            Sunday: Closed (Emergency support available)
          </ThemedText>
        </View>

        {/* Contact Methods */}
        <View className="mb-6">
          <ThemedText className="text-gray-500 text-sm font-semibold mb-3 uppercase tracking-wide">
            GET IN TOUCH
          </ThemedText>
          {contactMethods.map((method) => (
            <ContactMethodCard key={method.id} method={method} />
          ))}
        </View>

        {/* Send Message */}
        <View className="mb-6">
          <ThemedText className="text-gray-500 text-sm font-semibold mb-3 uppercase tracking-wide">
            SEND US A MESSAGE
          </ThemedText>
          <View className="bg-white rounded-2xl border border-gray-100 p-4">
            <ThemedText className="text-gray-800 font-medium mb-3">Describe your issue</ThemedText>
            <TextInput
              className="bg-gray-50 rounded-xl p-4 text-gray-800 min-h-[120px] text-base"
              placeholder="Tell us what you need help with..."
              placeholderTextColor="#9CA3AF"
              multiline
              value={message}
              onChangeText={setMessage}
              textAlignVertical="top"
            />
            <Button
              title={isSubmitting ? "Sending..." : "Send Message"}
              onPress={handleSubmitMessage}
              disabled={isSubmitting}
              className="mt-4"
            />
          </View>
        </View>

        {/* Response Time */}
        <View className="bg-blue-50 rounded-2xl p-4 mb-6 border border-blue-100">
          <View className="flex-row items-center mb-2">
            <ChatBubbleLeftRightIcon size={20} color="#1E5BF2" />
            <ThemedText className="text-blue-800 font-semibold ml-2">Response Time</ThemedText>
          </View>
          <ThemedText className="text-blue-700 text-sm mb-1">
            • Email: Within 24 hours
          </ThemedText>
          <ThemedText className="text-blue-700 text-sm mb-1">
            • Phone: Immediate during business hours
          </ThemedText>
          <ThemedText className="text-blue-700 text-sm">
            • Live Chat: Within 5 minutes
          </ThemedText>
        </View>

        {/* FAQ Link */}
        <View className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
          <ThemedText className="text-gray-800 font-semibold mb-2">Quick Help</ThemedText>
          <ThemedText className="text-gray-600 text-sm mb-3">
            Check our FAQ section for instant answers to common questions.
          </ThemedText>
          <TouchableOpacity 
            className="bg-gray-200 py-2 px-4 rounded-xl items-center"
            onPress={() => router.push('/(others)/settings/help-support/faq')}
          >
            <ThemedText className="text-gray-700 font-medium">View FAQ</ThemedText>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </AppView>
  )
}
