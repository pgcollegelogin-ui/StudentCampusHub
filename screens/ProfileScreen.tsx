import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Card, Button } from 'react-native-paper';
import {
  getFirestore,
  doc,
  getDoc,
} from '@react-native-firebase/firestore';

function ProfileScreen({ navigation }: any) {
  const [name, setName] = useState('Student');
  const [course, setCourse] = useState(
    'B.E. Information Technology',
  );
  const [college, setCollege] = useState(
    'Goa College of Engineering',
  );

  const loadProfile = async () => {
    try {
      const firestore = getFirestore();

      const profileDocument = await getDoc(
        doc(firestore, 'profiles', 'studentProfile'),
      );

      if (profileDocument.exists()) {
        const profile = profileDocument.data();

        setName(profile?.name || 'Student');
        setCourse(
          profile?.course ||
            'B.E. Information Technology',
        );
        setCollege(
          profile?.college ||
            'Goa College of Engineering',
        );
      }
    } catch (error: any) {
      console.log('Load Profile Error:', error);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener(
      'focus',
      () => {
        loadProfile();
      },
    );

    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>👤</Text>

      <Text style={styles.title}>My Profile</Text>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.label}>Student Name</Text>
          <Text style={styles.value}>{name}</Text>

          <Text style={styles.label}>Course</Text>
          <Text style={styles.value}>{course}</Text>

          <Text style={styles.label}>College</Text>
          <Text style={styles.value}>{college}</Text>

          <Text style={styles.label}>Department</Text>
          <Text style={styles.value}>
            Information Technology
          </Text>
        </Card.Content>
      </Card>

      <Button
        mode="outlined"
        onPress={() => navigation.navigate('EditProfile')}
        style={styles.button}
      >
        Edit Profile
      </Button>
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
    fontSize: 60,
    textAlign: 'center',
    marginTop: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#5B3F8C',
    textAlign: 'center',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
  },

  label: {
    fontSize: 14,
    color: '#777',
    marginTop: 8,
  },

  value: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
    marginTop: 3,
    marginBottom: 8,
  },

  button: {
    marginTop: 20,
    borderRadius: 8,
  },
});

export default ProfileScreen;