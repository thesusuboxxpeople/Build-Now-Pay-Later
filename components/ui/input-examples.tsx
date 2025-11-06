import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Input from './input';

export default function InputExamples() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [amount, setAmount] = useState('0.00');
  const [phone, setPhone] = useState('');
  const [search, setSearch] = useState('');

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 p-6">
        <Text className="text-2xl font-bold text-gray-800 mb-6">
          Input Component Examples
        </Text>

        {/* Basic Input */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Basic Input
          </Text>
          <View className="gap-4">
            <Input
              label="Email Address"
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Input
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry
            />
          </View>
        </View>

        {/* Input with Icons */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Input with Icons
          </Text>
          <View className="gap-4">
            <Input
              label="Email with Icon"
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              keyboardType="email-address"
              leftIcon={<Text className="text-gray-500 text-lg">📧</Text>}
            />

            <Input
              label="Password with Icon"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry
              leftIcon={<Text className="text-gray-500 text-lg">🔒</Text>}
              rightIcon={<Text className="text-gray-500 text-lg">👁️</Text>}
            />
          </View>
        </View>

        {/* Input with Dividers */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Input with Dividers
          </Text>
          <View className="gap-4">
            <Input
              label="Amount with Left Divider"
              value={amount}
              onChangeText={setAmount}
              placeholder="0.00"
              keyboardType="numeric"
              leftDivider
              rightIcon={<Text className="text-gray-500 text-lg">$</Text>}
            />

            <Input
              label="Phone with Dividers"
              value={phone}
              onChangeText={setPhone}
              placeholder="Enter phone number"
              keyboardType="phone-pad"
              leftDivider
              rightDivider
              leftIcon={<Text className="text-gray-500 text-lg">📱</Text>}
              rightIcon={<Text className="text-gray-500 text-lg">✓</Text>}
            />
          </View>
        </View>

        {/* Search Input */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Search Input
          </Text>
          <View className="gap-4">
            <Input
              value={search}
              onChangeText={setSearch}
              placeholder="Search..."
              leftIcon={<Text className="text-gray-500 text-lg">🔍</Text>}
              rightIcon={<Text className="text-gray-500 text-lg">✕</Text>}
            />
          </View>
        </View>

        {/* Input States */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Input States
          </Text>
          <View className="gap-4">
            <Input
              label="Normal State"
              placeholder="Normal input"
            />

            <Input
              label="Focused State"
              placeholder="Focused input"
              autoFocus
            />

            <Input
              label="Error State"
              placeholder="Input with error"
              error="This field is required"
            />

            <Input
              label="Disabled State"
              placeholder="Disabled input"
              editable={false}
            />
          </View>
        </View>

        {/* Different Sizes */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Different Heights
          </Text>
          <View className="gap-4">
            <Input
              label="Standard Height (56px)"
              placeholder="Standard height input"
            />

            <Input
              label="Custom Height"
              placeholder="Custom height input"
              inputStyle={{ height: 48 }}
            />
          </View>
        </View>

        {/* Banking Specific Examples */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Banking Examples
          </Text>
          <View className="gap-4">
            <Input
              label="Account Number"
              placeholder="Enter account number"
              leftIcon={<Text className="text-gray-500 text-lg">🏦</Text>}
              leftDivider
            />

            <Input
              label="Transfer Amount"
              placeholder="0.00"
              keyboardType="numeric"
              leftDivider
              rightIcon={<Text className="text-gray-500 text-lg">USD</Text>}
            />

            <Input
              label="PIN"
              placeholder="0000"
              keyboardType="number-pad"
              secureTextEntry
              maxLength={4}
              leftDivider
              rightDivider
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}






