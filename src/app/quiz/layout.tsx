import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Personalized Nutrition & Health Diagnostic Quiz',
  description:
    'Answer 4 quick questions about your health goals, diet preferences, and symptoms to receive a tailored clinical nutrition protocol.',
  alternates: {
    canonical: '/quiz',
  },
  openGraph: {
    title: 'Free Nutrition Diagnostic Quiz | Nutrition by Lovneet',
    description:
      'Discover your personalized wellness roadmap for PCOS, Weight Loss, Gut Health, or Maternal Care.',
    url: '/quiz',
    type: 'website',
  },
};

export default function QuizLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
