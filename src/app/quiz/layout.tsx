import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Clinical Nutrition Quiz · Personalised Assessment',
  description:
    'Take the 60-second clinical nutrition assessment to receive a tailored program recommendation and starting nutrient priorities from Nutrition by Lovneet.',
  alternates: { canonical: '/quiz' },
  openGraph: {
    title: 'Clinical Nutrition Quiz · Nutrition by Lovneet',
    description:
      'Match your health symptoms and dietary lifestyle with a personalised clinical nutrition roadmap.',
    url: '/quiz',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Clinical Nutrition Quiz · Nutrition by Lovneet',
    description:
      'Discover your personalised clinical nutrition protocol in 60 seconds.',
  },
};

export default function QuizLayout({ children }: { children: React.ReactNode }) {
  return children;
}
