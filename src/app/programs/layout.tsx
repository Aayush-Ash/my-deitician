import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Programs & Specialised Care Plans',
  description:
    'One-on-one clinical nutrition programs led by Lovneet Batra for weight management, PCOS & thyroid balance, family care, pregnancy, post-illness recovery, and corporate wellness.',
  alternates: { canonical: '/programs' },
  openGraph: {
    title: 'Programs & Care Plans · Nutrition by Lovneet',
    description:
      'Personalised nutrition protocols tailored around your blood reports, daily routine, and home kitchen.',
    url: '/programs',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Programs & Care Plans · Nutrition by Lovneet',
    description:
      'One-on-one clinical nutrition programs led by Lovneet Batra.',
  },
};

export default function ProgramsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
