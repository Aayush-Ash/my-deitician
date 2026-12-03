import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Learn — Journal Articles, 5 Free eBooks & Wellness Newsletter',
  description:
    'Read science-backed nutrition journal articles, download 5 free clinical wellness eBooks, and subscribe to practical weekly guidance.',
  alternates: {
    canonical: '/learn',
  },
  openGraph: {
    title: 'Learn Hub | Nutrition by Lovneet',
    description: 'Journal articles, 5 free eBooks, and wellness notes.',
    url: '/learn',
  },
};

export default function LearnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
