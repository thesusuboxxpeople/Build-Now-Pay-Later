import React from 'react';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import Button from './button';

interface ModalProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  options?: string[];
  selectedValues?: string[];
  onSelect?: (value: string) => void;
  onSelectMultiple?: (values: string[]) => void;
  type?: 'single' | 'multiple';
  placeholder?: string;
}

export default function ModalComponent({
  visible,
  onClose,
  title,
  options = [],
  selectedValues = [],
  onSelect,
  onSelectMultiple,
  type = 'single',
  placeholder = "Select an option"
}: ModalProps) {
  console.log('Modal rendering with visible:', visible, 'title:', title);
  const handleSingleSelect = (value: string) => {
    if (onSelect) {
      onSelect(value);
      onClose();
    }
  };

  const handleMultipleToggle = (value: string) => {
    if (onSelectMultiple) {
      if (selectedValues.includes(value)) {
        onSelectMultiple(selectedValues.filter(v => v !== value));
      } else {
        onSelectMultiple([...selectedValues, value]);
      }
    }
  };

  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent={true}
      presentationStyle="overFullScreen"
    >
      <View className="flex-1 bg-black/50 justify-center items-center px-6">
        <View className="bg-white rounded-2xl w-full max-w-sm shadow-2xl" style={{ elevation: 1000 }}>
          {/* Header */}
          <View className="px-6 py-4 border-b border-gray-200">
            <Text className="text-lg font-semibold text-black text-center">{title}</Text>
          </View>
          
          {/* Options List */}
          <ScrollView className="max-h-80">
            <View className="px-6 py-4">
              {type === 'single' ? (
                // Single selection layout
                options.map((option) => (
                  <Pressable
                    key={option}
                    onPress={() => handleSingleSelect(option)}
                    className="py-4 px-4 rounded-xl bg-gray-50 mb-2"
                  >
                    <Text className={`text-base ${selectedValues[0] === option ? 'text-primary-100 font-bold' : 'text-black'}`}>
                      {option}
                    </Text>
                  </Pressable>
                ))
              ) : (
                // Multiple selection layout (chips)
                <View className="flex-row flex-wrap gap-2">
                  {options.map((option) => (
                    <Pressable
                      key={option}
                      onPress={() => handleMultipleToggle(option)}
                      className={`px-4 py-2 rounded-full border ${
                        selectedValues.includes(option)
                          ? 'bg-primary-100 border-primary-100'
                          : 'bg-gray-100 border-gray-300'
                      }`}
                    >
                      <Text className={`text-sm ${
                        selectedValues.includes(option) ? 'text-white font-bold' : 'text-black'
                      }`}>
                        {option}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              )}
            </View>
          </ScrollView>
          
          {/* Close Button */}
          <View className="px-6 py-4 border-t border-gray-200">
            <Button
              title={type === 'multiple' ? 'Done' : 'Cancel'}
              onPress={onClose}
              variant={type === 'multiple' ? 'primary' : 'secondary'}
              size="md"
              fullWidth
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}
