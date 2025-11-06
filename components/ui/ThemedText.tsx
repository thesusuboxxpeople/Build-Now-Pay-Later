import React from 'react';
import { Text, TextProps } from 'react-native';

interface ThemedTextProps extends TextProps {
  fontFamily?: 'OpenSans-SemiCondensed' | 'PlaywriteUSModern';
}

export const ThemedText: React.FC<ThemedTextProps> = ({ 
  fontFamily = 'OpenSans-SemiCondensed', 
  style, 
  ...props 
}) => {
  return (
    <Text 
      style={[
        { fontFamily },
        style
      ]} 
      {...props} 
    />
  );
};
