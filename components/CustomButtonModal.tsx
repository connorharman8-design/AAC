import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { AACButton } from '../data/types';
import { CATEGORY_COLORS, CATEGORY_COLOR_VALUES } from '../data/colors';
import { CATEGORIES } from '../data/categories';
function generateId(): string {
  return `custom-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

const COMMON_EMOJIS = [
  '😊','😢','😡','😴','🤒','😨','🤩','😲','🤪','😒',
  '🤕','😋','🥤','🥵','🥶','🤢','😵','😕','😳','😤',
  '👍','👎','✅','❌','❗','🙏','➕','➖','🔄','🚫',
  '🏠','🏫','🌳','🛒','🚽','🛏️','🍳','🛋️','🚗','🚌',
  '🍎','🍌','🍇','🍓','🍊','🥕','🍕','🍔','🥛','💧',
  '🐕','🐱','🐟','👶','👦','👧','👨','👩','👴','👵',
  '🎮','📺','⚽','🎵','📚','🧩','🧸','🎨','✏️','🖍️',
  '🌟','💡','🔥','❄️','🌈','⭐','💧','🌍','🎉','🎁',
];

interface CustomButtonModalProps {
  visible: boolean;
  existingButton?: AACButton | null;
  defaultCategory?: string;
  defaultLabel?: string;
  onSave: (button: AACButton) => void;
  onDelete?: (id: string) => void;
  onClose: () => void;
}

export function CustomButtonModal({
  visible,
  existingButton,
  defaultCategory = 'people',
  defaultLabel = '',
  onSave,
  onDelete,
  onClose,
}: CustomButtonModalProps) {
  const [label, setLabel] = useState('');
  const [color, setColor] = useState(CATEGORY_COLORS.yellow);
  const [category, setCategory] = useState(defaultCategory);
  const [emoji, setEmoji] = useState('⭐');

  useEffect(() => {
    if (existingButton) {
      setLabel(existingButton.label);
      setColor(existingButton.color);
      setCategory(existingButton.category);
      setEmoji(existingButton.emoji ?? '⭐');
    } else {
      setLabel(defaultLabel);
      setColor(CATEGORY_COLORS.yellow);
      setCategory(defaultCategory);
      setEmoji('⭐');
    }
  }, [existingButton, defaultCategory, defaultLabel, visible]);

  const handleSave = () => {
    if (!label.trim()) {
      Alert.alert('Required', 'Please enter a label for the button.');
      return;
    }
    const button: AACButton = {
      id: existingButton?.id ?? generateId(),
      label: label.trim(),
      color,
      emoji,
      category,
      isCustom: true,
    };
    onSave(button);
    onClose();
  };

  const handleDelete = () => {
    if (!existingButton) return;
    Alert.alert('Delete Button', `Delete "${existingButton.label}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          onDelete?.(existingButton.id);
          onClose();
        },
      },
    ]);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      accessible
      accessibilityViewIsModal
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.dialog}>
          <Text style={styles.title}>
            {existingButton ? 'Edit Button' : 'Create Button'}
          </Text>

          {/* Preview */}
          <View style={[styles.preview, { backgroundColor: color }]}>
            <Text style={styles.previewEmoji}>{emoji}</Text>
            <Text style={styles.previewLabel}>{label || 'Label'}</Text>
          </View>

          {/* Label */}
          <Text style={styles.fieldLabel}>Label</Text>
          <TextInput
            style={styles.input}
            value={label}
            onChangeText={setLabel}
            placeholder="Button label…"
            maxLength={30}
            accessible
            accessibilityLabel="Button label"
            returnKeyType="done"
          />

          {/* Emoji picker */}
          <Text style={styles.fieldLabel}>Icon (tap to select)</Text>
          <View style={styles.emojiInputRow}>
            <TextInput
              style={[styles.input, { flex: 1, marginRight: 8 }]}
              value={emoji}
              onChangeText={(t) => setEmoji(t.slice(-2) || t)}
              placeholder="Emoji"
              maxLength={4}
              accessible
              accessibilityLabel="Emoji input"
            />
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.emojiScroll}>
            {COMMON_EMOJIS.map((e) => (
              <TouchableOpacity
                key={e}
                style={[styles.emojiChoice, emoji === e && styles.emojiChoiceSelected]}
                onPress={() => setEmoji(e)}
                accessible
                accessibilityLabel={`Select emoji ${e}`}
              >
                <Text style={styles.emojiChoiceText}>{e}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Color picker */}
          <Text style={styles.fieldLabel}>Color</Text>
          <View style={styles.colorRow}>
            {CATEGORY_COLOR_VALUES.map((c) => (
              <TouchableOpacity
                key={c}
                style={[
                  styles.colorSwatch,
                  { backgroundColor: c },
                  color === c && styles.colorSwatchSelected,
                ]}
                onPress={() => setColor(c)}
                accessible
                accessibilityLabel={`Select color ${c}`}
              />
            ))}
          </View>

          {/* Category picker */}
          <Text style={styles.fieldLabel}>Category Page</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
            {CATEGORIES.filter((c) => c.id !== 'keyboard').map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.catChip,
                  { borderColor: cat.color },
                  category === cat.id && { backgroundColor: cat.color },
                ]}
                onPress={() => setCategory(cat.id)}
                accessible
                accessibilityLabel={`Category: ${cat.label}`}
              >
                <Text style={[styles.catChipText, category === cat.id && { color: '#FFF' }]}>
                  {cat.emoji} {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Actions */}
          <View style={styles.actions}>
            {existingButton && onDelete && (
              <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete} accessible accessibilityRole="button">
                <Text style={styles.deleteBtnText}>Delete</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity style={styles.cancelBtn} onPress={onClose} accessible accessibilityRole="button">
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave} accessible accessibilityRole="button">
              <Text style={styles.saveBtnText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dialog: {
    width: '85%',
    maxWidth: 500,
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 12,
    textAlign: 'center',
  },
  preview: {
    height: 80,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  previewEmoji: {
    fontSize: 28,
    marginBottom: 2,
  },
  previewLabel: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 14,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#555',
    marginBottom: 4,
    marginTop: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    height: 44,
    borderWidth: 1.5,
    borderColor: '#DDD',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 15,
    color: '#1A1A2E',
  },
  emojiInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emojiScroll: {
    marginTop: 6,
    flexGrow: 0,
    height: 44,
  },
  emojiChoice: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 4,
    backgroundColor: '#F5F5F5',
  },
  emojiChoiceSelected: {
    backgroundColor: '#4A90D9',
  },
  emojiChoiceText: {
    fontSize: 20,
  },
  colorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  colorSwatch: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  colorSwatchSelected: {
    borderWidth: 3,
    borderColor: '#1A1A2E',
  },
  catScroll: {
    flexGrow: 0,
    height: 44,
    marginTop: 4,
  },
  catChip: {
    paddingHorizontal: 12,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  catChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#444',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    marginTop: 18,
  },
  deleteBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#E74C3C',
    marginRight: 'auto',
  },
  deleteBtnText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 14,
  },
  cancelBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#EEE',
  },
  cancelBtnText: {
    color: '#555',
    fontWeight: '700',
    fontSize: 14,
  },
  saveBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#4A90D9',
  },
  saveBtnText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 14,
  },
});
