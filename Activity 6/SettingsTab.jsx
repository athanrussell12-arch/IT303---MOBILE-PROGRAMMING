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


}

