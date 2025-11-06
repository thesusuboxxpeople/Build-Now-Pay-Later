import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button, { DangerButton, GhostButton, OutlineButton, PrimaryButton, SecondaryButton } from './button';

export default function ButtonExamples() {
  const [loading, setLoading] = useState(false);

  const handleLoadingDemo = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 3000);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 p-6">
        <Text className="text-2xl font-bold text-gray-800 mb-6">
          Button Component Examples
        </Text>

         {/* Primary Buttons */}
         <View className="mb-8">
           <Text className="text-lg font-semibold text-gray-800 mb-4">
             Primary Buttons (Bright Green with Black Text)
           </Text>
          <View className="gap-3">
            <Button
              title="Primary Small"
              onPress={() => {}}
              variant="primary"
              size="sm"
            />
            <Button
              title="Primary Medium"
              onPress={() => {}}
              variant="primary"
              size="md"
            />
            <Button
              title="Primary Large"
              onPress={() => {}}
              variant="primary"
              size="lg"
            />
            <Button
              title="Primary Extra Large"
              onPress={() => {}}
              variant="primary"
              size="xl"
            />
            <Button
              title="Primary Full Width"
              onPress={() => {}}
              variant="primary"
              size="lg"
              fullWidth
            />
          </View>
        </View>

         {/* Secondary Buttons */}
         <View className="mb-8">
           <Text className="text-lg font-semibold text-gray-800 mb-4">
             Secondary Buttons (Black)
           </Text>
          <View className="gap-3">
            <Button
              title="Secondary Button"
              onPress={() => {}}
              variant="secondary"
              size="md"
            />
            <Button
              title="Secondary Full Width"
              onPress={() => {}}
              variant="secondary"
              size="md"
              fullWidth
            />
          </View>
        </View>

        {/* Outline Buttons */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Outline Buttons
          </Text>
          <View className="gap-3">
            <Button
              title="Outline Button"
              onPress={() => {}}
              variant="outline"
              size="md"
            />
            <Button
              title="Outline Full Width"
              onPress={() => {}}
              variant="outline"
              size="md"
              fullWidth
            />
          </View>
        </View>

        {/* Ghost Buttons */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Ghost Buttons
          </Text>
          <View className="gap-3">
            <Button
              title="Ghost Button"
              onPress={() => {}}
              variant="ghost"
              size="md"
            />
            <Button
              title="Ghost Full Width"
              onPress={() => {}}
              variant="ghost"
              size="md"
              fullWidth
            />
          </View>
        </View>

        {/* Danger Buttons */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Danger Buttons
          </Text>
          <View className="gap-3">
            <Button
              title="Delete Account"
              onPress={() => {}}
              variant="danger"
              size="md"
            />
            <Button
              title="Danger Full Width"
              onPress={() => {}}
              variant="danger"
              size="md"
              fullWidth
            />
          </View>
        </View>

        {/* Loading States */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Loading States
          </Text>
          <View className="gap-3">
            <Button
              title="Loading Demo"
              onPress={handleLoadingDemo}
              variant="primary"
              size="md"
              loading={loading}
              loadingText="Processing..."
            />
            <Button
              title="Always Loading"
              onPress={() => {}}
              variant="secondary"
              size="md"
              loading={true}
            />
          </View>
        </View>

        {/* Disabled States */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Disabled States
          </Text>
          <View className="gap-3">
            <Button
              title="Disabled Primary"
              onPress={() => {}}
              variant="primary"
              size="md"
              disabled={true}
            />
            <Button
              title="Disabled Outline"
              onPress={() => {}}
              variant="outline"
              size="md"
              disabled={true}
            />
          </View>
        </View>

        {/* Convenience Components */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Convenience Components
          </Text>
          <View className="gap-3">
            <PrimaryButton
              title="Primary Button"
              onPress={() => {}}
              size="md"
            />
            <SecondaryButton
              title="Secondary Button"
              onPress={() => {}}
              size="md"
            />
            <OutlineButton
              title="Outline Button"
              onPress={() => {}}
              size="md"
            />
            <GhostButton
              title="Ghost Button"
              onPress={() => {}}
              size="md"
            />
            <DangerButton
              title="Danger Button"
              onPress={() => {}}
              size="md"
            />
          </View>
        </View>

        {/* Button with Icons */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Buttons with Icons
          </Text>
          <View className="gap-3">
            <Button
              title="Save Changes"
              onPress={() => {}}
              variant="primary"
              size="md"
              leftIcon={<Text className="text-white text-lg">💾</Text>}
            />
             <Button
               title="Next Step"
               onPress={() => {}}
               variant="outline"
               size="md"
               rightIcon={<Text className="text-primary-100 text-lg">→</Text>}
             />
            <Button
              title="Download"
              onPress={() => {}}
              variant="secondary"
              size="md"
              leftIcon={<Text className="text-white text-lg">⬇️</Text>}
              rightIcon={<Text className="text-white text-lg">📁</Text>}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
