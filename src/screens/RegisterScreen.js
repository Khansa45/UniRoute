import React from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform 
} from 'react-native';

const COLORS = {
  silver: '#C0C5C5',
  primary: '#3a6872', 
  white: '#FFFFFF',
  lightSilver: '#E8EAEA'
};

export default function RegisterScreen({ navigate }) {
  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.innerContainer}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Register as a Student</Text>

        <View style={styles.formContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputIcon}>👤</Text>
            <TextInput style={styles.input} placeholder="Full Name" placeholderTextColor="#888" />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputIcon}>✉️</Text>
            <TextInput style={styles.input} placeholder="University Email" placeholderTextColor="#888" keyboardType="email-address" autoCapitalize="none" />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputIcon}>🔒</Text>
            <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#888" secureTextEntry />
          </View>

          <TouchableOpacity 
            style={styles.button} 
            onPress={() => navigate('StudentHome')} 
          >
            <Text style={styles.buttonText}>Register</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.loginLink} onPress={() => navigate('Login')}>
            <Text style={styles.loginText}>Already have an account? <Text style={styles.loginTextBold}>Login</Text></Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.silver },
  innerContainer: { flex: 1, justifyContent: 'center', paddingHorizontal: 24 },
  title: { fontSize: 32, fontWeight: '800', color: COLORS.primary, textAlign: 'center', marginBottom: 8 },
  subtitle: { fontSize: 15, color: '#555', textAlign: 'center', marginBottom: 32 },
  formContainer: { backgroundColor: COLORS.white, padding: 24, borderRadius: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 5 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.lightSilver, borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 12, marginBottom: 16, paddingHorizontal: 12 },
  inputIcon: { fontSize: 18, marginRight: 10 },
  input: { flex: 1, paddingVertical: 14, fontSize: 16, color: COLORS.primary },
  button: { backgroundColor: COLORS.primary, paddingVertical: 16, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  buttonText: { color: COLORS.white, fontSize: 16, fontWeight: 'bold', letterSpacing: 1 },
  loginLink: { marginTop: 20, alignItems: 'center' },
  loginText: { color: '#6B7280', fontSize: 14 },
  loginTextBold: { color: COLORS.primary, fontWeight: 'bold' }
});