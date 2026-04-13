import React, { useCallback } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';
import { AACButton } from '../data/types';
import { getTextColor } from '../data/colors';
import { speakWord } from '../services/speech';
import { useSentence } from '../context/SentenceContext';
import { useSettings } from '../context/SettingsContext';

interface WordButtonProps {
  button: AACButton;
  onLongPress?: (button: AACButton) => void;
  onPress?: (button: AACButton) => void;
  size?: number;
}

export function WordButton({ button, onLongPress, onPress, size }: WordButtonProps) {
  const { addWord } = useSentence();
  const { settings } = useSettings();

  const textSizeMultiplier =
    settings.textSize === 'extra-large' ? 1.35 : settings.textSize === 'large' ? 1.15 : 1;

  const isHighContrast = settings.theme === 'high-contrast';
  const bgColor = isHighContrast ? '#000' : button.color;
  const borderColor = isHighContrast ? '#FFFF00' : 'transparent';
  const textColor = isHighContrast ? '#FFFF00' : getTextColor(button.color);

  const handlePress = useCallback(() => {
    if (onPress) {
      onPress(button);
      return;
    }
    addWord({ id: button.id, label: button.label });
    speakWord(button.label);
  }, [button, addWord, onPress]);

  const handleLongPress = useCallback(() => {
    onLongPress?.(button);
  }, [button, onLongPress]);

  const btnSize = size ?? 0;
  const emojiSize = btnSize > 0 ? Math.max(18, btnSize * 0.35) : 24;
  const labelSize = btnSize > 0 ? Math.max(9, btnSize * 0.14) : 12;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: bgColor,
          borderColor,
          borderWidth: isHighContrast ? 2 : 0,
          ...(btnSize > 0 ? { width: btnSize, height: btnSize } : {}),
        },
      ]}
      onPress={handlePress}
      onLongPress={handleLongPress}
      delayLongPress={500}
      accessible
      accessibilityLabel={button.label}
      accessibilityRole="button"
      accessibilityHint="Double tap to add to sentence. Long press to edit."
      activeOpacity={0.75}
    >
      {button.emoji ? (
        <Text style={[styles.emoji, { fontSize: emojiSize * textSizeMultiplier }]}>
          {button.emoji}
        </Text>
      ) : null}
      <Text
        style={[styles.label, { color: textColor, fontSize: labelSize * textSizeMultiplier }]}
        numberOfLines={2}
        adjustsFontSizeToFit
      >
        {button.label}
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
    paddingHorizontal: 4,
    paddingVertical: 6,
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
    lineHeight: 14,
  },
});
