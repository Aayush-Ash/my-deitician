import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Healing Recipes from an Indian Kitchen',
  description:
    'Explore clinician-crafted everyday Indian recipes, desi super drinks, hormone-friendly breakfasts, and gut-calming meals by Lovneet Batra.',
  alternates: { canonical: '/recipes' },
  openGraph: {
    title: 'Healing Recipes · Nutrition by Lovneet',
    description:
      'Practical, home-cooked recipes designed around hormonal balance, gut health, and steady energy.',
    url: '/recipes',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Healing Recipes · Nutrition by Lovneet',
    description:
      'Simple Indian home recipes crafted by clinical nutritionist Lovneet Batra.',
  },
};

export default function RecipesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
