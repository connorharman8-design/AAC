import { CATEGORY_COLORS } from './colors';

export interface CoreWord {
  id: string;
  label: string;
  color: string;
  emoji?: string;
}

export const CORE_WORDS_ROW1: CoreWord[] = [
  { id: 'cw-i', label: 'I', color: CATEGORY_COLORS.yellow, emoji: '👤' },
  { id: 'cw-you', label: 'You', color: CATEGORY_COLORS.yellow, emoji: '👉' },
  { id: 'cw-it', label: 'It', color: CATEGORY_COLORS.yellow, emoji: '📦' },
  { id: 'cw-want', label: 'Want', color: CATEGORY_COLORS.blue, emoji: '🙏' },
  { id: 'cw-need', label: 'Need', color: CATEGORY_COLORS.blue, emoji: '❗' },
  { id: 'cw-like', label: 'Like', color: CATEGORY_COLORS.blue, emoji: '👍' },
  { id: 'cw-go', label: 'Go', color: CATEGORY_COLORS.blue, emoji: '➡️' },
  { id: 'cw-stop', label: 'Stop', color: CATEGORY_COLORS.red, emoji: '✋' },
];

export const CORE_WORDS_ROW2: CoreWord[] = [
  { id: 'cw-help', label: 'Help', color: CATEGORY_COLORS.orange, emoji: '🆘' },
  { id: 'cw-more', label: 'More', color: CATEGORY_COLORS.brown, emoji: '➕' },
  { id: 'cw-alldone', label: 'All done', color: CATEGORY_COLORS.green, emoji: '✅' },
  { id: 'cw-turn', label: 'Turn', color: CATEGORY_COLORS.blue, emoji: '🔄' },
  { id: 'cw-put', label: 'Put', color: CATEGORY_COLORS.blue, emoji: '📥' },
  { id: 'cw-get', label: 'Get', color: CATEGORY_COLORS.blue, emoji: '🤚' },
  { id: 'cw-make', label: 'Make', color: CATEGORY_COLORS.blue, emoji: '🔧' },
  { id: 'cw-play', label: 'Play', color: CATEGORY_COLORS.purple, emoji: '🎮' },
];

export const SIDE_WORDS: CoreWord[] = [
  { id: 'sw-yes', label: 'Yes', color: CATEGORY_COLORS.green, emoji: '✅' },
  { id: 'sw-no', label: 'No', color: CATEGORY_COLORS.red, emoji: '❌' },
  { id: 'sw-help', label: 'Help', color: CATEGORY_COLORS.orange, emoji: '🆘' },
  { id: 'sw-wait', label: 'Wait', color: CATEGORY_COLORS.gray, emoji: '⏳' },
];

export const ALL_CORE_WORDS: CoreWord[] = [
  ...CORE_WORDS_ROW1,
  ...CORE_WORDS_ROW2,
  ...SIDE_WORDS,
];
