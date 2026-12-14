import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Articles, Free Nutrition Guides & Books',
  description:
    'Read science-backed nutrition articles by Lovneet Batra, download 5 free clinical e-books on Indian kitchen healing, and explore 50 Desi Super Drinks.',
  alternates: { canonical: '/learn' },
  openGraph: {
    title: 'Learn · Articles & Free Guides · Nutrition by Lovneet',
    description:
      'Clinical nutrition insights, free e-books, and evidence-led food guidance from Lovneet Batra.',
    url: '/learn',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Learn · Nutrition by Lovneet',
    description:
      'Articles, 5 free nutrition guides, and Lovneet Batra’s published books.',
  },
};

export default function LearnLayout({ children }: { children: React.ReactNode }) {
  return children;
}
