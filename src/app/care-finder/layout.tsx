import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Care Finder — Find Your Personalized Program in 3 Taps',
  description:
    'Answer 3 quick taps about your goal, food style, and challenge to discover your ideal nutrition program and prefill your consultation enquiry.',
  alternates: {
    canonical: '/care-finder',
  },
  openGraph: {
    title: 'Care Finder | Nutrition by Lovneet',
    description: '3 quick taps to find your personalized wellness plan.',
    url: '/care-finder',
  },
};

export default function CareFinderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
