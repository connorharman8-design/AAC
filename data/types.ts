export interface AACButton {
  id: string;
  label: string;
  color: string;
  emoji?: string;
  category: string;
  isCustom?: boolean;
  isPlaceholder?: boolean;
}

export interface Category {
  id: string;
  label: string;
  color: string;
  emoji: string;
  route: string;
}

export interface SentenceWord {
  id: string;
  label: string;
}

export interface AppSettings {
  speechRate: number;
  speechPitch: number;
  speechVolume: number;
  gridSize: '4x5' | '5x6' | '6x9';
  theme: 'light' | 'dark' | 'high-contrast';
  textSize: 'normal' | 'large' | 'extra-large';
}

export const DEFAULT_SETTINGS: AppSettings = {
  speechRate: 0.9,
  speechPitch: 1.0,
  speechVolume: 1.0,
  gridSize: '6x9',
  theme: 'light',
  textSize: 'normal',
};
