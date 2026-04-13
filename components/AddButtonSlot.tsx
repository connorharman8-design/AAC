import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useSettings } from '../context/SettingsContext';

interface AddButtonSlotProps {
  onPress: () => void;
  size?: number;
}

export function AddButtonSlot({ onPress, size }: AddButtonSlotProps) {
  const { settings } = useSettings();
  const isHighContrast = settings.theme === 'high-contrast';

  return (
    <TouchableOpacity
      style={[
        styles.button,
        isHighContrast && styles.highContrastButton,
        size ? { width: size, height: size } : {},
      ]}
      onPress={onPress}
      accessible
      accessibilityLabel="Add custom button"
      accessibilityRole="button"
    >
      <Text style={[styles.plus, isHighContrast && styles.highContrastText]}>+</Text>
      <Text style={[styles.label, isHighContrast && styles.highContrastText]}>Add</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    margin: 3,
    minWidth: 48,
    minHeight: 48,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#999',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.04)',
  },
  highContrastButton: {
    borderColor: '#FFFF00',
    backgroundColor: '#000',
  },
  plus: {
    fontSize: 24,
    color: '#888',
    fontWeight: '300',
  },
  label: {
    fontSize: 11,
    color: '#888',
    fontWeight: '600',
  },
  highContrastText: {
    color: '#FFFF00',
  },
});
