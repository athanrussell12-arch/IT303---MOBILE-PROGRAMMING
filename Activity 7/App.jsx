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


}