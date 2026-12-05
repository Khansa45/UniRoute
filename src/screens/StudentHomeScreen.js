import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, useWindowDimensions } from 'react-native';

const COLORS = {
  background: '#C5DDDD', 
  primary: '#3a6872',    
  white: '#FFFFFF',
  textDark: '#2C3E50',
  textLight: '#6B7280',
  cardBg: '#F4F7F6',
  border: '#E5E7EB',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
};

const ROUTES_DATA = [
  {
    id: 'R-01', name: 'Johar Town', operatingDays: 'Mon - Fri', bus: '#01', driver: 'Aslam Khan',
    status: 'On Time', time: '07:30 AM', note: 'Operating normally on morning schedule. Arrive 5 minutes before stop time.',
    stops: [
      { name: 'Allah Hoo Chowk', time: '07:30 AM' },
      { name: 'Doctors Hospital', time: '07:40 AM' },
      { name: 'Canal Road', time: '07:55 AM' },
      { name: 'PUCIT Old Campus', time: '08:15 AM' },
    ]
  },
  {
    id: 'R-02', name: 'Model Town', operatingDays: 'Mon - Fri', bus: '#02', driver: 'Tariq Mahmood',
    status: 'Delayed', time: '07:45 AM', note: '15 min delay near Kalma Chowk underpass due to roadwork.',
    stops: [
      { name: 'Model Town Link Rd', time: '07:30 AM' },
      { name: 'Kalma Chowk', time: '07:42 AM' },
      { name: 'Canal View', time: '07:55 AM' },
      { name: 'PUCIT Old Campus', time: '08:15 AM' },
    ]
  },
  {
    id: 'R-03', name: 'DHA Phase 5', operatingDays: 'Mon - Fri', bus: '#03', driver: 'Kamran Ali',
    status: 'On Time', time: '07:20 AM', note: 'All clear.',
    stops: [
      { name: 'DHA Main Blvd', time: '07:20 AM' },
      { name: 'Cavalry Ground', time: '07:35 AM' },
      { name: 'PUCIT Old Campus', time: '08:00 AM' },
    ]
  },
  {
    id: 'R-04', name: 'Gulberg Express', operatingDays: 'Mon - Fri', bus: '#04', driver: 'Ahmed',
    status: 'Cancelled', time: '07:50 AM', note: 'Trip cancelled today due to bus fault at Liberty Roundabout.',
    stops: [
      { name: 'Liberty Market', time: '07:50 AM' },
      { name: 'Main Market', time: '08:05 AM' },
      { name: 'PUCIT Old Campus', time: '08:25 AM' },
    ]
  }
];

