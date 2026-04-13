import React from 'react';
import { CategoryPage } from '../../components/CategoryPage';
import { DESCRIPTIONS_BUTTONS } from '../../data/categories/descriptions';
import { CATEGORY_COLORS } from '../../data/colors';

export default function DescriptionsScreen() {
  return (
    <CategoryPage
      categoryId="descriptions"
      staticButtons={DESCRIPTIONS_BUTTONS}
      themeColor={CATEGORY_COLORS.brown}
    />
  );
}
