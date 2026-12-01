import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans, Dancing_Script } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const dancing = Dancing_Script({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-script',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Nutrition by Lovneet — Science. Soul. Sustainable Wellness.',
  description:
    'Science-backed nutrition rooted in Indian wisdom to help you feel better, inside out. Personalized clinical programs by Nutritionist Lovneet Batra.',
  keywords: [
    'Nutrition by Lovneet',
    'Lovneet Batra',
    'clinical nutritionist',
    'PCOS nutrition',
    'sustainable weight loss',
    'holistic nutrition',
  ],
  openGraph: {
    title: 'Nutrition by Lovneet — Heal Your Relationship With Food',
    description:
      'Science-backed nutrition rooted in Indian wisdom to help you feel better, inside out.',
    url: 'https://nutritionbylovneet.com',
    siteName: 'Nutrition by Lovneet',
    images: [
      {
        url: '/images/cropped/hero-lovneet.png',
        width: 606,
        height: 700,
        alt: 'Nutritionist Lovneet Batra',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#233F16',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${cormorant.variable} ${jakarta.variable} ${dancing.variable}`}
    >
      <body className="antialiased min-h-screen flex flex-col bg-[#F7F4EC] text-[#2C3026] font-sans">
        {children}
      </body>
    </html>
  );
}
