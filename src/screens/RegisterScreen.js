import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';

const COLORS = {
  background: '#C5DDDD', 
  primary: '#3a6872',    
  white: '#FFFFFF',
  textDark: '#2C3E50',
  textLight: '#6B7280',
  cardBg: '#F4F7F6',
  border: '#E5E7EB',
};

export default function RegisterScreen({ navigate }) {
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        
        {/* Top Header Bar */}
        <View style={styles.topBar}>
          <View style={styles.topBarLeft}>
            <View style={styles.miniLogo}>
              <Text style={{ fontSize: 14 }}>🚌</Text>
            </View>
            <Text style={styles.topBarTitle}>UniRoute</Text>
          </View>
          <TouchableOpacity style={styles.signOutBtn} onPress={() => navigate('RoleSelection')}>
            <Text style={styles.signOutText}>← Back to Home</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          
          <View style={styles.header}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Register as a Student</Text>
          </View>

          <View style={styles.card}>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Full Name</Text>
              <View style={styles.inputWrapper}>
                <Text style={styles.inputIcon}>👤</Text>
                <TextInput 
                  style={styles.input} 
                  placeholder="Full Name" 
                  placeholderTextColor="#888"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <View style={styles.inputWrapper}>
                <Text style={styles.inputIcon}>✉️</Text>
                <TextInput 
                  style={styles.input} 
                  placeholder="bsef24m013@pucit.edu.pk" 
                  placeholderTextColor="#888"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputWrapper}>
                <Text style={styles.inputIcon}>🔒</Text>
                <TextInput 
                  style={styles.input} 
                  placeholder="••••••••" 
                  placeholderTextColor="#888"
                  secureTextEntry 
                />
              </View>
            </View>

            <TouchableOpacity 
              style={styles.button} 
              onPress={() => navigate('StudentHome')} 
            >
              <Text style={styles.buttonText}>Register</Text>
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.loginLink} onPress={() => navigate('Login')}>
              <Text style={styles.loginText}>Already have an account? <Text style={styles.loginTextBold}>Login</Text></Text>
            </TouchableOpacity>
            
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>UniRoute · Campus Bus Information App</Text>
        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  
  // Top Bar
  topBar: { 
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', 
    paddingHorizontal: 16, paddingVertical: 10, backgroundColor: '#F4F7F6', 
    borderBottomWidth: 1, borderBottomColor: COLORS.border 
  },
  topBarLeft: { flexDirection: 'row', alignItems: 'center' },
  miniLogo: { backgroundColor: COLORS.primary, padding: 5, borderRadius: 6, marginRight: 8 },
  topBarTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.primary },
  signOutBtn: { borderWidth: 1, borderColor: COLORS.border, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6, backgroundColor: COLORS.white },
  signOutText: { fontSize: 12, fontWeight: 'bold', color: COLORS.textDark },

  // Content
  scrollContent: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  header: { alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 4 },
  subtitle: { fontSize: 14, color: COLORS.textLight },

  // Form Card
  card: { 
    backgroundColor: COLORS.cardBg, 
    padding: 24, 
    borderRadius: 12, 
    borderWidth: 1, 
    borderColor: COLORS.border,
    width: '100%',
    maxWidth: 400, // Keeps it looking like a neat form on laptops
    alignSelf: 'center',
  },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 13, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 6 },
  inputWrapper: { 
    flexDirection: 'row', alignItems: 'center', 
    backgroundColor: COLORS.white, 
    borderWidth: 1, borderColor: COLORS.border, 
    borderRadius: 8, paddingHorizontal: 12 
  },
  inputIcon: { fontSize: 16, marginRight: 10 },
  input: { flex: 1, paddingVertical: 12, fontSize: 14, color: COLORS.textDark },
  
  button: { 
    backgroundColor: COLORS.primary, 
    paddingVertical: 12, 
    borderRadius: 8, 
    alignItems: 'center', 
    marginTop: 8 
  },
  buttonText: { color: COLORS.white, fontSize: 15, fontWeight: 'bold' },
  
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: 16 },
  loginLink: { alignItems: 'center' },
  loginText: { color: COLORS.textLight, fontSize: 13 },
  loginTextBold: { color: COLORS.primary, fontWeight: 'bold' },

  // Footer
  footer: { alignItems: 'center', paddingVertical: 12 }, 
  footerText: { fontSize: 12, color: COLORS.textLight, fontWeight: '500' },
});