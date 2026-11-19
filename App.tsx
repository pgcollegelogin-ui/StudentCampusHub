import React, { useEffect } from 'react';
import BootSplash from 'react-native-bootsplash';
import { PaperProvider } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';
import EventsScreen from './screens/EventsScreen';
import NewsScreen from './screens/NewsScreen';
import NotesScreen from './screens/NotesScreen';
import AboutScreen from './screens/AboutScreen';
import EditProfileScreen from './screens/EditProfileScreen';

const Stack = createNativeStackNavigator();

function App() {
  useEffect(() => {
    const hideSplash = async () => {
      await BootSplash.hide({ fade: true });
    };

    hideSplash();
  }, []);

  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name="Register"
            component={RegisterScreen}
            options={{ title: 'Create Account' }}
          />

          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: 'Student Campus Hub' }}
          />

          <Stack.Screen
            name="Profile"
            component={ProfileScreen}
            options={{ title: 'Profile' }}
          />

          <Stack.Screen
            name="Events"
            component={EventsScreen}
            options={{ title: 'Campus Events' }}
          />

          <Stack.Screen
            name="News"
            component={NewsScreen}
            options={{ title: 'Campus News' }}
          />

          <Stack.Screen
            name="Notes"
            component={NotesScreen}
            options={{ title: 'My Notes' }}
          />

          <Stack.Screen
            name="About"
            component={AboutScreen}
            options={{ title: 'About' }}
          />

          <Stack.Screen
            name="EditProfile"
            component={EditProfileScreen}
            options={{ title: 'Edit Profile' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}

export default App;