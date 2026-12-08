import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { styles } from './styles';

export default function NoteItem({ note, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(note.text);

  const handleSave = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onUpdate(note.id, trimmed);
    setEditing(false);
  };

  const handleCancel = () => {
    setDraft(note.text);
    setEditing(false);
  };

  return (
    <View style={styles.noteCard}>
      {editing ? (
        <>
          <TextInput
            style={styles.editInput}
            value={draft}
            onChangeText={setDraft}
            autoFocus
          />
          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.smallBtn, styles.saveBtn]}
              onPress={handleSave}
            >
              <Text style={styles.btnText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.smallBtn, styles.cancelBtn]}
              onPress={handleCancel}
            >
              <Text style={styles.btnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <View style={styles.row}>
          <Text style={styles.noteText}>{note.text}</Text>
          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.smallBtn, styles.editBtn]}
              onPress={() => setEditing(true)}
            >
              <Text style={styles.btnText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.smallBtn, styles.deleteBtn]}
              onPress={() => onDelete(note.id)}
            >
              <Text style={styles.btnText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}