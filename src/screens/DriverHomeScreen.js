import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Alert, useWindowDimensions } from 'react-native';

const COLORS = {
  background: '#C5DDDD', 
  primary: '#3a6872',    
  white: '#FFFFFF',
  textDark: '#2C3E50',
  textLight: '#6B7280',
  cardBg: '#F4F7F6',
  border: '#E5E7EB',
  success: '#10B981', 
};

export default function DriverHomeScreen({ navigate }) {
  const { width } = useWindowDimensions();
  const isDesktop = width > 768; 
  const [activeTab, setActiveTab] = useState('My Route');
  const [showReportForm, setShowReportForm] = useState(false);
  const [clearedStops, setClearedStops] = useState(['Model Town Link Rd']);

  const toggleStop = (stopName) => {
    if (clearedStops.includes(stopName)) {
      setClearedStops(clearedStops.filter(name => name !== stopName));
    } else {
      setClearedStops([...clearedStops, stopName]);
    }
  };

  const handleReportSubmit = () => {
    Alert.alert("Report Sent", "Your delay/fault report has been sent to the Admin.");
    setShowReportForm(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      
      {/* Top Header Bar - Adjusted to be much smaller and neater */}
      <View style={styles.topBar}>
        <View style={styles.topBarLeft}>
          <View style={styles.miniLogo}>
            <Text style={{ fontSize: 12 }}>🚌</Text>
          </View>
          <Text style={styles.topBarTitle}>UniRoute</Text>
          <View style={styles.badge}><Text style={styles.badgeText}>Driver</Text></View>
        </View>
        
        <View style={styles.topBarRight}>
          <Text style={styles.topBarSubtitle} numberOfLines={1}>Tariq Mahmood • #04</Text>
          <TouchableOpacity style={styles.signOutBtn} onPress={() => navigate('RoleSelection')}>
            <Text style={styles.signOutText}>↩ Sign Out</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Page Title - Removed the subtitle line to make it clean */}
        <View style={styles.pageHeader}>
          <View style={styles.titleRow}>
            <View style={styles.iconCircle}>
              <Text style={{ fontSize: 18 }}>🚍</Text>
            </View>
            <Text style={styles.pageTitle}>Driver Dashboard</Text>
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Route</Text>
            <Text style={styles.statValue}>R-02</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Stops</Text>
            <Text style={styles.statValue}>1/4</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Bus</Text>
            <Text style={styles.statValue}>#04</Text>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          {['My Route', 'Report', 'Notices'].map((tab) => (
            <TouchableOpacity 
              key={tab} 
              style={[styles.tabBtn, (activeTab === tab || (tab === 'Report' && showReportForm)) && styles.tabBtnActive]}
              onPress={() => {
                setActiveTab(tab);
                setShowReportForm(tab === 'Report');
              }}
            >
              <Text style={[styles.tabText, (activeTab === tab || (tab === 'Report' && showReportForm)) && styles.tabTextActive]}>
                {tab} {tab === 'Notices' && <Text style={styles.tabBadge}> 2</Text>}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Main Content Area */}
        {activeTab === 'My Route' && (
          <View style={[styles.contentGrid, { flexDirection: isDesktop ? 'row' : 'column' }]}>
            
            {/* Left Card: Route Info */}
            <View style={[styles.card, isDesktop && { width: '40%' }]}>
              <View style={styles.cardHeader}>
                <View style={styles.cardHeaderLeft}>
                  <View style={styles.routeBadge}><Text style={styles.routeBadgeText}>R-02</Text></View>
                  <Text style={styles.routeName}>Model Town</Text>
                </View>
                <View style={styles.statusBadgeSuccess}><Text style={styles.statusTextSuccess}>• On Time</Text></View>
              </View>
              
              <View style={styles.infoRow}>
                <View>
                  <Text style={styles.infoLabel}>Departure</Text>
                  <Text style={styles.infoValue}>07:30 AM</Text>
                </View>
                <View>
                  <Text style={styles.infoLabel}>Destination</Text>
                  <Text style={styles.infoValue}>PUCIT Old Campus</Text>
                </View>
              </View>
              
              <Text style={styles.noteText}>Morning shift active. Tap each stop on the schedule as you depart.</Text>
              
              <TouchableOpacity style={styles.btnPrimary} onPress={() => Alert.alert("Status", "Trip marked as In Progress.")}>
                <Text style={styles.btnPrimaryText}>▶ Trip In Progress</Text>
              </TouchableOpacity>
            </View>

            {/* Right Card: Stop Schedule */}
            <View style={[styles.card, isDesktop && { width: '58%' }]}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardSectionTitle}>Stop Schedule</Text>
                <Text style={styles.cardHint}>Tap a stop to mark cleared</Text>
              </View>
              
              <View style={styles.stopsList}>
                {[
                  { name: 'Model Town Link Rd', time: '07:30 AM', type: 'Departed' },
                  { name: 'Kalma Chowk', time: '07:42 AM', type: 'Next stop' },
                  { name: 'Canal View', time: '07:55 AM', type: 'Upcoming' },
                  { name: 'PUCIT Old Campus', time: '08:15 AM', type: 'Final stop' },
                ].map((stop, index) => {
                  const isCleared = clearedStops.includes(stop.name);
                  return (
                    <TouchableOpacity key={index} style={styles.stopRow} onPress={() => toggleStop(stop.name)}>
                      <View style={styles.stopIndicator}>
                        {isCleared ? (
                          <Text style={{ color: COLORS.success, fontSize: 16 }}>●</Text>
                        ) : (
                          <Text style={{ color: COLORS.textLight, fontSize: 16 }}>○</Text>
                        )}
                      </View>
                      <View style={styles.stopInfo}>
                        <Text style={[styles.stopName, isCleared && { color: COLORS.textLight, textDecorationLine: 'line-through' }]}>
                          {stop.name}
                        </Text>
                        <Text style={styles.stopType}>{isCleared ? 'Departed' : stop.type}</Text>
                      </View>
                      <Text style={styles.stopTime}>{stop.time}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

          </View>
        )}

        {/* Report Tab Content */}
        {showReportForm && (
          <View style={styles.card}>
            <Text style={styles.cardSectionTitle}>Report an Issue</Text>
            <Text style={styles.infoLabel}>Select Issue Type:</Text>
            <View style={styles.chipRow}>
              {['Traffic delay', 'Bus fault', 'Other'].map((type) => (
                <TouchableOpacity key={type} style={styles.chip}>
                  <Text style={styles.chipText}>{type}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.infoLabel}>Short Note:</Text>
            <TextInput style={styles.input} placeholder="E.g., Heavy traffic near Kalma Chowk..." placeholderTextColor="#888" multiline />
            <TouchableOpacity style={styles.btnPrimary} onPress={handleReportSubmit}>
              <Text style={styles.btnPrimaryText}>Send Report to Admin</Text>
            </TouchableOpacity>
          </View>
        )}

        {activeTab === 'Notices' && (
          <View style={styles.placeholderBox}>
            <Text style={styles.placeholderText}>Notices management will appear here.</Text>
          </View>
        )}

      </ScrollView>

      {/* Footer - Centered Text */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>UniRoute · Driver Portal</Text>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  
  // Top Bar Adjustments
  topBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 10, backgroundColor: '#F4F7F6',
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  topBarLeft: { flexDirection: 'row', alignItems: 'center' },
  miniLogo: { backgroundColor: COLORS.primary, padding: 5, borderRadius: 6, marginRight: 6 },
  topBarTitle: { fontSize: 15, fontWeight: 'bold', color: COLORS.primary, marginRight: 8 },
  badge: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 10 },
  badgeText: { fontSize: 10, fontWeight: 'bold', color: COLORS.textDark },
  topBarRight: { flexDirection: 'row', alignItems: 'center' },
  topBarSubtitle: { fontSize: 12, color: COLORS.textLight, marginRight: 10, maxWidth: 120 }, // Prevent pushing off screen
  signOutBtn: { borderWidth: 1, borderColor: COLORS.border, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, backgroundColor: COLORS.white },
  signOutText: { fontSize: 11, fontWeight: 'bold', color: COLORS.textDark },

  // Content
  scrollContent: { padding: 16, paddingBottom: 30 },
  pageHeader: { marginBottom: 16 }, // No line below this anymore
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

  // Grid
  contentGrid: { gap: 16 },
  card: { backgroundColor: COLORS.cardBg, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  cardHeaderLeft: { flexDirection: 'row', alignItems: 'center' },
  routeBadge: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, marginRight: 8 },
  routeBadgeText: { fontSize: 11, fontWeight: 'bold', color: COLORS.textLight },
  routeName: { fontSize: 16, fontWeight: 'bold', color: COLORS.textDark },
  cardSectionTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.textDark },
  cardHint: { fontSize: 11, color: COLORS.textLight },
  
  statusBadgeSuccess: { backgroundColor: '#D1FAE5', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12 },
  statusTextSuccess: { fontSize: 11, fontWeight: 'bold', color: COLORS.success },

  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16, borderTopWidth: 1, borderBottomWidth: 1, borderColor: COLORS.border, paddingVertical: 10 },
  infoLabel: { fontSize: 12, color: COLORS.textLight, marginBottom: 4, fontWeight: 'bold' },
  infoValue: { fontSize: 14, fontWeight: 'bold', color: COLORS.textDark },
  noteText: { fontSize: 13, color: COLORS.textLight, lineHeight: 18, marginBottom: 16 },

  btnPrimary: { backgroundColor: COLORS.primary, paddingVertical: 10, borderRadius: 6, alignItems: 'center' },
  btnPrimaryText: { color: COLORS.white, fontWeight: 'bold', fontSize: 14 },

  // Stops
  stopsList: { gap: 2 },
  stopRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  stopIndicator: { width: 24, alignItems: 'center' },
  stopInfo: { flex: 1, marginLeft: 8 },
  stopName: { fontSize: 14, fontWeight: 'bold', color: COLORS.textDark },
  stopType: { fontSize: 12, color: COLORS.textLight, marginTop: 2 },
  stopTime: { fontSize: 13, fontWeight: 'bold', color: COLORS.textLight },

  // Form
  chipRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  chip: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 20, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border },
  chipText: { fontSize: 13, color: COLORS.textDark },
  input: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, borderRadius: 6, padding: 12, fontSize: 14, color: COLORS.textDark, marginBottom: 16, minHeight: 80, textAlignVertical: 'top' },

  placeholderBox: { backgroundColor: COLORS.cardBg, padding: 30, borderRadius: 10, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border, borderStyle: 'dashed' },
  placeholderText: { color: COLORS.textLight, fontSize: 14 },

  // Footer Adjustment
  footer: { alignItems: 'center', paddingVertical: 12 }, 
  footerText: { fontSize: 12, color: COLORS.textLight, fontWeight: '500' },
});