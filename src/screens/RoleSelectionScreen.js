import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';

const COLORS = {
  background: '#C5DDDD', // The exact soft teal background from your image
  primary: '#3a6872',    // Dark slate teal
  white: '#FFFFFF',
  textDark: '#2C3E50',
  textLight: '#6B7280',
  cardBg: '#F8FAFC'
};

export default function RoleSelectionScreen({ navigate }) {
  return (
    <SafeAreaView style={styles.container}>
      
      {/* Top Header Bar */}
      <View style={styles.topBar}>
        <View style={styles.topBarLeft}>
          <View style={styles.miniLogo}>
            <Text style={{ fontSize: 16 }}>🚌</Text>
          </View>
          <Text style={styles.topBarTitle}>UniRoute</Text>
        </View>
        <Text style={styles.topBarRight}>PUCIT Campus Transit</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Main Logo & Title */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Text style={{ fontSize: 40 }}>🚌</Text>
          </View>
          <Text style={styles.title}>UniRoute</Text>
          <Text style={styles.subtitle}>
            Select your role to view campus bus schedules, report delays, or manage routes.
          </Text>
        </View>

        {/* Role Cards Container */}
        <View style={styles.cardsContainer}>
          
          {/* Student Card */}
          <TouchableOpacity style={styles.card} onPress={() => navigate('Login')}>
            <View style={styles.iconWrapper}>
              <Text style={styles.cardIcon}>🎓</Text>
            </View>
            <View style={styles.cardTextContainer}>
              <View style={styles.cardHeaderRow}>
                <Text style={styles.cardTitle}>Student</Text>
                <Text style={styles.cardTag}>Sign up / Login</Text>
              </View>
              <Text style={styles.cardDesc}>View bus routes, stop timings, and official notices.</Text>
            </View>
            <Text style={styles.arrowIcon}>→</Text>
          </TouchableOpacity>

          {/* Driver Card */}
          <TouchableOpacity style={styles.card} onPress={() => navigate('DriverHome')}>
            <View style={styles.iconWrapper}>
              <Text style={styles.cardIcon}>🚍</Text>
            </View>
            <View style={styles.cardTextContainer}>
              <View style={styles.cardHeaderRow}>
                <Text style={styles.cardTitle}>Driver</Text>
                <Text style={styles.cardTag}>Staff Login</Text>
              </View>
              <Text style={styles.cardDesc}>Check your assigned route and report delays or bus faults.</Text>
            </View>
            <Text style={styles.arrowIcon}>→</Text>
          </TouchableOpacity>

          {/* Admin Card */}
          <TouchableOpacity style={styles.card} onPress={() => navigate('AdminHome')}>
            <View style={styles.iconWrapper}>
              <Text style={styles.cardIcon}>🛡️</Text>
            </View>
            <View style={styles.cardTextContainer}>
              <View style={styles.cardHeaderRow}>
                <Text style={styles.cardTitle}>Administrator</Text>
                <Text style={styles.cardTag}>Staff Login</Text>
              </View>
              <Text style={styles.cardDesc}>Approve pending reports, post notices, and manage routes.</Text>
            </View>
            <Text style={styles.arrowIcon}>→</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>UniRoute · PUCIT Campus Bus Information App</Text>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: COLORS.background 
  },
  
  // Top Bar Styles
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#F4F7F6', // Very light grey/white for top bar
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  topBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniLogo: {
    backgroundColor: COLORS.primary,
    padding: 6,
    borderRadius: 8,
    marginRight: 10,
  },
  topBarTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  topBarRight: {
    fontSize: 12,
    color: COLORS.textLight,
    fontWeight: '500',
  },

  // Scroll Content
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 40,
  },

  // Header Styles
  header: { 
    alignItems: 'center', 
    marginBottom: 40 
  },
  logoContainer: {
    width: 80, 
    height: 80, 
    backgroundColor: COLORS.primary, 
    borderRadius: 20,
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 16,
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.15, 
    shadowRadius: 10, 
    elevation: 5,
  },
  title: { 
    fontSize: 32, 
    fontWeight: '800', 
    color: COLORS.primary, 
    marginBottom: 8,
  },
  subtitle: { 
    fontSize: 15, 
    color: COLORS.textLight, 
    textAlign: 'center',
    maxWidth: '80%',
    lineHeight: 22,
  },

  // Cards Container
  cardsContainer: { 
    width: '100%',
    maxWidth: 600, // Keeps it looking good on large laptop screens
    alignSelf: 'center',
  },

  // Individual Card Styles
  card: {
    flexDirection: 'row', 
    backgroundColor: '#F4F7F6', // Off-white card background like your image
    paddingVertical: 18,
    paddingHorizontal: 20, 
    borderRadius: 12,
    marginBottom: 16, 
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.05, 
    shadowRadius: 5, 
    elevation: 2,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardIcon: { 
    fontSize: 18, 
  },
  cardTextContainer: { 
    flex: 1 
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  cardTitle: { 
    fontSize: 16, 
    fontWeight: '700', 
    color: COLORS.primary, 
    marginRight: 10,
  },
  cardTag: {
    fontSize: 10,
    color: COLORS.textLight,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  cardDesc: { 
    fontSize: 13, 
    color: COLORS.textLight, 
    lineHeight: 18 
  },
  arrowIcon: {
    fontSize: 18,
    color: COLORS.primary,
    marginLeft: 10,
  },

  // Footer Styles
  footer: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: COLORS.textLight,
    fontWeight: '500',
  }
});