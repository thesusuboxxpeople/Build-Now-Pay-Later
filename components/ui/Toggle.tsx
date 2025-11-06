import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'


interface ToggleOption {
  id: string
  label: string
}

interface ToggleProps {
  options: ToggleOption[]
  selectedId: string
  onSelect: (id: string) => void
  className?: string
}

export const Toggle: React.FC<ToggleProps> = ({
  options,
  selectedId,
  onSelect,
  className = '',
}) => {
  return (
    <View className={`flex-row bg-neutral-100 rounded-xl p-1 ${className}`}>
      {options.map((option) => (
        <TouchableOpacity
          key={option.id}
          onPress={() => onSelect(option.id)}
          className={`flex-1 py-3 px-4 rounded-lg ${
            selectedId === option.id ? 'bg-white' : ''
          }`}
          style={selectedId === option.id ? {
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.05,
            shadowRadius: 2,
            elevation: 2
          } : {}}
          activeOpacity={0.7}
        >
          <Text className={`text-center ${selectedId === option.id ? 'font-semibold text-black' : 'text-gray-600'}`}>
            {option.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  )
}
