import React from 'react';
import { CategoryPage } from '../../components/CategoryPage';
import { FEELINGS_BUTTONS } from '../../data/categories/feelings';
import { CATEGORY_COLORS } from '../../data/colors';

export default function FeelingsScreen() {
  return (
    <CategoryPage
      categoryId="feelings"
      staticButtons={FEELINGS_BUTTONS}
      themeColor={CATEGORY_COLORS.red}
    />
  );
}
