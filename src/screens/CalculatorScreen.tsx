import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import * as Haptics from 'expo-haptics';
import { colors } from '../theme/colors';

const CalcButton = ({ label, onPress, type = 'number' }: { label: string, onPress: () => void, type?: 'number' | 'operator' | 'action' }) => {
  const getStyle = () => {
    if (type === 'operator') return styles.operatorButton;
    if (type === 'action') return styles.actionButton;
    return styles.numberButton;
  };

  const getTextStyle = () => {
    if (type === 'operator') return { color: colors.calculator };
    if (type === 'action') return { color: colors.password }; // Rose for delete/clear
    return { color: colors.text };
  };

  return (
    <TouchableOpacity
      style={[styles.button, getStyle()]}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
      }}
    >
      <Text style={[styles.buttonText, getTextStyle()]}>{label}</Text>
    </TouchableOpacity>
  );
};

export const CalculatorScreen = () => {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');

  const handlePress = (value: string) => {
    setExpression(prev => prev + value);
  };

  const handleClear = () => {
    setExpression('');
    setResult('');
  };

  const handleBackspace = () => {
    setExpression(prev => prev.slice(0, -1));
  };

  const calculateResult = () => {
    try {
      // Basic implementation using eval for simplicity in this tool context
      // Replace '×' and '÷' with '*' and '/'
      const sanitized = expression.replace(/×/g, '*').replace(/÷/g, '/');
      const evalResult = eval(sanitized);
      setResult(evalResult.toString());
    } catch (e) {
      setResult('Error');
    }
  };

  const buttons = [
    ['C', '⌫', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '=']
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.expressionText}>{expression || ' '}</Text>
        <Text style={styles.resultText}>{result || '0'}</Text>
      </View>
      <View style={styles.keypad}>
        {buttons.map((row, i) => (
          <View key={i} style={styles.row}>
            {row.map((btn) => (
              <CalcButton
                key={btn}
                label={btn}
                type={btn === '=' || btn === '+' || btn === '-' || btn === '×' || btn === '÷' ? 'operator' : (btn === 'C' || btn === '⌫' ? 'action' : 'number')}
                onPress={() => {
                  if (btn === '=') calculateResult();
                  else if (btn === 'C') handleClear();
                  else if (btn === '⌫') handleBackspace();
                  else handlePress(btn);
                }}
              />
            ))}
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  display: { flex: 1, justifyContent: 'flex-end', alignItems: 'flex-end', padding: 20 },
  expressionText: { color: colors.textSecondary, fontSize: 32, fontFamily: 'monospace' },
  resultText: { color: colors.calculator, fontSize: 64, fontFamily: 'monospace', fontWeight: 'bold' },
  keypad: { flex: 2, padding: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10, flex: 1 },
  button: {
    flex: 1,
    margin: 5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  buttonText: { fontSize: 24, fontFamily: 'monospace', fontWeight: 'bold' },
  operatorButton: { },
  actionButton: { },
  numberButton: { },
});
