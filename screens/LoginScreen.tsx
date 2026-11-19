import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import {
  Text,
  TextInput,
  Button,
} from 'react-native-paper';
import {
  getAuth,
  signInWithEmailAndPassword,
} from '@react-native-firebase/auth';

function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleLogin = async () => {
    setErrorMessage('');

    if (!email || !password) {
      setErrorMessage('Please enter email and password.');
      return;
    }

    try {
      const auth = getAuth();

      await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );

      navigation.navigate('Home');
    } catch (error: any) {
      console.log('Login Error:', error);

      if (error.code === 'auth/invalid-email') {
        setErrorMessage('Please enter a valid email address.');
      } else if (
        error.code === 'auth/invalid-credential' ||
        error.code === 'auth/wrong-password' ||
        error.code === 'auth/user-not-found'
      ) {
        setErrorMessage('Invalid email or password.');
      } else {
        setErrorMessage(error.code + ': ' + error.message);
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🎓</Text>

      <Text variant="headlineMedium" style={styles.title}>
        Welcome Back!
      </Text>

      <Text style={styles.subtitle}>
        Login to your Student Campus Hub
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

      {errorMessage ? (
        <Text style={styles.error}>
          {errorMessage}
        </Text>
      ) : null}

      <Button
        mode="contained"
        onPress={handleLogin}
        style={styles.button}
      >
        Login
      </Button>

      <Button
        mode="text"
        onPress={() => navigation.navigate('Register')}
      >
        Create New Account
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

export default LoginScreen;