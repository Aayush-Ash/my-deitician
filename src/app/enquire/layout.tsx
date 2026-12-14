import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Request a Consultation · Book with Lovneet’s Care Team',
  description:
    'Request an online one-on-one nutrition consultation with Lovneet Batra and team. Consultations available via email or WhatsApp across India and worldwide.',
  alternates: { canonical: '/enquire' },
  openGraph: {
    title: 'Request a Consultation · Nutrition by Lovneet',
    description:
      'Share what you are dealing with and hear back from Lovneet’s care team within one working day.',
    url: '/enquire',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Request a Consultation · Nutrition by Lovneet',
    description:
      'Book an online clinical nutrition consultation across India & worldwide.',
  },
};

export default function EnquireLayout({ children }: { children: React.ReactNode }) {
  return children;
}
