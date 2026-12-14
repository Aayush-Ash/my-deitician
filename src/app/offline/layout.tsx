import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Offline · Connection Paused',
  description: 'You appear to be offline. Reconnect to view live Nutrition by Lovneet content.',
  robots: { index: false, follow: false },
};

export default function OfflineLayout({ children }: { children: React.ReactNode }) {
  return children;
}
