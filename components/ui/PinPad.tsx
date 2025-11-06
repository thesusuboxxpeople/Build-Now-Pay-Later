import { Ionicons } from '@expo/vector-icons'
import React, { useCallback, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

interface PinPadProps {
  title?: string
  subtitle?: string
  onComplete: (pin: string) => void
}

export const PinPad: React.FC<PinPadProps> = ({ title, subtitle, onComplete }) => {
  const [pin, setPin] = useState('')

  const handleKey = useCallback((key: string) => {
    if (key === 'back') {
      setPin((p) => p.slice(0, -1))
      return
    }
    if (pin.length >= 4) return
    const next = pin + key
    setPin(next)
    if (next.length === 4) {
      setTimeout(() => onComplete(next), 120)
    }
  }, [pin, onComplete])

  return (
    <View className="flex-1">
      {(title || subtitle) && (
        <View className="mt-6">
          {title ? <Text className="text-3xl font-semibold text-black">{title}</Text> : null}
          {subtitle ? <Text className="text-gray-500 mt-2">{subtitle}</Text> : null}
        </View>
      )}

      {/* PIN boxes */}
      <View className="flex-row items-center justify-center gap-5 mt-8 mb-10">
        {[0,1,2,3].map((i) => (
          <View key={i} className="w-14 h-14 rounded-2xl bg-gray-100 items-center justify-center">
            <Text className="text-3xl font-extrabold text-black" style={{ lineHeight: 56, textAlignVertical: 'center' as any }}>
              {pin[i] ? '*' : ''}
            </Text>
          </View>
        ))}
      </View>

      {/* Keypad */}
      <View className="items-center justify-center">
        <View className="w-full max-w-[360px]">
          {[['1','2','3'],['4','5','6'],['7','8','9']].map((row) => (
            <View key={row.join('-')} className="flex-row justify-between mb-6">
              {row.map((k) => (
                <TouchableOpacity key={k} onPress={() => handleKey(k)} className="w-20 h-20 items-center justify-center">
                  <Text className="text-2xl text-black">{k}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
          <View className="flex-row justify-between">
            <View className="w-20 h-20" />
            <TouchableOpacity onPress={() => handleKey('0')} className="w-20 h-20 items-center justify-center">
              <Text className="text-2xl text-black">0</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleKey('back')} className="w-20 h-20 items-center justify-center">
              <Ionicons name="backspace-outline" size={24} color="#111827" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  )
}






