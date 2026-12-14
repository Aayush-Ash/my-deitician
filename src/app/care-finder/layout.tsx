import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Care Finder · Find Your Starting Program',
  description:
    'Answer three quick questions about your health goals, dietary preferences, and stage of life to discover which Nutrition by Lovneet care plan fits you best.',
  alternates: { canonical: '/care-finder' },
  openGraph: {
    title: 'Care Finder · Nutrition by Lovneet',
    description:
      'Find where Lovneet would start based on your health concern, diet preference, and lifestyle.',
    url: '/care-finder',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Care Finder · Nutrition by Lovneet',
    description:
      'Interactive 3-step program finder by Nutrition by Lovneet.',
  },
};

export default function CareFinderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
