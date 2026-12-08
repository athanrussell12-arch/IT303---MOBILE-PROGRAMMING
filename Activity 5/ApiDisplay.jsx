import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { styles } from './styles';

// Free public REST API — no API key required
const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=10';

export default function ApiDisplay() {
  // State 1: the fetched data
  const [posts, setPosts] = useState([]);
  // State 2: the loading flag
  const [loading, setLoading] = useState(true);
  // Bonus: error state
  const [error, setError] = useState(null);

  
}