export default function StudentHomeScreen({ navigate }) {
  const { width } = useWindowDimensions();
  const isDesktop = width > 768;

  const [activeTab, setActiveTab] = useState('Bus Routes');
  const [selectedRoute, setSelectedRoute] = useState(ROUTES_DATA[0]);

  const getStatusColor = (status) => {
    if (status === 'On Time') return { bg: '#D1FAE5', text: COLORS.success };
    if (status === 'Delayed') return { bg: '#FEF3C7', text: COLORS.warning };
    return { bg: '#FEE2E2', text: COLORS.danger };
  };

  return (
    <SafeAreaView style={styles.container}>
      
      {/* Top Header Bar */}
      <View style={styles.topBar}>
        <View style={styles.topBarLeft}>
          <View style={styles.miniLogo}>
            <Text style={{ fontSize: 14 }}>🚌</Text>
          </View>
          <Text style={styles.topBarTitle}>UniRoute</Text>
          <View style={styles.badge}><Text style={styles.badgeText}>Student</Text></View>
        </View>
        <View style={styles.topBarRight}>
          <Text style={styles.topBarSubtitle} numberOfLines={1}>Khansa Zaeem • BSSE</Text>
          <TouchableOpacity style={styles.signOutBtn} onPress={() => navigate('RoleSelection')}>
            <Text style={styles.signOutText}>↩ Sign Out</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Page Title */}
        <View style={styles.pageHeader}>
          <View style={styles.titleRow}>
            <View style={styles.iconCircle}><Text style={{ fontSize: 18 }}>🎓</Text></View>
            <Text style={styles.pageTitle}>Student Dashboard</Text>
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}><Text style={styles.statLabel}>Routes</Text><Text style={styles.statValue}>4</Text></View>
          <View style={styles.statBox}><Text style={styles.statLabel}>On Time</Text><Text style={styles.statValue}>2</Text></View>
          <View style={styles.statBox}><Text style={styles.statLabel}>Notices</Text><Text style={styles.statValue}>2</Text></View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          {['Bus Routes', 'Announcements'].map((tab) => (
            <TouchableOpacity 
              key={tab} 
              style={[styles.tabBtn, activeTab === tab && styles.tabBtnActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                {tab} {tab === 'Announcements' && <Text style={styles.tabBadge}> 2</Text>}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Search & Filters */}
        {activeTab === 'Bus Routes' && (
          <View style={styles.searchRow}>
            <TextInput 
              style={styles.searchInput} 
              placeholder="🔍 Search route or stop..." 
              placeholderTextColor="#888" 
            />
            <View style={styles.filterChips}>
              <TouchableOpacity style={[styles.chip, styles.chipActive]}><Text style={styles.chipTextActive}>All</Text></TouchableOpacity>
              <TouchableOpacity style={styles.chip}><Text style={styles.chipText}>Starred</Text></TouchableOpacity>
              <TouchableOpacity style={styles.chip}><Text style={styles.chipText}>Delayed</Text></TouchableOpacity>
            </View>
          </View>
        )}

        {/* Main Content Area (Split Screen on Desktop, Stacked on Mobile) */}
        {activeTab === 'Bus Routes' && (
          <View style={[styles.contentGrid, { flexDirection: isDesktop ? 'row' : 'column' }]}>
            
            {/* Left Card: Route List */}
            <View style={{ flex: 1, gap: 10 }}>
              {ROUTES_DATA.map((route) => {
                const colors = getStatusColor(route.status);
                const isSelected = selectedRoute.id === route.id;
                return (
                  <TouchableOpacity 
                    key={route.id} 
                    style={[styles.routeCard, isSelected && { borderColor: COLORS.primary, borderWidth: 2 }]}
                    onPress={() => setSelectedRoute(route)}
                  >
                    <View style={styles.routeHeader}>
                      <View style={styles.routeHeaderLeft}>
                        <View style={styles.routeBadge}><Text style={styles.routeBadgeText}>{route.id}</Text></View>
                        <Text style={styles.routeName}>{route.name}</Text>
                      </View>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                        <Text style={{ color: route.id === 'R-01' ? COLORS.warning : COLORS.textLight, fontSize: 16 }}>★</Text>
                        <View style={[styles.statusBadge, { backgroundColor: colors.bg }]}>
                          <Text style={[styles.statusText, { color: colors.text }]}>• {route.status}</Text>
                        </View>
                      </View>
                    </View>
                    <View style={styles.routeFooter}>
                      <Text style={styles.routeStops} numberOfLines={1}>Allah Hoo Chowk · Canal Road · PUCIT</Text>
                      <Text style={styles.routeTime}>{route.time}</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Right Card: Selected Route Details */}
            {isDesktop && (
              <View style={{ width: '45%' }}>
                <View style={styles.card}>
                  <View style={styles.cardHeader}>
                    <View style={styles.routeHeaderLeft}>
                      <View style={styles.routeBadge}><Text style={styles.routeBadgeText}>{selectedRoute.id}</Text></View>
                      <Text style={styles.routeName}>{selectedRoute.name}</Text>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: getStatusColor(selectedRoute.status).bg }]}>
                      <Text style={[styles.statusText, { color: getStatusColor(selectedRoute.status).text }]}>• {selectedRoute.status}</Text>
                    </View>
                  </View>

                  <View style={styles.infoRow}>
                    <View><Text style={styles.infoLabel}>Days</Text><Text style={styles.infoValue}>{selectedRoute.operatingDays}</Text></View>
                    <View><Text style={styles.infoLabel}>Bus</Text><Text style={styles.infoValue}>{selectedRoute.bus}</Text></View>
                    <View><Text style={styles.infoLabel}>Driver</Text><Text style={styles.infoValue}>{selectedRoute.driver}</Text></View>
                  </View>

                  <Text style={styles.noteText}>{selectedRoute.note}</Text>

                  <Text style={styles.sectionTitle}>Stops in Order</Text>
                  <View style={styles.stopsList}>
                    {selectedRoute.stops.map((stop, index) => (
                      <View key={index} style={styles.stopRow}>
                        <Text style={styles.stopName}>{index + 1}. {stop.name}</Text>
                        <Text style={styles.stopTime}>{stop.time}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
            )}
            
          </View>
        )}

        {/* Announcements Tab */}
        {activeTab === 'Announcements' && (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Recent Announcements</Text>
            <View style={styles.announcementBox}>
              <Text style={styles.announcementTitle}>Route 2 Delayed</Text>
              <Text style={styles.announcementDesc}>Heavy traffic near Kalma Chowk. Expect 15 min delay.</Text>
            </View>
            <View style={styles.announcementBox}>
              <Text style={styles.announcementTitle}>Route 4 Cancelled</Text>
              <Text style={styles.announcementDesc}>Bus fault at Liberty Roundabout. Please use alternative routes.</Text>
            </View>
          </View>
        )}

      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Student Portal</Text>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  
  // Top Bar
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, backgroundColor: '#F4F7F6', borderBottomWidth: 1, borderBottomColor: COLORS.border },
  topBarLeft: { flexDirection: 'row', alignItems: 'center' },
  miniLogo: { backgroundColor: COLORS.primary, padding: 5, borderRadius: 6, marginRight: 6 },
  topBarTitle: { fontSize: 15, fontWeight: 'bold', color: COLORS.primary, marginRight: 8 },
  badge: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 10 },
  badgeText: { fontSize: 10, fontWeight: 'bold', color: COLORS.textDark },
  topBarRight: { flexDirection: 'row', alignItems: 'center' },
  topBarSubtitle: { fontSize: 12, color: COLORS.textLight, marginRight: 10, maxWidth: 120 },
  signOutBtn: { borderWidth: 1, borderColor: COLORS.border, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, backgroundColor: COLORS.white },
  signOutText: { fontSize: 11, fontWeight: 'bold', color: COLORS.textDark },

  // Page Header
  scrollContent: { padding: 16, paddingBottom: 30 },
  pageHeader: { marginBottom: 16 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  iconCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#FFF3CD', justifyContent: 'center', alignItems: 'center' },
  pageTitle: { fontSize: 22, fontWeight: 'bold', color: COLORS.textDark },

  // Stats
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16, gap: 10 },
  statBox: { flex: 1, backgroundColor: COLORS.cardBg, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 8, borderWidth: 1, borderColor: COLORS.border, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statLabel: { fontSize: 13, color: COLORS.textLight, fontWeight: '500' },
  statValue: { fontSize: 18, fontWeight: 'bold', color: COLORS.textDark },

  // Tabs
  tabsContainer: { flexDirection: 'row', marginBottom: 16, backgroundColor: COLORS.cardBg, borderRadius: 8, padding: 4, alignSelf: 'flex-start', borderWidth: 1, borderColor: COLORS.border },
  tabBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  tabBtnActive: { backgroundColor: COLORS.primary },
  tabText: { fontSize: 13, fontWeight: 'bold', color: COLORS.textLight },
  tabTextActive: { color: COLORS.white },
  tabBadge: { fontSize: 12, color: COLORS.white },

  // Search & Filters
  searchRow: { marginBottom: 16, gap: 10 },
  searchInput: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, padding: 10, fontSize: 14 },
  filterChips: { flexDirection: 'row', gap: 8 },
  chip: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 20, backgroundColor: COLORS.cardBg, borderWidth: 1, borderColor: COLORS.border },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { fontSize: 12, color: COLORS.textDark, fontWeight: 'bold' },
  chipTextActive: { fontSize: 12, color: COLORS.white, fontWeight: 'bold' },

  // Route Cards
  contentGrid: { gap: 16 },
  routeCard: { backgroundColor: COLORS.cardBg, padding: 14, borderRadius: 10, borderWidth: 1, borderColor: COLORS.border },
  routeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  routeHeaderLeft: { flexDirection: 'row', alignItems: 'center' },
  routeBadge: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, marginRight: 8 },
  routeBadgeText: { fontSize: 11, fontWeight: 'bold', color: COLORS.textLight },
  routeName: { fontSize: 15, fontWeight: 'bold', color: COLORS.textDark },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12 },
  statusText: { fontSize: 11, fontWeight: 'bold' },
  
  routeFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  routeStops: { fontSize: 13, color: COLORS.textLight, flex: 1, marginRight: 10 },
  routeTime: { fontSize: 13, fontWeight: 'bold', color: COLORS.textDark },

  // Details Card
  card: { backgroundColor: COLORS.cardBg, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16, borderTopWidth: 1, borderBottomWidth: 1, borderColor: COLORS.border, paddingVertical: 10 },
  infoLabel: { fontSize: 12, color: COLORS.textLight, marginBottom: 4, fontWeight: 'bold' },
  infoValue: { fontSize: 14, fontWeight: 'bold', color: COLORS.textDark },
  noteText: { fontSize: 13, color: COLORS.textLight, lineHeight: 18, marginBottom: 16 },
  sectionTitle: { fontSize: 15, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 10 },
  
  stopsList: { gap: 8 },
  stopRow: { flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#E5E7EB', paddingBottom: 8 },
  stopName: { fontSize: 14, color: COLORS.textDark, fontWeight: '500' },
  stopTime: { fontSize: 13, fontWeight: 'bold', color: COLORS.textLight },

  // Announcements
  announcementBox: { backgroundColor: COLORS.white, padding: 12, borderRadius: 8, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  announcementTitle: { fontSize: 14, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 4 },
  announcementDesc: { fontSize: 13, color: COLORS.textLight, lineHeight: 18 },

  // Footer
  footer: { alignItems: 'center', paddingVertical: 12 }, 
  footerText: { fontSize: 12, color: COLORS.textLight, fontWeight: '500' },
});