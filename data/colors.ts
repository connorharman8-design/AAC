export const CATEGORY_COLORS = {
  yellow: '#F5C842',
  blue: '#4A90D9',
  green: '#5CB85C',
  orange: '#F0A500',
  purple: '#9B59B6',
  red: '#E74C3C',
  brown: '#C49A6C',
  gray: '#888888',
  teal: '#17A589',
} as const;

export type CategoryColor = keyof typeof CATEGORY_COLORS;

export const CATEGORY_COLOR_VALUES = Object.values(CATEGORY_COLORS);

export const BUTTON_TEXT_COLOR = '#FFFFFF';
export const BUTTON_TEXT_COLOR_DARK = '#1A1A1A';

export function getTextColor(bgColor: string): string {
  // Simple luminance check
  const hex = bgColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.55 ? BUTTON_TEXT_COLOR_DARK : BUTTON_TEXT_COLOR;
}
