import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import {
  Text,
  TextInput,
  Button,
} from 'react-native-paper';
import {
  getFirestore,
  doc,
  setDoc,
} from '@react-native-firebase/firestore';

function EditProfileScreen({ navigation }: any) {
  const [name, setName] = useState('Student');
  const [course, setCourse] = useState(
    'B.E. Information Technology',
  );
  const [college, setCollege] = useState(
    'Goa College of Engineering',
  );
  const [message, setMessage] = useState('');

  const handleSave = async () => {
    if (
      !name.trim() ||
      !course.trim() ||
      !college.trim()
    ) {
      setMessage('Please fill in all fields.');
      return;
    }

    try {
      const firestore = getFirestore();

      await setDoc(
        doc(firestore, 'profiles', 'studentProfile'),
        {
          name: name.trim(),
          course: course.trim(),
          college: college.trim(),
        },
      );

      setMessage('Profile saved successfully!');

      setTimeout(() => {
        navigation.goBack();
      }, 1000);
    } catch (error: any) {
      console.log('Profile Save Error:', error);
      setMessage('Failed to save profile.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>✏️</Text>

      <Text variant="headlineMedium" style={styles.title}>
        Edit Profile
      </Text>

      <TextInput
        label="Student Name"
        mode="outlined"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        label="Course"
        mode="outlined"
        value={course}
        onChangeText={setCourse}
        style={styles.input}
      />

      <TextInput
        label="College"
        mode="outlined"
        value={college}
        onChangeText={setCollege}
        style={styles.input}
      />

      {message ? (
        <Text style={styles.message}>
          {message}
        </Text>
      ) : null}

      <Button
        mode="contained"
        onPress={handleSave}
        style={styles.button}
      >
        Save Profile
      </Button>

      <Button
        mode="text"
        onPress={() => navigation.goBack()}
      >
        Cancel
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F0FF',
    padding: 24,
    justifyContent: 'center',
  },

  icon: {
    fontSize: 50,
    textAlign: 'center',
    marginBottom: 10,
  },

  title: {
    color: '#5B3F8C',
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 25,
  },

  input: {
    backgroundColor: '#FFFFFF',
    marginBottom: 15,
  },

  message: {
    color: '#5B3F8C',
    textAlign: 'center',
    marginBottom: 10,
  },

  button: {
    marginTop: 5,
    borderRadius: 8,
  },
});

export default EditProfileScreen;