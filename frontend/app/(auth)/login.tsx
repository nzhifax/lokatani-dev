import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAuth } from '../../src/contexts/AuthContext';
import { useTheme } from '../../src/contexts/ThemeContext';
import { useLanguage } from '../../src/contexts/LanguageContext';

type Role = 'farmer' | 'buyer';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<Role>('buyer');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const { colors } = useTheme();
  const { t } = useLanguage();

  const handleLogin = async () => {
    console.log('handleLogin called');
    console.log('Form data:', { email, password, selectedRole });
    
    if (!email.trim()) {
      console.log('Email validation failed');
      Alert.alert(t('error'), t('requiredField'));
      return;
    }
    
    if (!password.trim() || password.length < 6) {
      console.log('Password validation failed');
      Alert.alert(t('error'), t('passwordTooShort'));
      return;
    }

    console.log('Starting login process...');
    setLoading(true);
    try {
      const success = await login(email, password, selectedRole);
      console.log('Login result:', success);
      if (success) {
        console.log('Login successful, navigating...');
        router.replace('/(tabs)');
      } else {
        console.log('Login failed');
        Alert.alert(t('error'), t('loginError'));
      }
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert(t('error'), t('loginError'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>Lokatani</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              {t('login')}
            </Text>
          </View>

          <View style={styles.form}>
            {/* Role Selection */}
            <Text style={[styles.label, { color: colors.text }]}>{t('role')}</Text>
            <View style={styles.roleContainer}>
              <TouchableOpacity
                style={[
                  styles.roleButton,
                  { borderColor: colors.border },
                  selectedRole === 'buyer' && { backgroundColor: colors.primary }
                ]}
                onPress={() => setSelectedRole('buyer')}
              >
                <Text style={[
                  styles.roleText,
                  { color: selectedRole === 'buyer' ? '#FFFFFF' : colors.text }
                ]}>
                  {t('buyer')}
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[
                  styles.roleButton,
                  { borderColor: colors.border },
                  selectedRole === 'farmer' && { backgroundColor: colors.primary }
                ]}
                onPress={() => setSelectedRole('farmer')}
              >
                <Text style={[
                  styles.roleText,
                  { color: selectedRole === 'farmer' ? '#FFFFFF' : colors.text }
                ]}>
                  {t('farmer')}
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={[styles.label, { color: colors.text }]}>{t('email')}</Text>
            <TextInput
              style={[styles.input, { borderColor: colors.border, color: colors.text }]}
              value={email}
              onChangeText={setEmail}
              placeholder={t('email')}
              placeholderTextColor={colors.textSecondary}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={[styles.label, { color: colors.text }]}>{t('password')}</Text>
            <TextInput
              style={[styles.input, { borderColor: colors.border, color: colors.text }]}
              value={password}
              onChangeText={setPassword}
              placeholder={t('password')}
              placeholderTextColor={colors.textSecondary}
              secureTextEntry
            />

            <TouchableOpacity
              style={[styles.button, { backgroundColor: colors.primary }]}
              onPress={handleLogin}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading ? t('loading') : t('loginButton')}
              </Text>
            </TouchableOpacity>

            {/* Debug info */}
            <View style={styles.debugInfo}>
              <Text style={[styles.debugText, { color: colors.textSecondary }]}>
                Debug: Email={email}, Password={password.length} chars
              </Text>
            </View>

            <TouchableOpacity
              style={styles.linkButton}
              onPress={() => router.push('/(auth)/register')}
            >
              <Text style={[styles.linkText, { color: colors.primary }]}>
                {t('register')}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
  },
  form: {
    width: '100%',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 8,
  },
  roleContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 8,
  },
  roleButton: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  roleText: {
    fontSize: 16,
    fontWeight: '600',
  },
  button: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  linkButton: {
    alignItems: 'center',
    marginTop: 16,
  },
  linkText: {
    fontSize: 16,
    fontWeight: '600',
  },
  debugInfo: {
    marginTop: 16,
    padding: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  debugText: {
    fontSize: 12,
    textAlign: 'center',
  },
});

export default Login;