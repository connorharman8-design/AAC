import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useSettings } from '../context/SettingsContext';

interface KeyboardKeyProps {
  label: string;
  onPress: () => void;
  flex?: number;
  variant?: 'default' | 'action' | 'space' | 'special';
}

export function KeyboardKey({ label, onPress, flex = 1, variant = 'default' }: KeyboardKeyProps) {
  const { settings } = useSettings();
  const isDark = settings.theme === 'dark';
  const isHighContrast = settings.theme === 'high-contrast';

  const bgColor = () => {
    if (isHighContrast) return '#000';
    if (variant === 'action') return '#4A90D9';
    if (variant === 'special') return isDark ? '#3A3A4A' : '#CCC';
    return isDark ? '#2D3A4A' : '#F5F5F5';
  };

  const textColor = () => {
    if (isHighContrast) return '#FFFF00';
    if (variant === 'action') return '#FFF';
    return isDark ? '#FFF' : '#1A1A2E';
  };

  const borderColor = isHighContrast ? '#FFFF00' : isDark ? '#444' : '#DDD';

  return (
    <TouchableOpacity
      style={[
        styles.key,
        {
          flex,
          backgroundColor: bgColor(),
          borderColor,
          borderWidth: isHighContrast ? 2 : 1,
        },
      ]}
      onPress={onPress}
      accessible
      accessibilityLabel={label}
      accessibilityRole="button"
      activeOpacity={0.7}
    >
      <Text style={[styles.keyLabel, { color: textColor() }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  key: {
    height: 52,
    margin: 3,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 48,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  keyLabel: {
    fontSize: 18,
    fontWeight: '600',
  },
});
