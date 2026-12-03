import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Enquire & Book Consultation — Nutrition by Lovneet',
  description:
    'Start your personalized wellness journey. Book a 1:1 consultation, message us on WhatsApp, or email our clinical care team.',
  alternates: {
    canonical: '/enquire',
  },
  openGraph: {
    title: 'Enquire & Book Consultation | Nutrition by Lovneet',
    description:
      'Form + live care preview, WhatsApp support, and direct email enquiry.',
    url: '/enquire',
  },
};

export default function EnquireLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
