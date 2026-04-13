import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useSentence } from '../context/SentenceContext';
import { speakSentence } from '../services/speech';
import { useSettings } from '../context/SettingsContext';

export function SentenceBar() {
  const { words, removeWord, clearSentence, sentenceText } = useSentence();
  const { settings } = useSettings();
  const scrollRef = useRef<ScrollView>(null);

  const handleSpeak = () => {
    if (sentenceText) {
      speakSentence(sentenceText);
    }
  };

  const textSizeMultiplier =
    settings.textSize === 'extra-large' ? 1.4 : settings.textSize === 'large' ? 1.2 : 1;

  const isDark = settings.theme === 'dark';
  const isHighContrast = settings.theme === 'high-contrast';

  const barBg = isHighContrast ? '#000' : isDark ? '#1A1A2E' : '#1E3A5F';
  const wordBg = isHighContrast ? '#FFFF00' : isDark ? '#2D3A4A' : '#2E5F8A';
  const wordText = isHighContrast ? '#000' : '#FFF';
  const placeholderColor = isHighContrast ? '#FFD700' : isDark ? '#6B8CAA' : '#7FA8C9';

  return (
    <View style={[styles.container, { backgroundColor: barBg }]}>
      <TouchableOpacity
        style={styles.speakArea}
        onPress={handleSpeak}
        accessible
        accessibilityLabel={sentenceText ? `Speak: ${sentenceText}` : 'Sentence bar, empty'}
        accessibilityRole="button"
        activeOpacity={0.85}
      >
        {words.length === 0 ? (
          <Text style={[styles.placeholder, { color: placeholderColor, fontSize: 16 * textSizeMultiplier }]}>
            Tap buttons to build a sentence…
          </Text>
        ) : (
          <ScrollView
            ref={scrollRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.wordList}
            onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: false })}
          >
            {words.map((word) => (
              <TouchableOpacity
                key={word.id}
                style={[styles.wordChip, { backgroundColor: wordBg }]}
                onPress={() => removeWord(word.id)}
                accessible
                accessibilityLabel={`Remove word: ${word.label}`}
                accessibilityRole="button"
              >
                <Text style={[styles.wordText, { color: wordText, fontSize: 15 * textSizeMultiplier }]}>
                  {word.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.clearButton}
        onPress={clearSentence}
        accessible
        accessibilityLabel="Clear sentence"
        accessibilityRole="button"
      >
        <Text style={styles.clearText}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  speakArea: {
    flex: 1,
    height: 44,
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  placeholder: {
    fontStyle: 'italic',
  },
  wordList: {
    alignItems: 'center',
    paddingHorizontal: 2,
    gap: 4,
  },
  wordChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    marginRight: 4,
  },
  wordText: {
    fontWeight: '600',
  },
  clearButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 4,
  },
  clearText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
