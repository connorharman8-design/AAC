import React from 'react';
import { CategoryPage } from '../../components/CategoryPage';
import { TOYS_BUTTONS } from '../../data/categories/toys';
import { CATEGORY_COLORS } from '../../data/colors';

export default function ToysScreen() {
  return (
    <CategoryPage
      categoryId="toys"
      staticButtons={TOYS_BUTTONS}
      themeColor={CATEGORY_COLORS.purple}
    />
  );
}
