import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSettings } from '../context/SettingsContext';

export function HomeButton() {
  const router = useRouter();
  const { settings } = useSettings();
  const isHighContrast = settings.theme === 'high-contrast';

  return (
    <TouchableOpacity
      style={[
        styles.button,
        isHighContrast && styles.highContrastButton,
      ]}
      onPress={() => router.replace('/')}
      accessible
      accessibilityLabel="Go to home page"
      accessibilityRole="button"
    >
      <Text style={[styles.emoji]}>🏠</Text>
      <Text style={[styles.label, isHighContrast && styles.highContrastLabel]}>Home</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 72,
    height: 72,
    backgroundColor: '#1E3A5F',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  highContrastButton: {
    backgroundColor: '#000',
    borderWidth: 3,
    borderColor: '#FFFF00',
  },
  emoji: {
    fontSize: 26,
    marginBottom: 2,
  },
  label: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '700',
  },
  highContrastLabel: {
    color: '#FFFF00',
  },
});
