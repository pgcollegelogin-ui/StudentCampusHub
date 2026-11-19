import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button } from 'react-native-paper';

function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🏠</Text>

      <Text style={styles.title}>
        Welcome to Student Campus Hub
      </Text>

      <Text style={styles.subtitle}>
        Your campus information is all in one place.
      </Text>

      <Button
        mode="contained"
        onPress={() => navigation.navigate('Profile')}
        style={styles.button}
      >
        Profile
      </Button>

      <Button
        mode="contained"
        onPress={() => navigation.navigate('Events')}
        style={styles.button}
      >
        Events
      </Button>

      <Button
        mode="contained"
        onPress={() => navigation.navigate('News')}
        style={styles.button}
      >
        News
      </Button>

      <Button
        mode="contained"
        onPress={() => navigation.navigate('Notes')}
        style={styles.button}
      >
        My Notes
      </Button>

      <Button
        mode="contained"
        onPress={() => navigation.navigate('About')}
        style={styles.button}
      >
        About
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F0FF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  icon: {
    fontSize: 60,
    marginBottom: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#5B3F8C',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 16,
    color: '#777',
    marginTop: 12,
    marginBottom: 25,
    textAlign: 'center',
  },

  button: {
    width: '80%',
    marginBottom: 10,
    borderRadius: 8,
  },
});

export default HomeScreen;