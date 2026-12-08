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

