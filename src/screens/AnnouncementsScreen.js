import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';

const ANNOUNCEMENTS_DATA = [
  {
    id: '1',
    title: 'Route 3 cancelled today',
    body: 'Bus fault on City Campus route. Students please use Route 1.',
    date: '2025-12-04',
  },
  {
    id: '2',
    title: 'Route 2 delayed',
    body: 'Heavy traffic near the bridge. Expect 15 min delay.',
    date: '2025-12-03',
  },
];

const COLORS = { silver: '#C0C5C5', primary: '#3a6872', white: '#FFFFFF' };

export default function AnnouncementsScreen({ navigate }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigate('StudentHome')} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Announcements</Text>
        <View style={{ width: 50 }} />
      </View>

      <FlatList
        data={ANNOUNCEMENTS_DATA}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardBody}>{item.body}</Text>
            <Text style={styles.cardDate}>{item.date}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No announcements yet.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.silver },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, backgroundColor: COLORS.primary },
  backButton: { padding: 5 },
  backText: { color: COLORS.white, fontSize: 16, fontWeight: 'bold' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.white },
  listContainer: { padding: 16 },
  card: { backgroundColor: COLORS.white, padding: 16, borderRadius: 12, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.primary, marginBottom: 6 },
  cardBody: { fontSize: 14, color: '#333', marginBottom: 10, lineHeight: 20 },
  cardDate: { fontSize: 12, color: '#888', fontStyle: 'italic' },
  emptyText: { textAlign: 'center', marginTop: 20, color: '#666', fontSize: 16 }
});