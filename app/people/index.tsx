import React from 'react';
import { CategoryPage } from '../../components/CategoryPage';
import { PEOPLE_BUTTONS } from '../../data/categories/people';
import { CATEGORY_COLORS } from '../../data/colors';

export default function PeopleScreen() {
  return (
    <CategoryPage
      categoryId="people"
      staticButtons={PEOPLE_BUTTONS}
      themeColor={CATEGORY_COLORS.yellow}
    />
  );
}
