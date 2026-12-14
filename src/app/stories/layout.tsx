import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Client Stories & Clinical Transformations',
  description:
    'Real stories from clients and well-known voices across weight management, diabetes, thyroid, PCOS recovery, and everyday family nourishment with Lovneet Batra.',
  alternates: { canonical: '/stories' },
  openGraph: {
    title: 'Client Stories · Nutrition by Lovneet',
    description:
      'Real outcomes built with Indian home food, clinical blood-report tracking, and personal support.',
    url: '/stories',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Client Stories · Nutrition by Lovneet',
    description:
      'Verified client transformations across metabolic, hormonal, and family nutrition.',
  },
};

export default function StoriesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
