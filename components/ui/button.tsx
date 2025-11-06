import React from 'react';
import { ActivityIndicator, Text, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
  loading?: boolean;
  loadingText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  className?: string;
  textClassName?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export default function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  loadingText,
  leftIcon,
  rightIcon,
  fullWidth = false,
  className = '',
  textClassName = '',
  style,
  textStyle,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  // Base button styles
  const baseButtonStyles = `
    rounded-full
    flex-row
    items-center
    justify-center
    ${fullWidth ? 'w-full' : ''}
  `;

  // Variant styles
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return `
          bg-primary-100
          ${isDisabled ? 'bg-gray-300' : 'active:opacity-90'}
        `;
      case 'secondary':
        return `
          bg-black
          ${isDisabled ? 'bg-white' : 'active:opacity-90'}
        `;
      case 'outline':
        return `
          border-2
          border-primary-100
          bg-transparent
          ${isDisabled ? 'border-gray-300' : 'active:bg-primary-50'}
        `;
      case 'ghost':
        return `
          bg-transparent
          ${isDisabled ? '' : 'active:bg-gray-100'}
        `;
      case 'danger':
        return `
          bg-red-600
          ${isDisabled ? 'bg-gray-300' : 'active:bg-red-700'}
        `;
      default:
        return `
          bg-primary-100
          ${isDisabled ? 'bg-gray-300' : 'active:opacity-90'}
        `;
    }
  };

  // Size styles
  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'px-3 py-2 min-h-[36px]';
      case 'md':
        return 'px-4 py-3 min-h-[44px]';
      case 'lg':
        return 'px-6 py-4 min-h-[52px]';
      case 'xl':
        return 'px-8 py-5 min-h-[60px]';
      default:
        return 'px-4 py-3 min-h-[44px]';
    }
  };

  // Text size styles
  const getTextSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'text-sm';
      case 'md':
        return 'text-base';
      case 'lg':
        return 'text-lg';
      case 'xl':
        return 'text-xl';
      default:
        return 'text-base';
    }
  };

  // Text color styles
  const getTextColorStyles = () => {
    if (isDisabled) {
      return 'text-white/50';
    }
    
    switch (variant) {
      case 'primary':
        return 'text-white/80';
      case 'secondary':
        return 'text-white';
      case 'outline':
        return 'text-primary-100';
      case 'ghost':
        return 'text-gray-700';
      case 'danger':
        return 'text-white';
      default:
        return 'text-black';
    }
  };

  const buttonStyles = `
    ${baseButtonStyles}
    ${getVariantStyles()}
    ${getSizeStyles()}
    ${className}
  `;

  const textStyles = `
    font-semibold
    text-center
    ${getTextSizeStyles()}
    ${getTextColorStyles()}
    ${textClassName}
  `;

  const displayText = loading ? (loadingText || 'Loading...') : title;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      className={buttonStyles}
      style={style}
      activeOpacity={0.8}
    >
      {loading && (
        <ActivityIndicator
          size="small"
          color={variant === 'outline' ? '#4ADE80' : variant === 'primary' ? 'rgba(255, 255, 255, 0.8)' : '#ffffff'}
          className="mr-2"
        />
      )}
      
      {!loading && leftIcon && (
        <View className="mr-2">
          {leftIcon}
        </View>
      )}
      
      <Text className={textStyles} style={textStyle}>
        {displayText}
      </Text>
      
      {!loading && rightIcon && (
        <View className="ml-2">
          {rightIcon}
        </View>
      )}
    </TouchableOpacity>
  );
}

// Export individual button variants for convenience
export const PrimaryButton = (props: Omit<ButtonProps, 'variant'>) => (
  <Button {...props} variant="primary" />
);

export const SecondaryButton = (props: Omit<ButtonProps, 'variant'>) => (
  <Button {...props} variant="secondary" />
);

export const OutlineButton = (props: Omit<ButtonProps, 'variant'>) => (
  <Button {...props} variant="outline" />
);

export const GhostButton = (props: Omit<ButtonProps, 'variant'>) => (
  <Button {...props} variant="ghost" />
);

export const DangerButton = (props: Omit<ButtonProps, 'variant'>) => (
  <Button {...props} variant="danger" />
);
