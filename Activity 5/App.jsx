import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import ApiDisplay from './ApiDisplay';
import { styles } from './styles';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ApiDisplay />
    </SafeAreaView>
  );
}
