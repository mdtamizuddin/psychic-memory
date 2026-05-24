import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

interface HeaderBarProps {
  title: string;
  accentColor: string;
}

export const HeaderBar = ({ title, accentColor }: HeaderBarProps) => {
  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: accentColor }]}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.surface,
  },
  title: {
    fontSize: 28,
    fontFamily: 'monospace',
    fontWeight: 'bold',
  },
});
