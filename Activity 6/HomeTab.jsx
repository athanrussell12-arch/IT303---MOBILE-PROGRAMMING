import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AppContext } from './AppContext';

export default function HomeTab() {
  const { theme, username, saving, error } = useContext(AppContext);
  const isDark = theme === 'dark';


}
