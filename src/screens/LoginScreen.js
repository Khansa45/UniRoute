import React from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Your Custom Color Palette
const COLORS = {
  silver: '#C0C5C5',
  rosewood: '#3a6872',
  reddishBrown: '#345f68',
  darkSlateGrey: '#3a6872',
  white: '#FFFFFF',
  lightSilver: '#E8EAEA' // A slightly lighter silver for backgrounds
};

export default function LoginScreen({ navigation }) {
  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.innerContainer}>
        
        {/* Logo and Header */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Ionicons name="bus" size={50} color={COLORS.white} />
          </View>
          <Text style={styles.title}>UniRoute</Text>
          <Text style={styles.subtitle}>Campus Bus Information App</Text>
        </View>

        {/* Form Container */}
        <View style={styles.formContainer}>
          
          {/* Email Input */}
          <View style={styles.inputContainer}>
            <Ionicons name="mail-outline" size={20} color={COLORS.darkSlateGrey} style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="University Email" 
              placeholderTextColor="#888"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Password Input */}
          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" size={20} color={COLORS.darkSlateGrey} style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="Password" 
              placeholderTextColor="#888"
              secureTextEntry 
            />
          </View>

          {/* Login Button */}
          <TouchableOpacity 
            style={styles.button} 
            onPress={() => alert('Login button clicked!')}
          >
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>

          {/* Register Link */}
          <TouchableOpacity style={styles.registerLink} onPress={() => alert('Go to Register')}>
            <Text style={styles.registerText}>New student? <Text style={styles.registerTextBold}>Register here</Text></Text>
          </TouchableOpacity>

        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.silver, // Silver background
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoContainer: {
    width: 90,
    height: 90,
    backgroundColor: COLORS.darkSlateGrey, // Dark Slate Grey logo background
    borderRadius: 25, // Squircle look
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 6,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.darkSlateGrey,
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.reddishBrown, // Using your brown for a nice sub-heading
    fontWeight: '600',
  },
  formContainer: {
    backgroundColor: COLORS.white,
    padding: 24,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightSilver,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    marginBottom: 16,
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
    color: COLORS.darkSlateGrey,
  },
  button: {
    backgroundColor: COLORS.darkSlateGrey, // Dark Slate Grey button
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  registerLink: {
    marginTop: 20,
    alignItems: 'center',
  },
  registerText: {
    color: '#6B7280',
    fontSize: 14,
  },
  registerTextBold: {
    color: COLORS.rosewood, // Rosewood accent for the link
    fontWeight: 'bold',
  }
});