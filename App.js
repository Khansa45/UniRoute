import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import StudentHomeScreen from './src/screens/StudentHomeScreen';
import RouteDetailsScreen from './src/screens/RouteDetailsScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('Login');
  const [selectedRoute, setSelectedRoute] = useState(null);

  const navigate = (screenName, params = null) => {
    console.log("Navigating to:", screenName, "with data:", params); // DEBUG LOG
    if (params) {
      setSelectedRoute(params);
    }
    setCurrentScreen(screenName);
  };

  // If somehow the route details is empty, don't show a blank screen
  if (currentScreen === 'RouteDetails' && !selectedRoute) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Error: No route data was passed!</Text>
        <Text onPress={() => navigate('StudentHome')} style={styles.link}>Go back to Home</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {currentScreen === 'Login' && <LoginScreen navigate={navigate} />}
      {currentScreen === 'Register' && <RegisterScreen navigate={navigate} />}
      {currentScreen === 'StudentHome' && <StudentHomeScreen navigate={navigate} />}
      {currentScreen === 'RouteDetails' && <RouteDetailsScreen navigate={navigate} routeData={selectedRoute} />}
    </View>
  );
}

const styles = StyleSheet.create({
  errorContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  errorText: { fontSize: 18, color: 'red', marginBottom: 20, textAlign: 'center' },
  link: { color: 'blue', fontSize: 16, textDecorationLine: 'underline' }
});