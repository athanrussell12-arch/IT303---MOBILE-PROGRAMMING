import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { loadNotes, saveNotes } from './StorageService';
import NoteItem from './NoteItem';
import { styles } from './styles';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // READ: load saved notes once when the app mounts
  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const stored = await loadNotes();
        if (mounted) setNotes(stored);
      } catch (e) {
        if (mounted) setError(e.message);
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  // Keep state and storage in sync after every change
  const persist = async (next) => {
    setNotes(next);
    try {
      await saveNotes(next);
      setError(null);
    } catch (e) {
      setError(e.message);
    }
  };

  // CREATE
  const handleAdd = async () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const newNote = { id: Date.now().toString(), text: trimmed };
    setText('');
    await persist([newNote, ...notes]);
  };

  // UPDATE
  const handleUpdate = async (id, newText) => {
    const next = notes.map((n) =>
      n.id === id ? { ...n, text: newText } : n
    );
    await persist(next);
  };

  // DELETE
  const handleDelete = async (id) => {
    const next = notes.filter((n) => n.id !== id);
    await persist(next);
  };

  // Loading UI
  if (loading) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.loadingText}>Loading saved notes...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.heading}>My Notes</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="Write a note..."
          placeholderTextColor="#94a3b8"
          onSubmitEditing={handleAdd}
          returnKeyType="done"
        />
        <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
          <Text style={styles.btnText}>Add</Text>
        </TouchableOpacity>
      </View>

      {error && <Text style={styles.error}>{error}</Text>}

      {notes.length === 0 ? (
        <Text style={styles.empty}>No notes yet. Add one above!</Text>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <NoteItem
              note={item}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          )}
          contentContainerStyle={styles.listContent}
        />
      )}
    </SafeAreaView>
  );
}