import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { AppContext } from './AppContext';

export default function SettingsTab() {
  const { theme, username, saving, error, updateUsername, toggleTheme } =
    useContext(AppContext);

  const [draft, setDraft] = useState(username);
  const isDark = theme === 'dark';

  const handleSave = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    updateUsername(trimmed);
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? '#0f172a' : '#f8fafc' },
      ]}
    >
      <Text style={[styles.label, { color: isDark ? '#f8fafc' : '#0f172a' }]}>
        Display Name
      </Text>

      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: isDark ? '#1e293b' : '#ffffff',
            color: isDark ? '#f8fafc' : '#0f172a',
            borderColor: isDark ? '#334155' : '#e2e8f0',
          },
        ]}
        value={draft}
        onChangeText={setDraft}
        placeholder="Enter your name"
        placeholderTextColor={isDark ? '#64748b' : '#94a3b8'}
        editable={!saving}
      />

      <TouchableOpacity
        style={[styles.button, saving && styles.buttonDisabled]}
        onPress={handleSave}
        disabled={saving}
      >
        {saving ? (
          <ActivityIndicator color="#ffffff" />
        ) : (
          <Text style={styles.buttonText}>Save Name</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.secondaryButton]}
        onPress={toggleTheme}
      >
        <Text style={styles.buttonText}>
          Switch to {isDark ? 'Light' : 'Dark'} Theme
        </Text>
      </TouchableOpacity>

      {saving && <Text style={styles.saving}>Saving...</Text>}
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonDisabled: { opacity: 0.6 },
  secondaryButton: { backgroundColor: '#0ea5e9' },
  buttonText: { color: '#ffffff', fontWeight: '600', fontSize: 15 },
  saving: { color: '#2563eb', fontStyle: 'italic', marginTop: 8 },
  error: { color: '#dc2626', marginTop: 8 },
});