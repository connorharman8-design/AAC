import React, { useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  useWindowDimensions,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { MORE_BUTTONS } from '../../data/categories/more';
import { AACButton } from '../../data/types';
import { CATEGORY_COLORS } from '../../data/colors';
import { SentenceBar } from '../../components/SentenceBar';
import { WordButton } from '../../components/WordButton';
import { HomeButton } from '../../components/HomeButton';
import { AddButtonSlot } from '../../components/AddButtonSlot';
import { CustomButtonModal } from '../../components/CustomButtonModal';
import { useCustomButtons } from '../../hooks/useCustomButtons';
import { useSettings } from '../../context/SettingsContext';

// Settings button navigates to settings page
const SETTINGS_BTN: AACButton = {
  id: 'more-settings-nav',
  label: 'Settings',
  color: CATEGORY_COLORS.gray,
  emoji: '⚙️',
  category: 'more',
};

export default function MoreScreen() {
  const { width, height } = useWindowDimensions();
  const { settings } = useSettings();
  const { customButtons, addOrUpdate, remove } = useCustomButtons('more');
  const router = useRouter();

  const [modalVisible, setModalVisible] = useState(false);
  const [editingButton, setEditingButton] = useState<AACButton | null>(null);

  const isDark = settings.theme === 'dark';
  const isHighContrast = settings.theme === 'high-contrast';
  const bgColor = isHighContrast ? '#000' : isDark ? '#0F1923' : '#F0F2F5';

  const allButtons: (AACButton | { id: '__add__'; isPlaceholder: true })[] = [
    ...MORE_BUTTONS,
    SETTINGS_BTN,
    ...customButtons,
    { id: '__add__', isPlaceholder: true },
  ];

  const cols = width > 600 ? 6 : 4;
  const SENTENCE_BAR_H = 56;
  const BOTTOM_H = 80;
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
      const btn = item as AACButton;
      // Settings button gets a custom onPress
      if (btn.id === 'more-settings-nav') {
        return (
          <WordButton
            button={btn}
            size={buttonSize}
            onPress={() => router.push('/settings')}
          />
        );
      }
      return (
        <WordButton
          button={btn}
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
        defaultCategory="more"
        onSave={addOrUpdate}
        onDelete={remove}
        onClose={() => setModalVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  grid: { flex: 1 },
  gridContent: { padding: 6, paddingBottom: 4 },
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
