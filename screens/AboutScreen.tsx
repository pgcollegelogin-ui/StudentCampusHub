import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🎓</Text>

      <Text style={styles.title}>
        Student Campus Hub
      </Text>

      <Text style={styles.subtitle}>
        A student-friendly application designed to keep
        important campus information in one place.
      </Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Features
        </Text>

        <Text style={styles.feature}>
          🔐 Secure Login & Registration
        </Text>

        <Text style={styles.feature}>
          👤 Student Profile Management
        </Text>

        <Text style={styles.feature}>
          📅 Campus Events
        </Text>

        <Text style={styles.feature}>
          📰 Campus News
        </Text>

        <Text style={styles.feature}>
          📝 Personal Notes
        </Text>

        <Text style={styles.feature}>
          🔥 Firebase & REST API Integration
        </Text>
      </View>

      <Text style={styles.version}>
        Student Campus Hub • Version 1.0
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F0FF',
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: {
    fontSize: 60,
    marginBottom: 12,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#5B3F8C',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 16,
    color: '#777',
    marginTop: 12,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 20,
  },

  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 18,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#5B3F8C',
    marginBottom: 12,
  },

  feature: {
    fontSize: 15,
    color: '#555',
    marginBottom: 10,
  },

  version: {
    fontSize: 13,
    color: '#999',
    marginTop: 20,
  },
});

export default AboutScreen;