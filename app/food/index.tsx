import React from 'react';
import { CategoryPage } from '../../components/CategoryPage';
import { FOOD_BUTTONS } from '../../data/categories/food';
import { CATEGORY_COLORS } from '../../data/colors';

export default function FoodScreen() {
  return (
    <CategoryPage
      categoryId="food"
      staticButtons={FOOD_BUTTONS}
      themeColor={CATEGORY_COLORS.orange}
    />
  );
}
