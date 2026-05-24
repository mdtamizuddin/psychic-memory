import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, FlatList, TextInput, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { colors } from '../theme/colors';
import { ToolCard } from '../components/ToolCard';

interface Note {
  id: string;
  title: string;
  body: string;
  timestamp: number;
}

export const NotesScreen = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      const savedNotes = await AsyncStorage.getItem('daily_tools_notes');
      if (savedNotes) {
        setNotes(JSON.parse(savedNotes));
      }
    } catch (e) {
      console.error('Failed to load notes', e);
    }
  };

  const saveNotes = async (updatedNotes: Note[]) => {
    try {
      await AsyncStorage.setItem('daily_tools_notes', JSON.stringify(updatedNotes));
      setNotes(updatedNotes);
    } catch (e) {
      console.error('Failed to save notes', e);
    }
  };

  const handleAddNote = () => {
    if (!title.trim() && !body.trim()) return;

    const newNote: Note = {
      id: Date.now().toString(),
      title: title.trim() || 'Untitled',
      body: body.trim(),
      timestamp: Date.now(),
    };

    const updatedNotes = [newNote, ...notes];
    saveNotes(updatedNotes);
    setTitle('');
    setBody('');
    setIsAdding(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleDeleteNote = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const updatedNotes = notes.filter(n => n.id !== id);
            saveNotes(updatedNotes);
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {isAdding ? (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.form}>
          <TextInput
            style={styles.titleInput}
            placeholder="Note Title"
            placeholderTextColor={colors.textSecondary}
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            style={styles.bodyInput}
            placeholder="Start typing..."
            placeholderTextColor={colors.textSecondary}
            multiline
            value={body}
            onChangeText={setBody}
          />
          <View style={styles.formButtons}>
            <TouchableOpacity style={[styles.btn, { backgroundColor: colors.surface }]} onPress={() => setIsAdding(false)}>
              <Text style={styles.btnText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, { backgroundColor: colors.notes }]} onPress={handleAddNote}>
              <Text style={[styles.btnText, { color: colors.background }]}>Save Note</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      ) : (
        <View style={{ flex: 1 }}>
          <FlatList
            data={notes}
            keyExtractor={item => item.id}
            contentContainerStyle={{ padding: 20 }}
            renderItem={({ item }) => (
              <TouchableOpacity onLongPress={() => handleDeleteNote(item.id)}>
                <ToolCard accentColor={colors.notes}>
                  <Text style={styles.noteTitle}>{item.title}</Text>
                  <Text style={styles.noteBody} numberOfLines={3}>{item.body}</Text>
                  <Text style={styles.noteDate}>{new Date(item.timestamp).toLocaleDateString()}</Text>
                </ToolCard>
              </TouchableOpacity>
            )}
            ListEmptyComponent={
              <Text style={styles.emptyText}>No notes yet. Tap + to add one.</Text>
            }
          />
          <TouchableOpacity
            style={styles.fab}
            onPress={() => { setIsAdding(true); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); }}
          >
            <Text style={styles.fabText}>+</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  form: { flex: 1, padding: 20 },
  titleInput: { color: colors.text, fontSize: 24, fontFamily: 'monospace', fontWeight: 'bold', marginBottom: 20 },
  bodyInput: { color: colors.text, fontSize: 18, fontFamily: 'monospace', flex: 1, textAlignVertical: 'top' },
  formButtons: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10 },
  btn: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8 },
  btnText: { color: colors.text, fontFamily: 'monospace', fontWeight: 'bold' },
  noteTitle: { color: colors.notes, fontSize: 18, fontFamily: 'monospace', fontWeight: 'bold', marginBottom: 5 },
  noteBody: { color: colors.text, fontFamily: 'monospace', fontSize: 14, marginBottom: 10 },
  noteDate: { color: colors.textSecondary, fontFamily: 'monospace', fontSize: 12 },
  emptyText: { color: colors.textSecondary, fontFamily: 'monospace', textAlign: 'center', marginTop: 100 },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.notes,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  fabText: { color: colors.background, fontSize: 36, fontWeight: 'bold' },
});
