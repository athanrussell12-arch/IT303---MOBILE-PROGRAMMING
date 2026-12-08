import React, { createContext, useState } from 'react';

// Export the context so screens can call useContext(AppContext) directly
export const AppContext = createContext();

export function AppProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const [username, setUsername] = useState('Guest');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

}