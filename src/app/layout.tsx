import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans, Dancing_Script } from 'next/font/google';
import { TopBar } from '@/components/TopBar';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppDock } from '@/components/WhatsAppDock';
import { AnalyticsAndConsent } from '@/components/AnalyticsAndConsent';
import './globals.css';

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://nutritionbylovneet.vercel.app';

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
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Nutrition by Lovneet — Science. Soul. Sustainable Wellness.',
    template: '%s | Nutrition by Lovneet',
  },
  description:
    'Science-backed clinical nutrition rooted in Indian wisdom. Explore Care Programs, Care Finder, Health Hubs, Recipes, and 1:1 consultations.',
  keywords: [
    'Nutrition by Lovneet',
    'Lovneet Batra',
    'clinical nutritionist',
    'PCOS nutrition',
    'thyroid nutrition',
    'gut health dietitian',
    'sustainable weight loss',
  ],
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Nutrition by Lovneet — Heal Your Relationship With Food',
    description:
      'Science-backed nutrition rooted in Indian wisdom to help you feel better, inside out.',
    url: '/',
    siteName: 'Nutrition by Lovneet',
    images: [
      {
        url: '/images/cropped/hero-lovneet.png',
        width: 606,
        height: 700,
        alt: 'Clinical Nutritionist Lovneet Batra in white lab coat with fresh greens',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nutrition by Lovneet — Heal Your Relationship With Food',
    description:
      'Science-backed nutrition rooted in Indian wisdom to help you feel better, inside out.',
    images: ['/images/cropped/hero-lovneet.png'],
  },
  robots: {
    index: true,
    follow: true,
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
      <body className="antialiased min-h-screen flex flex-col bg-[#F7F4EC] text-[#2C3026] font-sans selection:bg-[#233F16] selection:text-[#F7F4EC]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#233F16] focus:text-white focus:text-xs focus:font-semibold"
        >
          Skip to main content
        </a>

        {/* Global Shell: Top bar, Nav, Main content, Footer, WhatsApp dock */}
        <TopBar />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppDock />
        <AnalyticsAndConsent />
      </body>
    </html>
  );
}
