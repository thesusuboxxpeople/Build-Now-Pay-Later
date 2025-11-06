import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { Float } from '../Animation'
import Button from './button'

interface BalanceCardProps {
  label: string
  amount?: string
  backgroundColor?: string
  actionTitle?: string
  onActionPress?: () => void
  subtitle?: string
  subtitleOnPress?: () => void
}

export const BalanceCard: React.FC<BalanceCardProps> = ({
  label,
  amount = '₵00.00',
  backgroundColor = '#8A0303',
  actionTitle,
  onActionPress,
  subtitle,
  subtitleOnPress,
}) => {
  const [show, setShow] = React.useState(true)

  return (
    <View className="rounded-2xl p-6" style={{ backgroundColor }}>
      <View className="flex-row justify-between items-center">
        <Text className="text-white/80">{label}</Text>
        <TouchableOpacity
          onPress={() => setShow((s) => !s)}
          accessibilityRole="button"
          accessibilityLabel={show ? 'Hide balance' : 'Show balance'}
        >
          <MaterialIcons name={show ? 'visibility' : 'visibility-off'} size={20} color="#ffffff" />
        </TouchableOpacity>
      </View>
      <Text className="text-white text-4xl font-semibold mt-3">{show ? amount : '********'}</Text>
      {subtitle ? (
        subtitleOnPress ? (
          <TouchableOpacity onPress={subtitleOnPress} accessibilityRole="button">
            <Text className="mt-1 underline" style={{ color: 'rgba(255,255,255,0.9)' }}>{subtitle}</Text>
          </TouchableOpacity>
        ) : (
          <Text className="mt-1" style={{ color: 'rgba(255,255,255,0.8)' }}>{subtitle}</Text>
        )
      ) : null}
      {actionTitle ? (
        <Float duration={4000} delay={0}>
          <View className="mt-1 self-end">
            <Button title={actionTitle} variant="secondary" size="sm" onPress={onActionPress || (() => {})} />
          </View>
        </Float>
      ) : null}
    </View>
  )
}

export default BalanceCard