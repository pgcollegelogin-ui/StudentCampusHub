import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import {
  Text,
  TextInput,
  Button,
} from 'react-native-paper';
import {
  getAuth,
  createUserWithEmailAndPassword,
} from '@react-native-firebase/auth';

function RegisterScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleRegister = async () => {
    setErrorMessage('');

    if (!email || !password || !confirmPassword) {
      setErrorMessage('Please fill in all fields.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    try {
      const auth = getAuth();

      await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      navigation.navigate('Home');
    } catch (error: any) {
      console.log('Registration Error:', error);

      if (error.code === 'auth/email-already-in-use') {
        setErrorMessage('This email is already registered.');
      } else if (error.code === 'auth/invalid-email') {
        setErrorMessage('Please enter a valid email address.');
      } else if (error.code === 'auth/weak-password') {
        setErrorMessage('Password must be at least 6 characters.');
      } else {
        setErrorMessage(error.code + ': ' + error.message);
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>📝</Text>

      <Text variant="headlineMedium" style={styles.title}>
        Create Account
      </Text>

      <Text style={styles.subtitle}>
        Register for Student Campus Hub
      </Text>

      <TextInput
        label="Email"
        mode="outlined"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
      />

      <TextInput
        label="Password"
        mode="outlined"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <TextInput
        label="Confirm Password"
        mode="outlined"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        style={styles.input}
      />

      {errorMessage ? (
        <Text style={styles.error}>
          {errorMessage}
        </Text>
      ) : null}

      <Button
        mode="contained"
        onPress={handleRegister}
        style={styles.button}
      >
        Create Account
      </Button>

      <Button
        mode="text"
        onPress={() => navigation.navigate('Login')}
      >
        Already have an account? Login
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F0FF',
    justifyContent: 'center',
    padding: 24,
  },

  icon: {
    fontSize: 60,
    textAlign: 'center',
    marginBottom: 10,
  },

  title: {
    color: '#5B3F8C',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#777',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 30,
  },

  input: {
    marginBottom: 15,
    backgroundColor: '#FFFFFF',
  },

  error: {
    color: '#D32F2F',
    textAlign: 'center',
    marginBottom: 10,
  },

  button: {
    marginTop: 5,
    marginBottom: 10,
    borderRadius: 8,
  },
});

export default RegisterScreen;