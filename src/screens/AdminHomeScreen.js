import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Alert, useWindowDimensions } from 'react-native';

const COLORS = {
  background: '#C5DDDD', 
  primary: '#3a6872',    
  white: '#FFFFFF',
  textDark: '#2C3E50',
  textLight: '#6B7280',
  cardBg: '#F4F7F6',
  border: '#E5E7EB',
  warning: '#F59E0B',
  danger: '#EF4444',
};

export default function AdminHomeScreen({ navigate }) {
  const { width } = useWindowDimensions();
  const isDesktop = width > 768; 
  const [activeTab, setActiveTab] = useState('Reports');

  const handleAction = (action, route) => {
    Alert.alert("Success", `${action} applied to ${route}.`);
  };

  return (
    <SafeAreaView style={styles.container}>
      
      {/* Top Header Bar - Cleaned up */}
      <View style={styles.topBar}>
        <View style={styles.topBarLeft}>
          <View style={styles.miniLogo}>
            <Text style={{ fontSize: 14 }}>🚌</Text>
          </View>
          <Text style={styles.topBarTitle}>UniRoute</Text>
          <View style={styles.badge}><Text style={styles.badgeText}>Admin</Text></View>
        </View>
        <View style={styles.topBarRight}>
          <Text style={styles.topBarSubtitle}>Transport Office</Text>
          <TouchableOpacity style={styles.signOutBtn} onPress={() => navigate('RoleSelection')}>
            <Text style={styles.signOutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Page Title - Removed bottom border */}
        <View style={styles.pageHeader}>
          <Text style={styles.pageTitle}>Admin Dashboard</Text>
          <Text style={styles.pageSubtitle}>Review driver reports, publish notices, and manage PUCIT routes.</Text>
        </View>

        {/* Stats Row - Made smaller and more compact */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Pending</Text>
            <Text style={styles.statValue}>2</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Routes</Text>
            <Text style={styles.statValue}>4</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Notices</Text>
            <Text style={styles.statValue}>2</Text>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          {['Reports', 'Notices', 'Routes'].map((tab) => (
            <TouchableOpacity 
              key={tab} 
              style={[styles.tabBtn, activeTab === tab && styles.tabBtnActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                {tab} {tab === 'Reports' && <Text style={styles.tabBadge}> 2</Text>}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Report Cards Grid */}
        {activeTab === 'Reports' && (
          <View style={[styles.reportsGrid, { flexDirection: isDesktop ? 'row' : 'column' }]}>
            
            {/* Report Card 1 */}
            <View style={[styles.reportCard, isDesktop && { width: '48%' }]}>
              <View style={styles.cardHeader}>
                <View style={styles.cardHeaderLeft}>
                  <View style={styles.routeBadge}><Text style={styles.routeBadgeText}>R-02</Text></View>
                  <Text style={styles.routeName}>Model Town</Text>
                </View>
                <View style={styles.statusBadgePending}><Text style={styles.statusTextPending}>• Pending</Text></View>
              </View>
              <Text style={styles.driverInfo}>Tariq Mahmood • Bus #04 • 07:42 AM</Text>
              <Text style={styles.reportDesc}>Traffic delay: Heavy roadwork near Kalma Chowk underpass, running 15 minutes behind schedule.</Text>
              
              <View style={styles.cardActions}>
                <TouchableOpacity style={styles.btnPrimary} onPress={() => handleAction('Delay Approved', 'Model Town')}>
                  <Text style={styles.btnPrimaryText}>✓ Approve</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.btnSecondary} onPress={() => Alert.alert("Dismissed", "Report dismissed.")}>
                  <Text style={styles.btnSecondaryText}>Dismiss</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Report Card 2 */}
            <View style={[styles.reportCard, isDesktop && { width: '48%' }]}>
              <View style={styles.cardHeader}>
                <View style={styles.cardHeaderLeft}>
                  <View style={styles.routeBadge}><Text style={styles.routeBadgeText}>R-04</Text></View>
                  <Text style={styles.routeName}>Gulberg Express</Text>
                </View>
                <View style={styles.statusBadgePending}><Text style={styles.statusTextPending}>• Pending</Text></View>
              </View>
              <Text style={styles.driverInfo}>Kamran Ali • Bus #07 • 07:50 AM</Text>
              <Text style={styles.reportDesc}>Bus fault: Tire puncture at Liberty Roundabout; requesting backup bus or trip cancellation.</Text>
              
              <View style={styles.cardActions}>
                <TouchableOpacity style={styles.btnPrimary} onPress={() => handleAction('Marked Delayed', 'Gulberg Express')}>
                  <Text style={styles.btnPrimaryText}>⏱ Delay</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.btnDanger} onPress={() => handleAction('Cancelled', 'Gulberg Express')}>
                  <Text style={styles.btnDangerText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>

          </View>
        )}

        {activeTab !== 'Reports' && (
          <View style={styles.placeholderBox}>
            <Text style={styles.placeholderText}>{activeTab} management will appear here.</Text>
          </View>
        )}

      </ScrollView>

      {/* Footer - Removed top border */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>UniRoute · PUCIT Campus Bus Information App</Text>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  
  // Top Bar
  topBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#F4F7F6',
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  topBarLeft: { flexDirection: 'row', alignItems: 'center' },
  miniLogo: { backgroundColor: COLORS.primary, padding: 6, borderRadius: 6, marginRight: 8 },
  topBarTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.primary, marginRight: 8 },
  badge: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 12 },
  badgeText: { fontSize: 10, fontWeight: 'bold', color: COLORS.textDark },
  topBarRight: { flexDirection: 'row', alignItems: 'center' },
  topBarSubtitle: { fontSize: 12, color: COLORS.textLight, marginRight: 10 },
  signOutBtn: { borderWidth: 1, borderColor: COLORS.border, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6, backgroundColor: COLORS.white },
  signOutText: { fontSize: 12, fontWeight: 'bold', color: COLORS.textDark },

  // Content
  scrollContent: { padding: 16, paddingBottom: 30 },
  pageHeader: { marginBottom: 16 }, // Removed border line
  pageTitle: { fontSize: 24, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 2 },
  pageSubtitle: { fontSize: 13, color: COLORS.textLight },

  // Stats Row - Compact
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

  // Reports Grid
  reportsGrid: { gap: 12 },
  reportCard: { backgroundColor: COLORS.cardBg, padding: 14, borderRadius: 10, borderWidth: 1, borderColor: COLORS.border },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  cardHeaderLeft: { flexDirection: 'row', alignItems: 'center' },
  routeBadge: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, marginRight: 8 },
  routeBadgeText: { fontSize: 11, fontWeight: 'bold', color: COLORS.textLight },
  routeName: { fontSize: 15, fontWeight: 'bold', color: COLORS.textDark },
  statusBadgePending: { backgroundColor: '#FEF3C7', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12 },
  statusTextPending: { fontSize: 11, fontWeight: 'bold', color: COLORS.warning },
  driverInfo: { fontSize: 12, color: COLORS.textLight, marginBottom: 6 },
  reportDesc: { fontSize: 13, color: COLORS.textDark, lineHeight: 18, marginBottom: 12 },

  // Action Buttons
  cardActions: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  btnPrimary: { flex: 1, backgroundColor: COLORS.primary, paddingVertical: 8, borderRadius: 6, alignItems: 'center' },
  btnPrimaryText: { color: COLORS.white, fontWeight: 'bold', fontSize: 13 },
  btnSecondary: { flex: 1, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, paddingVertical: 8, borderRadius: 6, alignItems: 'center' },
  btnSecondaryText: { color: COLORS.textDark, fontWeight: 'bold', fontSize: 13 },
  btnDanger: { flex: 1, backgroundColor: '#FEE2E2', borderWidth: 1, borderColor: '#FCA5A5', paddingVertical: 8, borderRadius: 6, alignItems: 'center' },
  btnDangerText: { color: COLORS.danger, fontWeight: 'bold', fontSize: 13 },

  // Placeholder
  placeholderBox: { backgroundColor: COLORS.cardBg, padding: 30, borderRadius: 10, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border, borderStyle: 'dashed' },
  placeholderText: { color: COLORS.textLight, fontSize: 14 },

  // Footer
  footer: { paddingVertical: 12, alignItems: 'center' }, // Removed border
  footerText: { fontSize: 11, color: COLORS.textLight },
});