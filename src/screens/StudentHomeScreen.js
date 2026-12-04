import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';

// We are putting the data right here so it works 100%
const ROUTES_DATA = [
  {
    id: '1',
    name: 'Main Gate — Library',
    operatingDays: 'Mon–Fri',
    status: 'On Time',
    driverNote: '',
    stops: [
      { id: '1a', name: 'Main Gate', time: '8:00 AM' },
      { id: '1b', name: 'Admin Block', time: '8:10 AM' },
      { id: '1c', name: 'Library', time: '8:20 AM' },
    ],
  },
  {
    id: '2',
    name: 'Hostel — Engineering Block',
    operatingDays: 'Mon–Sat',
    status: 'Delayed',
    driverNote: 'Heavy traffic near the bridge.',
    stops: [
      { id: '2a', name: 'Hostel', time: '8:05 AM' },
      { id: '2b', name: 'Cafeteria', time: '8:15 AM' },
      { id: '2c', name: 'Engineering Block', time: '8:30 AM' },
    ],
  },
  {
    id: '3',
    name: 'City Campus — Main Campus',
    operatingDays: 'Mon–Fri',
    status: 'Cancelled',
    driverNote: 'Bus fault, cancelled today.',
    stops: [
      { id: '3a', name: 'City Campus', time: '7:45 AM' },
      { id: '3b', name: 'Main Campus', time: '8:15 AM' },
    ],
  },
];

const COLORS = { silver: '#C0C5C5', primary: '#3a6872', white: '#FFFFFF', lightSilver: '#E8EAEA' };

export default function StudentHomeScreen({ navigate }) {
  const getStatusColor = (status) => {
    if (status === 'On Time') return '#2e7d32';
    if (status === 'Delayed') return '#f57c00';
    return '#d32f2f';
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Available Routes</Text>
               <View style={{ flexDirection: 'row', gap: 10 }}>
          <TouchableOpacity style={styles.logoutButton} onPress={() => navigate('Announcements')}>
            <Text style={styles.logoutText}>📢 Announcements</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.logoutButton} onPress={() => navigate('Login')}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={ROUTES_DATA} 
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card}
            onPress={() => navigate('RouteDetails', item)} 
          >
            <View style={styles.cardHeader}>
              <Text style={styles.routeName}>{item.name}</Text>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
                <Text style={styles.statusText}>{item.status}</Text>
              </View>
            </View>
            <Text style={styles.routeDays}>📅 {item.operatingDays}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.silver },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, backgroundColor: COLORS.primary, borderBottomLeftRadius: 20, borderBottomRightRadius: 20, marginBottom: 10 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: COLORS.white },
  logoutButton: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  logoutText: { color: COLORS.white, fontWeight: 'bold' },
  listContainer: { padding: 16 },
  card: { backgroundColor: COLORS.white, padding: 16, borderRadius: 12, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  routeName: { fontSize: 16, fontWeight: 'bold', color: COLORS.primary, flex: 1, marginRight: 10 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  statusText: { color: COLORS.white, fontSize: 12, fontWeight: 'bold' },
  routeDays: { fontSize: 14, color: '#666' }
});