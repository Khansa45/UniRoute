import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';

const COLORS = {
  silver: '#C0C5C5',
  primary: '#3a6872',
  white: '#FFFFFF',
  lightSilver: '#E8EAEA'
};

export default function RouteDetailsScreen({ navigate, routeData }) {
  // If no data is passed, return to home safely
  if (!routeData) {
    return (
      <View style={styles.container}>
        <Text>No route selected.</Text>
        <TouchableOpacity onPress={() => navigate('StudentHome')}>
          <Text>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Custom Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigate('StudentHome')} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Route Info</Text>
        <View style={{ width: 50 }} /> {/* Spacer to center the title */}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.routeName}>{routeData.name}</Text>
        <Text style={styles.routeDays}>📅 {routeData.operatingDays}</Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Stops & Timings</Text>
        {routeData.stops.map((stop, index) => (
          <View key={stop.id} style={styles.stopCard}>
            <View style={styles.stopNumberContainer}>
              <Text style={styles.stopNumber}>{index + 1}</Text>
            </View>
            <View style={styles.stopInfo}>
              <Text style={styles.stopName}>{stop.name}</Text>
              <Text style={styles.stopTime}>🕒 {stop.time}</Text>
            </View>
          </View>
        ))}

        {/* Show Driver's Note if it exists */}
        {routeData.driverNote ? (
          <View style={styles.noteContainer}>
            <Text style={styles.noteTitle}>📢 Driver's Note</Text>
            <Text style={styles.noteText}>"{routeData.driverNote}"</Text>
          </View>
        ) : null}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.silver },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 20, 
    backgroundColor: COLORS.primary,
  },
  backButton: { padding: 5 },
  backText: { color: COLORS.white, fontSize: 16, fontWeight: 'bold' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.white },
  content: { padding: 20 },
  routeName: { fontSize: 24, fontWeight: 'bold', color: COLORS.primary, marginBottom: 4 },
  routeDays: { fontSize: 14, color: '#555', marginBottom: 16 },
  divider: { height: 1, backgroundColor: '#A0A0A0', marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.primary, marginBottom: 12 },
  stopCard: { 
    flexDirection: 'row', 
    backgroundColor: COLORS.white, 
    padding: 16, 
    borderRadius: 12, 
    marginBottom: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2
  },
  stopNumberContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.lightSilver,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12
  },
  stopNumber: { fontSize: 14, fontWeight: 'bold', color: COLORS.primary },
  stopInfo: { flex: 1 },
  stopName: { fontSize: 16, fontWeight: '600', color: '#111' },
  stopTime: { fontSize: 13, color: '#666', marginTop: 4 },
  noteContainer: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#FFF3CD', // Warning yellow background
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107'
  },
  noteTitle: { fontWeight: 'bold', color: '#856404', marginBottom: 4 },
  noteText: { color: '#856404', fontStyle: 'italic' }
});