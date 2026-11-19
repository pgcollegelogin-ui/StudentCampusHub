import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import {
  Text,
  TextInput,
  Button,
  Card,
} from 'react-native-paper';
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  serverTimestamp,
} from '@react-native-firebase/firestore';

type Note = {
  id: string;
  text: string;
};

function NotesScreen() {
  const [note, setNote] = useState('');
  const [savedNotes, setSavedNotes] = useState<Note[]>([]);
  const [message, setMessage] = useState('');

  const loadNotes = async () => {
    try {
      const firestore = getFirestore();

      const snapshot = await getDocs(
        collection(firestore, 'notes'),
      );

      const notes: Note[] = [];

      snapshot.forEach(document => {
        const data = document.data();

        if (data.note) {
          notes.push({
            id: document.id,
            text: data.note,
          });
        }
      });

      setSavedNotes(notes);
    } catch (error: any) {
      console.log('Load Notes Error:', error);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const handleSaveNote = async () => {
    if (!note.trim()) {
      setMessage('Please enter a note.');
      return;
    }

    try {
      const firestore = getFirestore();

      await addDoc(collection(firestore, 'notes'), {
        note: note.trim(),
        createdAt: serverTimestamp(),
      });

      setNote('');
      setMessage('Note saved successfully!');

      await loadNotes();
    } catch (error: any) {
      console.log('Firestore Error:', error);
      setMessage('Failed to save note.');
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    try {
      const firestore = getFirestore();

      await deleteDoc(
        doc(firestore, 'notes', noteId),
      );

      setMessage('Note deleted successfully!');

      await loadNotes();
    } catch (error: any) {
      console.log('Delete Note Error:', error);
      setMessage('Failed to delete note.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>📝</Text>

      <Text variant="headlineMedium" style={styles.title}>
        My Notes
      </Text>

      <Text style={styles.subtitle}>
        Save your personal study notes
      </Text>

      <TextInput
        label="Enter your note"
        mode="outlined"
        value={note}
        onChangeText={setNote}
        multiline
        style={styles.input}
      />

      <Button
        mode="contained"
        onPress={handleSaveNote}
        style={styles.button}
      >
        Save Note
      </Button>

      {message ? (
        <Text style={styles.message}>
          {message}
        </Text>
      ) : null}

      <FlatList
        data={savedNotes}
        keyExtractor={item => item.id}
        style={styles.list}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Content>
              <Text style={styles.noteText}>
                {item.text}
              </Text>

              <Button
                mode="outlined"
                onPress={() => handleDeleteNote(item.id)}
                style={styles.deleteButton}
                textColor="#D32F2F"
              >
                Delete Note
              </Button>
            </Card.Content>
          </Card>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F0FF',
    padding: 24,
  },

  icon: {
    fontSize: 50,
    textAlign: 'center',
    marginTop: 20,
  },

  title: {
    color: '#5B3F8C',
    textAlign: 'center',
    fontWeight: 'bold',
    marginTop: 5,
  },

  subtitle: {
    color: '#777',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 20,
  },

  input: {
    backgroundColor: '#FFFFFF',
    marginBottom: 12,
  },

  button: {
    borderRadius: 8,
  },

  message: {
    textAlign: 'center',
    color: '#5B3F8C',
    marginTop: 12,
  },

  list: {
    marginTop: 15,
  },

  card: {
    marginBottom: 10,
    backgroundColor: '#FFFFFF',
  },

  noteText: {
    marginBottom: 10,
  },

  deleteButton: {
    borderColor: '#D32F2F',
  },
});

export default NotesScreen;