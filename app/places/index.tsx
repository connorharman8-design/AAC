import React from 'react';
import { CategoryPage } from '../../components/CategoryPage';
import { PLACES_BUTTONS } from '../../data/categories/places';
import { CATEGORY_COLORS } from '../../data/colors';

export default function PlacesScreen() {
  return (
    <CategoryPage
      categoryId="places"
      staticButtons={PLACES_BUTTONS}
      themeColor={CATEGORY_COLORS.green}
    />
  );
}
