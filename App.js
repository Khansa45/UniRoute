import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import StudentHomeScreen from './src/screens/StudentHomeScreen';
import RouteDetailsScreen from './src/screens/RouteDetailsScreen';
import AnnouncementsScreen from './src/screens/AnnouncementsScreen'; 

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('Login');
  const [selectedRoute, setSelectedRoute] = useState(null);

  const navigate = (screenName, params = null) => {
    if (params) setSelectedRoute(params);
    setCurrentScreen(screenName);
  };

  // Error boundary for Route Details
  if (currentScreen === 'RouteDetails' && !selectedRoute) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Error: No route data!</Text>
        <Text onPress={() => navigate('StudentHome')} style={styles.link}>Go back</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {currentScreen === 'Login' && <LoginScreen navigate={navigate} />}
      {currentScreen === 'Register' && <RegisterScreen navigate={navigate} />}
      {currentScreen === 'StudentHome' && <StudentHomeScreen navigate={navigate} />}
      {currentScreen === 'RouteDetails' && <RouteDetailsScreen navigate={navigate} routeData={selectedRoute} />}
      {currentScreen === 'Announcements' && <AnnouncementsScreen navigate={navigate} />}
    </View>
  );
}

const styles = StyleSheet.create({
  errorContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText: { fontSize: 18, color: 'red' },
  link: { color: 'blue', marginTop: 10 }
});