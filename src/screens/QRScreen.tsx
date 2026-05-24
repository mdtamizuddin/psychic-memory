import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView, Share } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import * as Haptics from 'expo-haptics';
import { colors } from '../theme/colors';

export const QRScreen = () => {
  const [inputText, setInputText] = useState('');

  const handleShare = async () => {
    if (!inputText) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      await Share.share({
        message: `QR Code Data: ${inputText}`,
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.qrContainer}>
          <QRCode
            value={inputText || 'DailyTools'}
            size={250}
            color={colors.qr}
            backgroundColor={colors.background}
          />
        </View>

        <TextInput
          style={styles.input}
          placeholder="Enter text, URL, or phone number"
          placeholderTextColor={colors.textSecondary}
          value={inputText}
          onChangeText={(v) => {
            setInputText(v);
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          }}
        />

        <TouchableOpacity
          style={[styles.shareBtn, { opacity: inputText ? 1 : 0.5 }]}
          onPress={handleShare}
          disabled={!inputText}
        >
          <Text style={styles.shareText}>Share QR Data</Text>
        </TouchableOpacity>

        <Text style={styles.hint}>Live QR Generation</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1, alignItems: 'center', padding: 20, paddingTop: 60 },
  qrContainer: {
    padding: 20,
    backgroundColor: colors.surface,
    borderRadius: 16,
    marginBottom: 40,
    borderWidth: 1,
    borderColor: colors.qr
  },
  input: {
    width: '100%',
    backgroundColor: colors.surface,
    color: colors.text,
    padding: 15,
    borderRadius: 8,
    fontFamily: 'monospace',
    fontSize: 16,
    marginBottom: 20
  },
  shareBtn: {
    backgroundColor: colors.qr,
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center'
  },
  shareText: { color: colors.background, fontWeight: 'bold', fontFamily: 'monospace', fontSize: 16 },
  hint: { color: colors.textSecondary, fontFamily: 'monospace', marginTop: 20 },
});
