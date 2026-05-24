import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, TextInput } from 'react-native';
import * as Haptics from 'expo-haptics';
import { colors } from '../theme/colors';

export const TimerScreen = () => {
  const [mode, setMode] = useState<'Stopwatch' | 'Timer'>('Stopwatch');

  // Stopwatch state
  const [swTime, setSwTime] = useState(0);
  const [swRunning, setSwRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const swIntervalRef = useRef<any>(null);

  // Timer state
  const [timerInput, setTimerInput] = useState({ h: '0', m: '0', s: '0' });
  const [timerTime, setTimerTime] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const timerIntervalRef = useRef<any>(null);

  // Stopwatch Logic
  useEffect(() => {
    if (swRunning) {
      swIntervalRef.current = setInterval(() => {
        setSwTime(prev => prev + 10);
      }, 10);
    } else {
      clearInterval(swIntervalRef.current);
    }
    return () => clearInterval(swIntervalRef.current);
  }, [swRunning]);

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
  };

  const handleSwLap = () => {
    if (swRunning) {
      setLaps([swTime, ...laps]);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } else {
      setSwTime(0);
      setLaps([]);
    }
  };

  // Timer Logic
  useEffect(() => {
    if (timerRunning && timerTime > 0) {
      timerIntervalRef.current = setInterval(() => {
        setTimerTime(prev => {
          if (prev <= 10) {
            clearInterval(timerIntervalRef.current);
            setTimerRunning(false);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            return 0;
          }
          return prev - 1000;
        });
      }, 1000);
    } else {
      clearInterval(timerIntervalRef.current);
    }
    return () => clearInterval(timerIntervalRef.current);
  }, [timerRunning, timerTime]);

  const startTimer = () => {
    if (!timerRunning) {
      if (timerTime === 0) {
        const totalMs = (parseInt(timerInput.h || '0') * 3600 + parseInt(timerInput.m || '0') * 60 + parseInt(timerInput.s || '0')) * 1000;
        if (totalMs > 0) {
          setTimerTime(totalMs);
          setTimerRunning(true);
        }
      } else {
        setTimerRunning(true);
      }
    } else {
      setTimerRunning(false);
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const resetTimer = () => {
    setTimerTime(0);
    setTimerRunning(false);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const formatTimer = (ms: number) => {
    const h = Math.floor(ms / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.tabHeader}>
        <TouchableOpacity onPress={() => setMode('Stopwatch')} style={[styles.tab, mode === 'Stopwatch' && styles.activeTab]}>
          <Text style={[styles.tabText, mode === 'Stopwatch' && { color: colors.timer }]}>Stopwatch</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setMode('Timer')} style={[styles.tab, mode === 'Timer' && styles.activeTab]}>
          <Text style={[styles.tabText, mode === 'Timer' && { color: colors.timer }]}>Timer</Text>
        </TouchableOpacity>
      </View>

      {mode === 'Stopwatch' ? (
        <View style={styles.content}>
          <Text style={styles.timeDisplay}>{formatTime(swTime)}</Text>
          <View style={styles.controls}>
            <TouchableOpacity style={styles.controlBtn} onPress={handleSwLap}>
              <Text style={styles.controlText}>{swRunning ? 'Lap' : 'Reset'}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.controlBtn, { borderColor: swRunning ? colors.password : colors.timer }]}
              onPress={() => { setSwRunning(!swRunning); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); }}
            >
              <Text style={[styles.controlText, { color: swRunning ? colors.password : colors.timer }]}>{swRunning ? 'Stop' : 'Start'}</Text>
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.lapsList}>
            {laps.map((lap, i) => (
              <View key={i} style={styles.lapItem}>
                <Text style={styles.lapText}>Lap {laps.length - i}</Text>
                <Text style={styles.lapTime}>{formatTime(lap)}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      ) : (
        <View style={styles.content}>
          {timerTime === 0 && !timerRunning ? (
            <View style={styles.inputContainer}>
              <TextInput style={styles.timerInput} keyboardType="numeric" placeholder="HH" placeholderTextColor={colors.textSecondary} onChangeText={v => setTimerInput({...timerInput, h: v})} />
              <Text style={styles.inputDivider}>:</Text>
              <TextInput style={styles.timerInput} keyboardType="numeric" placeholder="MM" placeholderTextColor={colors.textSecondary} onChangeText={v => setTimerInput({...timerInput, m: v})} />
              <Text style={styles.inputDivider}>:</Text>
              <TextInput style={styles.timerInput} keyboardType="numeric" placeholder="SS" placeholderTextColor={colors.textSecondary} onChangeText={v => setTimerInput({...timerInput, s: v})} />
            </View>
          ) : (
            <Text style={styles.timeDisplay}>{formatTimer(timerTime)}</Text>
          )}
          <View style={styles.controls}>
            <TouchableOpacity style={styles.controlBtn} onPress={resetTimer}>
              <Text style={styles.controlText}>Reset</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.controlBtn, { borderColor: timerRunning ? colors.password : colors.timer }]}
              onPress={startTimer}
            >
              <Text style={[styles.controlText, { color: timerRunning ? colors.password : colors.timer }]}>{timerRunning ? 'Stop' : 'Start'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  tabHeader: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: colors.surface },
  tab: { flex: 1, padding: 15, alignItems: 'center' },
  activeTab: { borderBottomWidth: 2, borderBottomColor: colors.timer },
  tabText: { color: colors.textSecondary, fontFamily: 'monospace', fontWeight: 'bold' },
  content: { flex: 1, alignItems: 'center', paddingVertical: 50 },
  timeDisplay: { color: colors.text, fontSize: 64, fontFamily: 'monospace', marginVertical: 40 },
  controls: { flexDirection: 'row', width: '100%', justifyContent: 'space-evenly', marginVertical: 20 },
  controlBtn: { width: 80, height: 80, borderRadius: 40, borderWidth: 2, borderColor: colors.textSecondary, justifyContent: 'center', alignItems: 'center' },
  controlText: { color: colors.text, fontFamily: 'monospace', fontWeight: 'bold' },
  lapsList: { width: '100%', paddingHorizontal: 20 },
  lapItem: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: colors.surface },
  lapText: { color: colors.textSecondary, fontFamily: 'monospace' },
  lapTime: { color: colors.text, fontFamily: 'monospace' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 40 },
  timerInput: { color: colors.text, fontSize: 48, fontFamily: 'monospace', borderBottomWidth: 2, borderBottomColor: colors.surface, padding: 5, width: 80, textAlign: 'center' },
  inputDivider: { color: colors.text, fontSize: 48, marginHorizontal: 10 },
});
