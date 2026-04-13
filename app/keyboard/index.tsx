import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { SentenceBar } from '../../components/SentenceBar';
import { HomeButton } from '../../components/HomeButton';
import { KeyboardKey } from '../../components/KeyboardKey';
import { CustomButtonModal } from '../../components/CustomButtonModal';
import { useSentence } from '../../context/SentenceContext';
import { useSettings } from '../../context/SettingsContext';
import { speakWord, speakLetter } from '../../services/speech';
import { useCustomButtons } from '../../hooks/useCustomButtons';
import { AACButton } from '../../data/types';
import { CATEGORY_COLORS } from '../../data/colors';

const ROWS_LOWER = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
];

const ROWS_UPPER = ROWS_LOWER.map((row) => row.map((k) => k.toUpperCase()));

const NUMBERS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
const SPECIALS = ['.', ',', '!', '?', "'", '"', '-', '@', '#', '&', '(', ')'];

function generateId(): string {
  return `custom-kb-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export default function KeyboardScreen() {
  const { width } = useWindowDimensions();
  const { addWord } = useSentence();
  const { settings } = useSettings();
  const { addOrUpdate } = useCustomButtons('people'); // default, overridden in modal

  const [word, setWord] = useState('');
  const [isUppercase, setIsUppercase] = useState(false);
  const [speakLetterMode, setSpeakLetterMode] = useState(true);
  const [deviceKeyboardMode, setDeviceKeyboardMode] = useState(false);
  const [saveModalVisible, setSaveModalVisible] = useState(false);

  const textInputRef = useRef<TextInput>(null);

  const isDark = settings.theme === 'dark';
  const isHighContrast = settings.theme === 'high-contrast';
  const bgColor = isHighContrast ? '#000' : isDark ? '#0F1923' : '#F0F2F5';
  const wordDisplayBg = isHighContrast ? '#000' : isDark ? '#1A1A2E' : '#FFF';
  const wordDisplayText = isHighContrast ? '#FFFF00' : isDark ? '#FFF' : '#1A1A2E';

  const handleKeyPress = useCallback(
    (key: string) => {
      setWord((prev) => prev + key);
      if (speakLetterMode) {
        speakLetter(key);
      }
    },
    [speakLetterMode]
  );

  const handleBackspace = useCallback(() => {
    setWord((prev) => prev.slice(0, -1));
  }, []);

  const handleSpace = useCallback(() => {
    setWord((prev) => prev + ' ');
    if (speakLetterMode) {
      speakLetter('space');
    }
  }, [speakLetterMode]);

  const handleAddToSentence = useCallback(() => {
    const trimmed = word.trim();
    if (!trimmed) return;
    const id = `kb-${Date.now()}`;
    addWord({ id, label: trimmed });
    setWord('');
  }, [word, addWord]);

  const handleSpeakWord = useCallback(() => {
    if (word.trim()) {
      speakWord(word.trim());
    }
  }, [word]);

  const handleSaveAsButton = useCallback(() => {
    setSaveModalVisible(true);
  }, []);

  const handleSaveButton = useCallback(
    (button: AACButton) => {
      addOrUpdate(button);
    },
    [addOrUpdate]
  );

  const currentRows = isUppercase ? ROWS_UPPER : ROWS_LOWER;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: bgColor }]} edges={['top', 'bottom', 'left', 'right']}>
      <StatusBar style={isHighContrast || isDark ? 'light' : 'dark'} />
      <SentenceBar />

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Word display */}
        <View style={[styles.wordDisplay, { backgroundColor: wordDisplayBg }]}>
          <Text style={[styles.wordText, { color: wordDisplayText }]} numberOfLines={2}>
            {word || '…'}
          </Text>
        </View>

        {/* Action buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: '#5CB85C' }]}
            onPress={handleSpeakWord}
            accessible
            accessibilityLabel="Speak word"
            accessibilityRole="button"
          >
            <Text style={styles.actionBtnText}>🔊 Speak</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: '#4A90D9' }]}
            onPress={handleAddToSentence}
            accessible
            accessibilityLabel="Add to sentence"
            accessibilityRole="button"
          >
            <Text style={styles.actionBtnText}>➕ Add to Sentence</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: '#9B59B6' }]}
            onPress={handleSaveAsButton}
            accessible
            accessibilityLabel="Save as button"
            accessibilityRole="button"
          >
            <Text style={styles.actionBtnText}>💾 Save as Button</Text>
          </TouchableOpacity>
        </View>

        {/* Toggle row */}
        <View style={styles.toggleRow}>
          <TouchableOpacity
            style={[styles.toggleBtn, speakLetterMode && styles.toggleBtnActive]}
            onPress={() => setSpeakLetterMode((v) => !v)}
            accessible
            accessibilityLabel={`Speak letter mode ${speakLetterMode ? 'on' : 'off'}`}
          >
            <Text style={[styles.toggleBtnText, speakLetterMode && styles.toggleBtnTextActive]}>
              🔊 Speak Letters: {speakLetterMode ? 'ON' : 'OFF'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, isUppercase && styles.toggleBtnActive]}
            onPress={() => setIsUppercase((v) => !v)}
            accessible
            accessibilityLabel={`Caps lock ${isUppercase ? 'on' : 'off'}`}
          >
            <Text style={[styles.toggleBtnText, isUppercase && styles.toggleBtnTextActive]}>
              ⇧ {isUppercase ? 'UPPER' : 'lower'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, deviceKeyboardMode && styles.toggleBtnActive]}
            onPress={() => {
              setDeviceKeyboardMode((v) => !v);
              if (!deviceKeyboardMode) {
                setTimeout(() => textInputRef.current?.focus(), 100);
              }
            }}
            accessible
            accessibilityLabel="Toggle device keyboard"
          >
            <Text style={[styles.toggleBtnText, deviceKeyboardMode && styles.toggleBtnTextActive]}>
              ⌨️ Device Keyboard
            </Text>
          </TouchableOpacity>
        </View>

        {/* Device keyboard TextInput */}
        {deviceKeyboardMode && (
          <TextInput
            ref={textInputRef}
            style={[styles.deviceKeyboardInput, { backgroundColor: wordDisplayBg, color: wordDisplayText }]}
            value={word}
            onChangeText={setWord}
            placeholder="Type here…"
            placeholderTextColor="#888"
            multiline
            autoFocus
            accessible
            accessibilityLabel="Device keyboard text input"
          />
        )}

        {/* Numbers row */}
        <View style={styles.keyRow}>
          {NUMBERS.map((num) => (
            <KeyboardKey key={num} label={num} onPress={() => handleKeyPress(num)} variant="special" />
          ))}
          <KeyboardKey label="⌫" onPress={handleBackspace} variant="special" />
        </View>

        {/* Letter rows */}
        {currentRows.map((row, rowIdx) => (
          <View key={rowIdx} style={styles.keyRow}>
            {row.map((key) => (
              <KeyboardKey key={key} label={key} onPress={() => handleKeyPress(key)} />
            ))}
          </View>
        ))}

        {/* Specials row */}
        <View style={styles.keyRow}>
          {SPECIALS.map((s) => (
            <KeyboardKey key={s} label={s} onPress={() => handleKeyPress(s)} variant="special" />
          ))}
        </View>

        {/* Space bar row */}
        <View style={styles.keyRow}>
          <KeyboardKey label="⌫" onPress={handleBackspace} variant="special" />
          <KeyboardKey label="SPACE" onPress={handleSpace} flex={6} variant="special" />
          <KeyboardKey label="↩" onPress={handleAddToSentence} variant="action" flex={2} />
        </View>
      </ScrollView>

      {/* Bottom bar */}
      <View style={[styles.bottomBar, { backgroundColor: bgColor }]}>
        <HomeButton />
      </View>

      <CustomButtonModal
        visible={saveModalVisible}
        defaultLabel={word.trim()}
        onSave={handleSaveButton}
        onClose={() => setSaveModalVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { padding: 8, paddingBottom: 16 },
  wordDisplay: {
    minHeight: 60,
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  wordText: {
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  actionBtn: {
    flex: 1,
    height: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  actionBtnText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 13,
    textAlign: 'center',
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 8,
  },
  toggleBtn: {
    flex: 1,
    height: 40,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#CCC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  toggleBtnActive: {
    backgroundColor: '#4A90D9',
    borderColor: '#4A90D9',
  },
  toggleBtnText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#555',
  },
  toggleBtnTextActive: {
    color: '#FFF',
  },
  deviceKeyboardInput: {
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 8,
    minHeight: 80,
    borderWidth: 2,
    borderColor: '#4A90D9',
  },
  keyRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 2,
  },
  bottomBar: {
    height: 80,
    paddingHorizontal: 12,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
});
