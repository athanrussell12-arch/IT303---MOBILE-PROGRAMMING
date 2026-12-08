import React, { createContext, useState } from 'react';

// Export the context so screens can call useContext(AppContext) directly
export const AppContext = createContext();

export function AppProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const [username, setUsername] = useState('Guest');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // Simulates an async save so we can show a "Saving..." state
  const updateUsername = async (newName) => {
    try {
      setSaving(true);
      setError(null);
      await new Promise((resolve) => setTimeout(resolve, 1000)); // 1s delay
      setUsername(newName);
    } catch (e) {
      setError('Failed to save profile.');
    } finally {
      setSaving(false);
    }
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <AppContext.Provider
      value={{ theme, username, saving, error, updateUsername, toggleTheme }}
    >
      {children}
    </AppContext.Provider>
  );
}