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

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    password: '',
    confirmPassword: '',
    role: 'buyer' as Role
  });
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const { colors } = useTheme();
  const { t } = useLanguage();

  const validateForm = () => {
    if (!formData.name.trim()) {
      Alert.alert(t('error'), t('requiredField') + ': ' + t('name'));
      return false;
    }
    
    if (!formData.email.trim() || !formData.email.includes('@')) {
      Alert.alert(t('error'), t('invalidEmail'));
      return false;
    }
    
    if (formData.password.length < 6) {
      Alert.alert(t('error'), t('passwordTooShort'));
      return false;
    }
    
    if (formData.password !== formData.confirmPassword) {
      Alert.alert(t('error'), t('passwordsDoNotMatch'));
      return false;
    }
    
    return true;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const success = await register({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        password: formData.password,
        role: formData.role
      });
      
      if (success) {
        Alert.alert(t('success'), t('registerSuccess'));
        router.replace('/');
      } else {
        Alert.alert(t('error'), t('registerError'));
      }
    } catch (error) {
      Alert.alert(t('error'), t('registerError'));
    } finally {
      setLoading(false);
    }
  };

  const updateFormData = (key: string, value: string | Role) => {
    setFormData(prev => ({ ...prev, [key]: value }));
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
              {t('register')}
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
                  formData.role === 'buyer' && { backgroundColor: colors.primary }
                ]}
                onPress={() => updateFormData('role', 'buyer')}
              >
                <Text style={[
                  styles.roleText,
                  { color: formData.role === 'buyer' ? '#FFFFFF' : colors.text }
                ]}>
                  {t('buyer')}
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[
                  styles.roleButton,
                  { borderColor: colors.border },
                  formData.role === 'farmer' && { backgroundColor: colors.primary }
                ]}
                onPress={() => updateFormData('role', 'farmer')}
              >
                <Text style={[
                  styles.roleText,
                  { color: formData.role === 'farmer' ? '#FFFFFF' : colors.text }
                ]}>
                  {t('farmer')}
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={[styles.label, { color: colors.text }]}>{t('name')}</Text>
            <TextInput
              style={[styles.input, { borderColor: colors.border, color: colors.text }]}
              value={formData.name}
              onChangeText={(value) => updateFormData('name', value)}
              placeholder={t('name')}
              placeholderTextColor={colors.textSecondary}
            />

            <Text style={[styles.label, { color: colors.text }]}>{t('email')}</Text>
            <TextInput
              style={[styles.input, { borderColor: colors.border, color: colors.text }]}
              value={formData.email}
              onChangeText={(value) => updateFormData('email', value)}
              placeholder={t('email')}
              placeholderTextColor={colors.textSecondary}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={[styles.label, { color: colors.text }]}>{t('phone')}</Text>
            <TextInput
              style={[styles.input, { borderColor: colors.border, color: colors.text }]}
              value={formData.phone}
              onChangeText={(value) => updateFormData('phone', value)}
              placeholder={t('phone')}
              placeholderTextColor={colors.textSecondary}
              keyboardType="phone-pad"
            />

            <Text style={[styles.label, { color: colors.text }]}>{t('address')}</Text>
            <TextInput
              style={[styles.input, { borderColor: colors.border, color: colors.text }]}
              value={formData.address}
              onChangeText={(value) => updateFormData('address', value)}
              placeholder={t('address')}
              placeholderTextColor={colors.textSecondary}
              multiline
              numberOfLines={2}
            />

            <Text style={[styles.label, { color: colors.text }]}>{t('password')}</Text>
            <TextInput
              style={[styles.input, { borderColor: colors.border, color: colors.text }]}
              value={formData.password}
              onChangeText={(value) => updateFormData('password', value)}
              placeholder={t('password')}
              placeholderTextColor={colors.textSecondary}
              secureTextEntry
            />

            <Text style={[styles.label, { color: colors.text }]}>{t('confirmPassword')}</Text>
            <TextInput
              style={[styles.input, { borderColor: colors.border, color: colors.text }]}
              value={formData.confirmPassword}
              onChangeText={(value) => updateFormData('confirmPassword', value)}
              placeholder={t('confirmPassword')}
              placeholderTextColor={colors.textSecondary}
              secureTextEntry
            />

            <TouchableOpacity
              style={[styles.button, { backgroundColor: colors.primary }]}
              onPress={handleRegister}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading ? t('loading') : t('registerButton')}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.linkButton}
              onPress={() => router.back()}
            >
              <Text style={[styles.linkText, { color: colors.primary }]}>
                {t('login')}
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
});

export default Register;