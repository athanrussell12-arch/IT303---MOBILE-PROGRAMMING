import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@persistent_notes';

// READ from storage and parse JSON back into an array
export async function loadNotes() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw == null) return []; // first launch — nothing saved yet

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error('loadNotes failed:', err);
    throw new Error('Could not load your notes.');
  }
}

// WRITE to storage — stringify the array before saving
export async function saveNotes(notes) {
  try {
    const json = JSON.stringify(notes);
    await AsyncStorage.setItem(STORAGE_KEY, json);
  } catch (err) {
    console.error('saveNotes failed:', err);
    throw new Error('Could not save your notes.');
  }
}