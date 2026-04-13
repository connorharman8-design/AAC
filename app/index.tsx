import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { SentenceBar } from '../components/SentenceBar';
import { CategoryButton } from '../components/CategoryButton';
import { WordButton } from '../components/WordButton';
import { CORE_WORDS_ROW1, CORE_WORDS_ROW2, SIDE_WORDS } from '../data/coreWords';
import { CATEGORIES } from '../data/categories';
import { useSettings } from '../context/SettingsContext';

export default function HomeScreen() {
  const { width, height } = useWindowDimensions();
  const { settings } = useSettings();

  const isDark = settings.theme === 'dark';
  const isHighContrast = settings.theme === 'high-contrast';
  const bgColor = isHighContrast ? '#000' : isDark ? '#0F1923' : '#E8ECF0';
  const statusStyle = isHighContrast || isDark ? 'light' : 'dark';

  // Layout calculations
  const SENTENCE_BAR_H = 56;
  const CAT_ROW_H = 80;
  const SIDE_W = 76;
  const PADDING = 6;

  // Content area = full height minus sentence bar and category row
  const contentH = height - SENTENCE_BAR_H - CAT_ROW_H;
  // Grid area = content area minus padding, side strip width
  const gridW = width - SIDE_W - PADDING * 2;

  // 8 columns, 2 rows
  const COLS = 8;
  const ROWS = 2;
  const buttonW = Math.floor((gridW - COLS * 6) / COLS);
  const buttonH = Math.floor((contentH - ROWS * 6 - PADDING * 2) / ROWS);
  const buttonSize = Math.min(buttonW, buttonH, 140);

  // Side button size
  const sideButtonH = Math.floor((contentH - SIDE_WORDS.length * 6 - PADDING * 2) / SIDE_WORDS.length);
  const sideSize = Math.min(sideButtonH, 120);

  // Category button sizing
  const catButtonW = Math.floor((width - CATEGORIES.length * 6 - PADDING * 2) / CATEGORIES.length);
  const catSize = Math.min(catButtonW, 100);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: bgColor }]} edges={['top', 'bottom', 'left', 'right']}>
      <StatusBar style={statusStyle} />

      {/* Sentence bar */}
      <SentenceBar />

      {/* Main content area */}
      <View style={[styles.contentArea, { backgroundColor: bgColor }]}>
        {/* Core word grid */}
        <View style={styles.coreGrid}>
          {/* Row 1 */}
          <View style={styles.row}>
            {CORE_WORDS_ROW1.map((word) => (
              <WordButton key={word.id} button={word} size={buttonSize} />
            ))}
          </View>
          {/* Row 2 */}
          <View style={styles.row}>
            {CORE_WORDS_ROW2.map((word) => (
              <WordButton key={word.id} button={word} size={buttonSize} />
            ))}
          </View>
        </View>

        {/* Side strip */}
        <View style={[styles.sideStrip, { width: SIDE_W }]}>
          {SIDE_WORDS.map((word) => (
            <WordButton key={word.id} button={word} size={sideSize} />
          ))}
        </View>
      </View>

      {/* Category navigation row */}
      <View style={[styles.categoryRow, { height: CAT_ROW_H, backgroundColor: isDark ? '#1A1A2E' : '#1E3A5F' }]}>
        {CATEGORIES.map((cat) => (
          <CategoryButton key={cat.id} category={cat} size={catSize} />
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  contentArea: {
    flex: 1,
    flexDirection: 'row',
    padding: 6,
  },
  coreGrid: {
    flex: 1,
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 3,
  },
  sideStrip: {
    flexDirection: 'column',
    justifyContent: 'center',
    paddingLeft: 2,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
});
