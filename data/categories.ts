import { CATEGORY_COLORS } from './colors';
import { Category } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'people',
    label: 'People',
    color: CATEGORY_COLORS.yellow,
    emoji: '👥',
    route: '/people',
  },
  {
    id: 'actions',
    label: 'Actions',
    color: CATEGORY_COLORS.blue,
    emoji: '🏃',
    route: '/actions',
  },
  {
    id: 'places',
    label: 'Places',
    color: CATEGORY_COLORS.green,
    emoji: '🏠',
    route: '/places',
  },
  {
    id: 'food',
    label: 'Food',
    color: CATEGORY_COLORS.orange,
    emoji: '🍎',
    route: '/food',
  },
  {
    id: 'toys',
    label: 'Toys',
    color: CATEGORY_COLORS.purple,
    emoji: '🧸',
    route: '/toys',
  },
  {
    id: 'feelings',
    label: 'Feelings',
    color: CATEGORY_COLORS.red,
    emoji: '😊',
    route: '/feelings',
  },
  {
    id: 'descriptions',
    label: 'Describe',
    color: CATEGORY_COLORS.brown,
    emoji: '📝',
    route: '/descriptions',
  },
  {
    id: 'keyboard',
    label: 'Keyboard',
    color: CATEGORY_COLORS.teal,
    emoji: '⌨️',
    route: '/keyboard',
  },
  {
    id: 'more',
    label: 'More',
    color: CATEGORY_COLORS.gray,
    emoji: '⋯',
    route: '/more',
  },
];
