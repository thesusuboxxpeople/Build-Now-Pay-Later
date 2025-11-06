import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Platform, Text, TextInput, TextInputProps, TouchableOpacity, View } from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  leftDivider?: boolean;
  rightDivider?: boolean;
  className?: string;
  labelClassName?: string;
  errorClassName?: string;
}

export default function Input({
  label,
  error,
  leftIcon,
  rightIcon,
  leftDivider = false,
  rightDivider = false,
  className = '',
  labelClassName = '',
  errorClassName = '',
  ...props
}: InputProps) {
  const hasError = !!error;
  const isMultiline = !!(props as TextInputProps).multiline;
  const isPassword = props.secureTextEntry;
  const [showPassword, setShowPassword] = useState(false);

  const baseInputStyles = `
    bg-white
    border
    rounded-xl
    px-4
    ${isMultiline ? 'py-3 min-h-[120px]' : 'h-14 min-h-[56px]'}
    text-gray-800
    text-base
    ${hasError ? 'border-red-500' : 'border-gray-200'}
    ${props.editable === false ? 'bg-gray-100' : ''}
  `;

  const inputContainerStyles = `
    flex-row
    items-center
    ${baseInputStyles}
    ${className}
  `;

  const labelStyles = `
    text-gray-700

    mb-2
    ${labelClassName}
  `;

  const errorStyles = `
    text-red-500
    text-sm
    mt-1
    ${errorClassName}
  `;

  return (
    <View className="w-full">
      {label && (
        <Text className={labelStyles}>
          {label}
        </Text>
      )}
      
      <View className={inputContainerStyles}>
        {(leftIcon || leftDivider) && (
          <View className="flex-row items-center mr-3">
            {leftIcon && (
              <View className="mr-2">
                {leftIcon}
              </View>
            )}
            {leftDivider && (
              <View className="w-px self-stretch bg-gray-300" />
            )}
          </View>
        )}
        
        <TextInput
          className="flex-1 text-gray-800 text-base"
          placeholderTextColor="#9CA3AF"
          style={[
            {
              paddingVertical: 0,
              // paddingTop: 0,
              // paddingBottom: 0,
              margin: 0,
              marginVertical: 0,
              includeFontPadding: false as any,
              ...(isMultiline
                ? { 
                    textAlignVertical: 'top' as any,
                    paddingTop: 12,
                    paddingBottom: 12,
                  }
                : Platform.OS === 'android' 
                  ? {
                      textAlignVertical: 'center' as any,
                      height: 56,
                    }
                  : {
                      textAlignVertical: 'center' as any,
                      height: 56,
                      lineHeight: 18,
                    }),
            },
            props.style,
          ]}
          {...(isMultiline ? { multiline: true } : { multiline: false, numberOfLines: 1 })}
          {...props}
          secureTextEntry={isPassword ? !showPassword : props.secureTextEntry}
        />
        
        {(rightIcon || rightDivider || isPassword) && (
          <View className="flex-row items-center ml-3">
            {rightDivider && (
              <View className="w-px self-stretch bg-gray-300 mr-2" />
            )}
            {isPassword && (
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                className="p-1"
                activeOpacity={0.7}
              >
                <Ionicons
                  name={showPassword ? "eye-off" : "eye"}
                  size={20}
                  color="#6B7280"
                />
              </TouchableOpacity>
            )}
            {rightIcon && (
              <View className={isPassword ? "ml-2" : ""}>
                {rightIcon}
              </View>
            )}
          </View>
        )}
      </View>
      
      {error && (
        <Text className={errorStyles}>
          {error}
        </Text>
      )}
    </View>
  );
}