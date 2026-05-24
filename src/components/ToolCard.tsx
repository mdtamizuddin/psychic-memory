import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '../theme/colors';

interface ToolCardProps {
  children: React.ReactNode;
  accentColor: string;
  style?: ViewStyle;
}

export const ToolCard = ({ children, accentColor, style }: ToolCardProps) => {
  return (
    <View style={[styles.card, { borderLeftColor: accentColor }, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    padding: 16,
    marginVertical: 8,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
