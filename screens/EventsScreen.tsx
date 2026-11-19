import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

const events = [
  {
    id: '1',
    title: 'College Cultural Fest',
    date: '20 November 2026',
    time: '10:00 AM',
    venue: 'College Auditorium',
  },
  {
    id: '2',
    title: 'Coding Competition',
    date: '22 November 2026',
    time: '11:00 AM',
    venue: 'Computer Lab',
  },
  {
    id: '3',
    title: 'Inter-College Sports Event',
    date: '24 November 2026',
    time: '9:00 AM',
    venue: 'College Ground',
  },
  {
    id: '4',
    title: 'Technical Workshop',
    date: '26 November 2026',
    time: '2:00 PM',
    venue: 'Seminar Hall',
  },
];

function EventsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>📅</Text>

      <Text style={styles.title}>Campus Events</Text>

      <Text style={styles.subtitle}>
        Upcoming college events
      </Text>

      <FlatList
        data={events}
        keyExtractor={item => item.id}
        style={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.eventTitle}>
              {item.title}
            </Text>

            <Text style={styles.details}>
              📅 {item.date}
            </Text>

            <Text style={styles.details}>
              🕐 {item.time}
            </Text>

            <Text style={styles.details}>
              📍 {item.venue}
            </Text>
          </View>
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
    fontSize: 28,
    fontWeight: 'bold',
    color: '#5B3F8C',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 15,
    color: '#777',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 15,
  },

  list: {
    marginTop: 5,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 12,
    borderRadius: 10,
  },

  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#5B3F8C',
    marginBottom: 10,
  },

  details: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
  },
});

export default EventsScreen;