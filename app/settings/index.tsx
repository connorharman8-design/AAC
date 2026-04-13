import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { SentenceBar } from '../../components/SentenceBar';
import { HomeButton } from '../../components/HomeButton';
import { useSettings } from '../../context/SettingsContext';
import { resetCustomButtons } from '../../services/storage';
import { AppSettings } from '../../data/types';

// Simple inline slider replacement since @react-native-community/slider may not be installed
function SimpleSlider({
  value,
  minimumValue,
  maximumValue,
  step,
  onValueChange,
  label,
}: {
  value: number;
  minimumValue: number;
  maximumValue: number;
  step: number;
  onValueChange: (v: number) => void;
  label: string;
}) {
  const steps = Math.round((maximumValue - minimumValue) / step);
  const currentStep = Math.round((value - minimumValue) / step);

  return (
    <View style={sliderStyles.container}>
      <Text style={sliderStyles.valueText}>
        {label}: {value.toFixed(1)}
      </Text>
      <View style={sliderStyles.track}>
        {Array.from({ length: steps + 1 }).map((_, i) => (
          <TouchableOpacity
            key={i}
            style={[
              sliderStyles.step,
              i <= currentStep && sliderStyles.stepActive,
            ]}
            onPress={() => onValueChange(minimumValue + i * step)}
            accessible
            accessibilityLabel={`Set ${label} to ${(minimumValue + i * step).toFixed(1)}`}
          />
        ))}
      </View>
    </View>
  );
}

const sliderStyles = StyleSheet.create({
  container: { marginBottom: 8 },
  valueText: { fontSize: 13, color: '#555', marginBottom: 4, fontWeight: '600' },
  track: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  step: {
    flex: 1,
    height: 36,
    borderRadius: 6,
    backgroundColor: '#DDD',
  },
  stepActive: {
    backgroundColor: '#4A90D9',
  },
});

type GridSize = AppSettings['gridSize'];
type Theme = AppSettings['theme'];
type TextSize = AppSettings['textSize'];

