import React, { useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  useWindowDimensions,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AACButton } from '../data/types';
import { SentenceBar } from './SentenceBar';
import { WordButton } from './WordButton';
import { HomeButton } from './HomeButton';
import { AddButtonSlot } from './AddButtonSlot';
import { CustomButtonModal } from './CustomButtonModal';
import { useCustomButtons } from '../hooks/useCustomButtons';
import { useSettings } from '../context/SettingsContext';

interface CategoryPageProps {
  categoryId: string;
  staticButtons: AACButton[];
  themeColor: string;
}

export function CategoryPage({ categoryId, staticButtons, themeColor }: CategoryPageProps) {
  const { width, height } = useWindowDimensions();
  const { settings } = useSettings();
  const { customButtons, addOrUpdate, remove } = useCustomButtons(categoryId);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingButton, setEditingButton] = useState<AACButton | null>(null);

  const isDark = settings.theme === 'dark';
  const isHighContrast = settings.theme === 'high-contrast';
  const bgColor = isHighContrast ? '#000' : isDark ? '#0F1923' : '#F0F2F5';

  const allButtons: (AACButton | { id: '__add__'; isPlaceholder: true })[] = [
    ...staticButtons,
    ...customButtons,
    { id: '__add__', isPlaceholder: true },
  ];

  // Determine columns: 6 for landscape-ish, 4 for narrow
  const cols = width > 600 ? 6 : 4;
  // Available height for the grid (minus sentence bar and home button row)
  const SENTENCE_BAR_H = 56;
  const BOTTOM_H = 80;
  const gridHeight = height - SENTENCE_BAR_H - BOTTOM_H;
  const buttonSize = Math.floor((width - cols * 6 - 12) / cols);

  const handleLongPress = useCallback((button: AACButton) => {
    if (button.isCustom) {
      setEditingButton(button);
      setModalVisible(true);
    }
  }, []);

  const handleAddPress = useCallback(() => {
    setEditingButton(null);
    setModalVisible(true);
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: (typeof allButtons)[number] }) => {
      if ('isPlaceholder' in item && item.isPlaceholder) {
        return <AddButtonSlot onPress={handleAddPress} size={buttonSize} />;
      }
      return (
        <WordButton
          button={item as AACButton}
          onLongPress={handleLongPress}
          size={buttonSize}
        />
      );
    },
    [buttonSize, handleAddPress, handleLongPress]
  );

  const keyExtractor = useCallback((item: (typeof allButtons)[number]) => item.id, []);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: bgColor }]} edges={['top', 'bottom', 'left', 'right']}>
      <StatusBar style={isHighContrast || isDark ? 'light' : 'dark'} />
      <SentenceBar />

      <FlatList
        data={allButtons}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        numColumns={cols}
        key={`grid-${cols}`}
        style={styles.grid}
        contentContainerStyle={styles.gridContent}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={Platform.OS === 'android'}
        initialNumToRender={30}
        maxToRenderPerBatch={20}
      />

      <View style={[styles.bottomBar, { backgroundColor: bgColor }]}>
        <HomeButton />
      </View>

      <CustomButtonModal
        visible={modalVisible}
        existingButton={editingButton}
        defaultCategory={categoryId}
        onSave={addOrUpdate}
        onDelete={remove}
        onClose={() => setModalVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  grid: {
    flex: 1,
  },
  gridContent: {
    padding: 6,
    paddingBottom: 4,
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
