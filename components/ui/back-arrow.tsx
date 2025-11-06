import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity, TouchableOpacityProps } from 'react-native';

interface BackArrowProps extends TouchableOpacityProps {
  size?: number;
  color?: string;
  onPress?: () => void;
}

export default function BackArrow({ 
  size = 28, 
  color = '#6B7280', 
  onPress,
  ...props 
}: BackArrowProps) {
  return (
    <TouchableOpacity 
      onPress={onPress}
      className="p-2"
      {...props}
    >
      <Ionicons 
        name="arrow-back" 
        size={size} 
        color={color} 
      />
    </TouchableOpacity>
  );
}