export default function SettingsScreen() {
  const { settings, updateSettings } = useSettings();
  const isDark = settings.theme === 'dark';
  const isHighContrast = settings.theme === 'high-contrast';

  const bgColor = isHighContrast ? '#000' : isDark ? '#0F1923' : '#F0F2F5';
  const cardBg = isHighContrast ? '#111' : isDark ? '#1A1A2E' : '#FFF';
  const textColor = isHighContrast ? '#FFFF00' : isDark ? '#FFF' : '#1A1A2E';
  const subTextColor = isHighContrast ? '#FFFF00' : isDark ? '#AAA' : '#666';

  const handleResetCustomButtons = () => {
    Alert.alert(
      'Reset Custom Buttons',
      'This will delete all custom buttons you have created. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await resetCustomButtons();
            Alert.alert('Done', 'All custom buttons have been removed.');
          },
        },
      ]
    );
  };

  const GRID_SIZES: GridSize[] = ['4x5', '5x6', '6x9'];
  const THEMES: { value: Theme; label: string }[] = [
    { value: 'light', label: '☀️ Light' },
    { value: 'dark', label: '🌙 Dark' },
    { value: 'high-contrast', label: '⚡ High Contrast' },
  ];
  const TEXT_SIZES: { value: TextSize; label: string }[] = [
    { value: 'normal', label: 'Normal' },
    { value: 'large', label: 'Large' },
    { value: 'extra-large', label: 'Extra Large' },
  ];

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: bgColor }]} edges={['top', 'bottom', 'left', 'right']}>
      <StatusBar style={isHighContrast || isDark ? 'light' : 'dark'} />
      <SentenceBar />

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.pageTitle, { color: textColor }]}>⚙️ Settings</Text>

        {/* Speech */}
        <View style={[styles.card, { backgroundColor: cardBg }]}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Speech</Text>

          <SimpleSlider
            label="Rate"
            value={settings.speechRate}
            minimumValue={0.3}
            maximumValue={1.5}
            step={0.1}
            onValueChange={(v) => updateSettings({ speechRate: v })}
          />
          <SimpleSlider
            label="Pitch"
            value={settings.speechPitch}
            minimumValue={0.5}
            maximumValue={2.0}
            step={0.1}
            onValueChange={(v) => updateSettings({ speechPitch: v })}
          />
          <SimpleSlider
            label="Volume"
            value={settings.speechVolume}
            minimumValue={0.1}
            maximumValue={1.0}
            step={0.1}
            onValueChange={(v) => updateSettings({ speechVolume: v })}
          />
        </View>

        {/* Display */}
        <View style={[styles.card, { backgroundColor: cardBg }]}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Display</Text>

          <Text style={[styles.fieldLabel, { color: subTextColor }]}>Theme</Text>
          <View style={styles.chipRow}>
            {THEMES.map(({ value, label }) => (
              <TouchableOpacity
                key={value}
                style={[
                  styles.chip,
                  settings.theme === value && styles.chipActive,
                ]}
                onPress={() => updateSettings({ theme: value })}
                accessible
                accessibilityLabel={`Theme: ${label}`}
              >
                <Text style={[styles.chipText, settings.theme === value && styles.chipTextActive]}>
                  {label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={[styles.fieldLabel, { color: subTextColor }]}>Text Size</Text>
          <View style={styles.chipRow}>
            {TEXT_SIZES.map(({ value, label }) => (
              <TouchableOpacity
                key={value}
                style={[
                  styles.chip,
                  settings.textSize === value && styles.chipActive,
                ]}
                onPress={() => updateSettings({ textSize: value })}
                accessible
                accessibilityLabel={`Text size: ${label}`}
              >
                <Text style={[styles.chipText, settings.textSize === value && styles.chipTextActive]}>
                  {label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={[styles.fieldLabel, { color: subTextColor }]}>Grid Size</Text>
          <View style={styles.chipRow}>
            {GRID_SIZES.map((size) => (
              <TouchableOpacity
                key={size}
                style={[
                  styles.chip,
                  settings.gridSize === size && styles.chipActive,
                ]}
                onPress={() => updateSettings({ gridSize: size })}
                accessible
                accessibilityLabel={`Grid size: ${size}`}
              >
                <Text style={[styles.chipText, settings.gridSize === size && styles.chipTextActive]}>
                  {size}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Data */}
        <View style={[styles.card, { backgroundColor: cardBg }]}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Data</Text>
          <TouchableOpacity
            style={styles.dangerBtn}
            onPress={handleResetCustomButtons}
            accessible
            accessibilityLabel="Reset all custom buttons"
            accessibilityRole="button"
          >
            <Text style={styles.dangerBtnText}>🗑️ Reset Custom Buttons</Text>
          </TouchableOpacity>
        </View>

        {/* About */}
        <View style={[styles.card, { backgroundColor: cardBg }]}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>About</Text>
          <Text style={[styles.aboutText, { color: subTextColor }]}>
            AAC App — Augmentative and Alternative Communication
          </Text>
          <Text style={[styles.aboutText, { color: subTextColor }]}>
            Version 1.0.0
          </Text>
          <Text style={[styles.aboutText, { color: subTextColor }]}>
            Designed for children and individuals who benefit from AAC.
            All data stays on your device — no internet required, no ads, no tracking.
          </Text>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { backgroundColor: bgColor }]}>
        <HomeButton />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { padding: 12, paddingBottom: 16 },
  pageTitle: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 12,
    textAlign: 'center',
  },
  card: {
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 12,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 6,
    marginTop: 10,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 4,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#CCC',
  },
  chipActive: {
    backgroundColor: '#4A90D9',
    borderColor: '#4A90D9',
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
  },
  chipTextActive: {
    color: '#FFF',
  },
  dangerBtn: {
    height: 48,
    borderRadius: 10,
    backgroundColor: '#E74C3C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dangerBtnText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 15,
  },
  aboutText: {
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 6,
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
