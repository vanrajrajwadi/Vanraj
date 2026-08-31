import React from 'react';
import { View, StyleSheet, ViewStyle, TextStyle } from 'react-native';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: 'none' | 'small' | 'medium' | 'large';
  elevation?: number;
  bordered?: boolean;
  borderRadius?: number;
  backgroundColor?: string;
  testID?: string;
}

export const Card = ({
  children,
  style,
  padding = 'medium',
  elevation = 2,
  bordered = false,
  borderRadius = 16,
  backgroundColor = '#fff',
  testID,
}: CardProps) => {
  const paddingStyles = {
    none: 0,
    small: 12,
    medium: 16,
    large: 24,
  };

  return (
    <View
      style={[
        styles.card,
        {
          padding: paddingStyles[padding],
          borderRadius,
          backgroundColor,
          elevation,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: elevation * 2 },
          shadowOpacity: 0.1,
          shadowRadius: elevation * 2,
          borderWidth: bordered ? 1 : 0,
          borderColor: bordered ? '#E5E5EA' : 'transparent',
        },
        style,
      ]}
      testID={testID}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {},
});