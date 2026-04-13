import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Category } from '../data/types';
import { getTextColor } from '../data/colors';
import { useSettings } from '../context/SettingsContext';

interface CategoryButtonProps {
  category: Category;
  size?: number;
}

export function CategoryButton({ category, size }: CategoryButtonProps) {
  const router = useRouter();
  const { settings } = useSettings();

  const textSizeMultiplier =
    settings.textSize === 'extra-large' ? 1.35 : settings.textSize === 'large' ? 1.15 : 1;

  const isHighContrast = settings.theme === 'high-contrast';
  const bgColor = isHighContrast ? '#000' : category.color;
  const textColor = isHighContrast ? '#FFFF00' : getTextColor(category.color);

  const btnSize = size ?? 0;
  const emojiSize = btnSize > 0 ? Math.max(18, btnSize * 0.38) : 26;
  const labelSize = btnSize > 0 ? Math.max(9, btnSize * 0.15) : 12;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: bgColor,
          borderColor: isHighContrast ? '#FFFF00' : 'transparent',
          borderWidth: isHighContrast ? 2 : 0,
          ...(btnSize > 0 ? { width: btnSize, height: btnSize } : {}),
        },
      ]}
      onPress={() => router.push(category.route as any)}
      accessible
      accessibilityLabel={`Open ${category.label} page`}
      accessibilityRole="button"
      activeOpacity={0.75}
    >
      <Text style={[styles.emoji, { fontSize: emojiSize * textSizeMultiplier }]}>
        {category.emoji}
      </Text>
      <Text
        style={[styles.label, { color: textColor, fontSize: labelSize * textSizeMultiplier }]}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {category.label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    margin: 3,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 48,
    minHeight: 48,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  emoji: {
    marginBottom: 2,
    textAlign: 'center',
  },
  label: {
    fontWeight: '700',
    textAlign: 'center',
  },
});
