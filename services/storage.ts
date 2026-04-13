import AsyncStorage from '@react-native-async-storage/async-storage';
import { AACButton, AppSettings, DEFAULT_SETTINGS } from '../data/types';

const KEYS = {
  CUSTOM_BUTTONS: 'aac_custom_buttons',
  SETTINGS: 'aac_settings',
  SENTENCE: 'aac_sentence',
} as const;

// ── Custom Buttons ──────────────────────────────────────────────────────────

export async function loadCustomButtons(): Promise<AACButton[]> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.CUSTOM_BUTTONS);
    if (!raw) return [];
    return JSON.parse(raw) as AACButton[];
  } catch (error) {
    console.warn('loadCustomButtons error:', error);
    return [];
  }
}

export async function saveCustomButton(button: AACButton): Promise<void> {
  try {
    const existing = await loadCustomButtons();
    const idx = existing.findIndex((b) => b.id === button.id);
    if (idx >= 0) {
      existing[idx] = button;
    } else {
      existing.push(button);
    }
    await AsyncStorage.setItem(KEYS.CUSTOM_BUTTONS, JSON.stringify(existing));
  } catch (error) {
    console.warn('saveCustomButton error:', error);
  }
}

export async function deleteCustomButton(id: string): Promise<void> {
  try {
    const existing = await loadCustomButtons();
    const updated = existing.filter((b) => b.id !== id);
    await AsyncStorage.setItem(KEYS.CUSTOM_BUTTONS, JSON.stringify(updated));
  } catch (error) {
    console.warn('deleteCustomButton error:', error);
  }
}

export async function resetCustomButtons(): Promise<void> {
  try {
    await AsyncStorage.removeItem(KEYS.CUSTOM_BUTTONS);
  } catch (error) {
    console.warn('resetCustomButtons error:', error);
  }
}

export async function getCustomButtonsForCategory(category: string): Promise<AACButton[]> {
  const all = await loadCustomButtons();
  return all.filter((b) => b.category === category);
}

// ── Settings ────────────────────────────────────────────────────────────────

export async function loadSettings(): Promise<AppSettings> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.SETTINGS);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } as AppSettings;
  } catch (error) {
    console.warn('loadSettings error:', error);
    return { ...DEFAULT_SETTINGS };
  }
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  } catch (error) {
    console.warn('saveSettings error:', error);
  }
}

export async function resetSettings(): Promise<void> {
  try {
    await AsyncStorage.removeItem(KEYS.SETTINGS);
  } catch (error) {
    console.warn('resetSettings error:', error);
  }
}
