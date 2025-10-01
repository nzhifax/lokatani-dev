import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '../src/contexts/AuthContext';
import { useTheme } from '../src/contexts/ThemeContext';

export default function Index() {
  const { isAuthenticated } = useAuth();
  const { colors } = useTheme();

  useEffect(() => {
    // Small delay to ensure contexts are loaded
    const timer = setTimeout(() => {
      console.log('Index: isAuthenticated =', isAuthenticated);
      if (isAuthenticated) {
        console.log('Index: Navigating to tabs');
        router.replace('/(tabs)');
      } else {
        console.log('Index: Navigating to login');
        router.replace('/(auth)/login');
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [isAuthenticated]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
