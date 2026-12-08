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

  // Runs ONCE on mount (empty dependency array)
  useEffect(() => {
    let isMounted = true;

    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError(null);

        // GET request
        const response = await fetch(API_URL);

        // fetch() only rejects on network failure — check status manually
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        // Parse JSON body
        const data = await response.json();

        if (isMounted) setPosts(data);
      } catch (err) {
        if (isMounted) setError(err.message || 'Something went wrong');
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchPosts();

    return () => {
      isMounted = false;
    };
  }, []);

  // Loading UI
  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  // Error UI
  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Error: {error}</Text>
      </View>
    );
  }

  // Data UI
  return (
    <View style={styles.flex}>
      <Text style={styles.heading}>Posts from JSONPlaceholder</Text>
      <FlatList
        data={posts}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardBody}>{item.body}</Text>
          </View>
        )}
      />
    </View>
  );
}