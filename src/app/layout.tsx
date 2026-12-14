import type { Metadata, Viewport } from 'next';
import { Outfit, EB_Garamond } from 'next/font/google';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppDock } from '@/components/WhatsAppDock';
import { AnalyticsAndConsent } from '@/components/AnalyticsAndConsent';
import './globals.css';

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://nutritionbylovneet.vercel.app';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const ebGaramond = EB_Garamond({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['italic'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Nutrition by Lovneet · Clinical nutrition, personally led',
    template: '%s · Nutrition by Lovneet',
  },
  description:
    'Clinical nutritionist Lovneet Batra offers personalised 1-on-1 diet consultations online, across India and worldwide. 15+ years of clinical practice.',
  keywords: [
    'Nutrition by Lovneet',
    'Lovneet Batra',
    'clinical nutritionist',
    '1-on-1 diet consultation',
    'PCOS nutrition',
    'thyroid nutrition',
    'gut health dietitian',
    'diabetes nutrition',
  ],
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Nutrition by Lovneet · Clinical nutrition, personally led',
    description:
      'Real answers for real health problems, built on medical science and the Indian food you already love.',
    url: '/',
    siteName: 'Nutrition by Lovneet',
    images: [
      {
        url: '/img/hero-lovneet.jpg',
        width: 606,
        height: 700,
        alt: 'Lovneet Batra, clinical nutritionist, in a white coat among fresh greens',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nutrition by Lovneet · Clinical nutrition, personally led',
    description:
      'Real answers for real health problems, built on medical science and the Indian food you already love.',
    images: ['/img/hero-lovneet.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F3EDE6' },
    { media: '(prefers-color-scheme: dark)', color: '#0C2219' },
  ],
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
      className={`scroll-smooth ${outfit.variable} ${ebGaramond.variable}`}
    >
      <body className="antialiased min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)] font-sans selection:bg-[var(--pri)] selection:text-[var(--on)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[var(--pri)] focus:text-[var(--on)] focus:text-xs focus:font-medium"
        >
          Skip to main content
        </a>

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
