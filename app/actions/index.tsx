import React from 'react';
import { CategoryPage } from '../../components/CategoryPage';
import { ACTIONS_BUTTONS } from '../../data/categories/actions';
import { CATEGORY_COLORS } from '../../data/colors';

export default function ActionsScreen() {
  return (
    <CategoryPage
      categoryId="actions"
      staticButtons={ACTIONS_BUTTONS}
      themeColor={CATEGORY_COLORS.blue}
    />
  );
}
