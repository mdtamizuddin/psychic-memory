import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import * as Haptics from 'expo-haptics';
import { colors } from '../theme/colors';
import { units, convert, UnitCategory } from '../utils/unitConversions';
import { ToolCard } from '../components/ToolCard';

export const UnitConverterScreen = () => {
  const [category, setCategory] = useState<UnitCategory>('Length');
  const [unit1, setUnit1] = useState(units['Length'][0]);
  const [unit2, setUnit2] = useState(units['Length'][1]);
  const [val1, setVal1] = useState('');
  const [val2, setVal2] = useState('');

  const handleCategoryChange = (cat: UnitCategory) => {
    setCategory(cat);
    setUnit1(units[cat][0]);
    setUnit2(units[cat][1]);
    setVal1('');
    setVal2('');
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const updateVal1 = (text: string) => {
    setVal1(text);
    if (text === '') {
      setVal2('');
      return;
    }
    const result = convert(text, unit1, unit2, category);
    setVal2(result);
  };

  const updateVal2 = (text: string) => {
    setVal2(text);
    if (text === '') {
      setVal1('');
      return;
    }
    const result = convert(text, unit2, unit1, category);
    setVal1(result);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryBar}>
        {(Object.keys(units) as UnitCategory[]).map(cat => (
          <TouchableOpacity
            key={cat}
            onPress={() => handleCategoryChange(cat)}
            style={[styles.catBtn, category === cat && styles.activeCat]}
          >
            <Text style={[styles.catText, category === cat && { color: colors.unitConverter }]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.content}>
        <ToolCard accentColor={colors.unitConverter} style={styles.convCard}>
          <Text style={styles.unitLabel}>{unit1}</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={val1}
            onChangeText={updateVal1}
            placeholder="0.00"
            placeholderTextColor={colors.textSecondary}
          />
        </ToolCard>

        <View style={styles.swapContainer}>
          <TouchableOpacity
            onPress={() => {
              const tempUnit = unit1;
              setUnit1(unit2);
              setUnit2(tempUnit);
              const tempVal = val1;
              setVal1(val2);
              setVal2(tempVal);
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            }}
          >
            <Text style={styles.swapIcon}>⇅</Text>
          </TouchableOpacity>
        </View>

        <ToolCard accentColor={colors.unitConverter} style={styles.convCard}>
          <Text style={styles.unitLabel}>{unit2}</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={val2}
            onChangeText={updateVal2}
            placeholder="0.00"
            placeholderTextColor={colors.textSecondary}
          />
        </ToolCard>

        <View style={styles.unitSelector}>
          <Text style={styles.selectorTitle}>Select Units</Text>
          <View style={styles.unitGrid}>
            <ScrollView>
              <Text style={styles.gridLabel}>From:</Text>
              <View style={styles.chips}>
                {units[category].map(u => (
                  <TouchableOpacity key={u} onPress={() => { setUnit1(u); updateVal2(val2); }} style={[styles.chip, unit1 === u && styles.activeChip]}>
                    <Text style={[styles.chipText, unit1 === u && { color: colors.background }]}>{u}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={styles.gridLabel}>To:</Text>
              <View style={styles.chips}>
                {units[category].map(u => (
                  <TouchableOpacity key={u} onPress={() => { setUnit2(u); updateVal1(val1); }} style={[styles.chip, unit2 === u && styles.activeChip]}>
                    <Text style={[styles.chipText, unit2 === u && { color: colors.background }]}>{u}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  categoryBar: { maxHeight: 60, borderBottomWidth: 1, borderBottomColor: colors.surface },
  catBtn: { paddingHorizontal: 20, justifyContent: 'center', height: 60 },
  activeCat: { borderBottomWidth: 2, borderBottomColor: colors.unitConverter },
  catText: { color: colors.textSecondary, fontFamily: 'monospace', fontWeight: 'bold' },
  content: { flex: 1, padding: 20 },
  convCard: { marginBottom: 10 },
  unitLabel: { color: colors.textSecondary, fontFamily: 'monospace', fontSize: 12, marginBottom: 5 },
  input: { color: colors.text, fontSize: 32, fontFamily: 'monospace', fontWeight: 'bold' },
  swapContainer: { alignItems: 'center', marginVertical: 10 },
  swapIcon: { color: colors.unitConverter, fontSize: 32 },
  unitSelector: { marginTop: 20, flex: 1 },
  selectorTitle: { color: colors.textSecondary, fontFamily: 'monospace', fontSize: 16, marginBottom: 10 },
  unitGrid: { flex: 1 },
  gridLabel: { color: colors.textSecondary, fontFamily: 'monospace', fontSize: 12, marginVertical: 10 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: { paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, backgroundColor: colors.surface },
  activeChip: { backgroundColor: colors.unitConverter },
  chipText: { color: colors.text, fontFamily: 'monospace', fontSize: 12 },
});
