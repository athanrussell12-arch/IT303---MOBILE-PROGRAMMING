import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AppContext } from './AppContext';

export default function HomeTab() {
  const { theme, username, saving, error } = useContext(AppContext);
  const isDark = theme === 'dark';

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? '#0f172a' : '#f8fafc' },
      ]}
    >
      <Text style={[styles.title, { color: isDark ? '#f8fafc' : '#0f172a' }]}>
        Welcome, {username}!
      </Text>
      <Text style={[styles.subtitle, { color: isDark ? '#94a3b8' : '#475569' }]}>
        Current theme: {theme}
      </Text>

      {saving && <Text style={styles.saving}>Saving...</Text>}
      {error && <Text style={styles.error}>{error}</Text>}

      <Text style={[styles.hint, { color: isDark ? '#64748b' : '#94a3b8' }]}>
        Open the Settings tab to change your name or theme.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 16, marginBottom: 24 },
  saving: { color: '#2563eb', fontStyle: 'italic', marginBottom: 8 },
  error: { color: '#dc2626', marginBottom: 8 },
  hint: { fontSize: 13, textAlign: 'center', marginTop: 24 },
});