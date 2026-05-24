import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Switch, ScrollView } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import { colors } from '../theme/colors';
import { generatePassword } from '../utils/passwordGenerator';
import { ToolCard } from '../components/ToolCard';

export const PasswordScreen = () => {
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    upper: true,
    lower: true,
    numbers: true,
    symbols: true,
  });
  const [password, setPassword] = useState('');

  const handleGenerate = () => {
    const newPass = generatePassword(length, options);
    setPassword(newPass);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const copyToClipboard = async () => {
    if (!password) return;
    await Clipboard.setStringAsync(password);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    alert('Copied to clipboard!');
  };

  const toggleOption = (key: keyof typeof options) => {
    setOptions(prev => ({ ...prev, [key]: !prev[key] }));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const adjustLength = (val: number) => {
    const newLen = Math.max(8, Math.min(64, length + val));
    setLength(newLen);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <ToolCard accentColor={colors.password} style={styles.passCard}>
          <Text style={styles.passText} numberOfLines={2}>{password || 'Click Generate'}</Text>
        </ToolCard>

        <TouchableOpacity style={styles.generateBtn} onPress={handleGenerate}>
          <Text style={styles.generateText}>Generate Password</Text>
        </TouchableOpacity>

        {password ? (
          <TouchableOpacity style={styles.copyBtn} onPress={copyToClipboard}>
            <Text style={styles.copyText}>Copy to Clipboard</Text>
          </TouchableOpacity>
        ) : null}

        <View style={styles.configSection}>
          <Text style={styles.sectionTitle}>Configuration</Text>

          <View style={styles.lengthRow}>
            <Text style={styles.label}>Length: {length}</Text>
            <View style={styles.lengthControls}>
              <TouchableOpacity style={styles.stepBtn} onPress={() => adjustLength(-1)}><Text style={styles.stepText}>-</Text></TouchableOpacity>
              <TouchableOpacity style={styles.stepBtn} onPress={() => adjustLength(1)}><Text style={styles.stepText}>+</Text></TouchableOpacity>
            </View>
          </View>

          {(['upper', 'lower', 'numbers', 'symbols'] as const).map(opt => (
            <View key={opt} style={styles.optionRow}>
              <Text style={styles.label}>{opt.charAt(0).toUpperCase() + opt.slice(1)}</Text>
              <Switch
                value={options[opt]}
                onValueChange={() => toggleOption(opt)}
                trackColor={{ false: colors.surface, true: colors.password }}
                thumbColor={colors.text}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20 },
  passCard: { minHeight: 120, justifyContent: 'center', alignItems: 'center' },
  passText: { color: colors.password, fontSize: 24, fontFamily: 'monospace', textAlign: 'center', fontWeight: 'bold' },
  generateBtn: { backgroundColor: colors.password, padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  generateText: { color: colors.background, fontWeight: 'bold', fontFamily: 'monospace', fontSize: 18 },
  copyBtn: { marginTop: 15, alignItems: 'center' },
  copyText: { color: colors.password, fontFamily: 'monospace', textDecorationLine: 'underline' },
  configSection: { marginTop: 40 },
  sectionTitle: { color: colors.textSecondary, fontFamily: 'monospace', fontSize: 18, marginBottom: 20 },
  lengthRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  label: { color: colors.text, fontFamily: 'monospace', fontSize: 16 },
  lengthControls: { flexDirection: 'row', gap: 15 },
  stepBtn: { width: 40, height: 40, backgroundColor: colors.surface, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  stepText: { color: colors.password, fontSize: 24, fontWeight: 'bold' },
  optionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
});
