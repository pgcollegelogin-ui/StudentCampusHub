import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from 'react-native';

type Post = {
  id: number;
};

const campusNews = [
  'College Cultural Fest',
  'Semester Examination Schedule',
  'Inter-College Sports Event',
  'Coding Competition',
  'College Technical Workshop',
  'Library Update',
  'Student Achievement',
  'Annual College Function',
  'Placement Preparation Session',
  'Campus Cleanliness Drive',
];

function NewsScreen() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNews = async () => {
    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts',
      );

      const data = await response.json();

      setPosts(data);
    } catch (error) {
      console.log('API Error:', error);

      // Show campus news even if the API is temporarily unavailable
      setPosts(
        campusNews.map((_, index) => ({
          id: index + 1,
        })),
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>📰</Text>

      <Text style={styles.title}>Campus News</Text>

      <Text style={styles.subtitle}>
        Latest updates from Student Campus Hub
      </Text>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={posts.slice(0, 10)}
          keyExtractor={item => item.id.toString()}
          style={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ index }) => (
            <View style={styles.card}>
              <Text style={styles.newsTitle}>
                📢 {campusNews[index]}
              </Text>

              <Text style={styles.newsBody}>
                Stay updated with the latest information
                and announcements related to campus
                activities and student events.
              </Text>
            </View>
          )}
        />
      )}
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

  newsTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#5B3F8C',
    marginBottom: 8,
  },

  newsBody: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
});

export default NewsScreen;