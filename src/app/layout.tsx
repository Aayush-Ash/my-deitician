import type { Metadata, Viewport } from 'next';
import { Outfit, Allura } from 'next/font/google';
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

const allura = Allura({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-script',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Nutrition by Lovneet · Clinical nutrition, personally led',
    template: '%s | Nutrition by Lovneet',
  },
  description:
    'Clinical nutrition, personally led by award-winning nutritionist Lovneet Batra. Evidence-based Indian nutrition care for PCOS, thyroid, gut health, weight and motherhood, online in India and worldwide.',
  keywords: [
    'Nutrition by Lovneet',
    'Lovneet Batra',
    'clinical nutritionist',
    'PCOS nutrition',
    'thyroid nutrition',
    'gut health dietitian',
    'weight and metabolic health',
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
      'Evidence-based Indian nutrition care, led by Lovneet Batra. Online in India and worldwide.',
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
      'Evidence-based Indian nutrition care, led by Lovneet Batra. Online in India and worldwide.',
    images: ['/img/hero-lovneet.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#195A5F',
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
      className={`scroll-smooth ${outfit.variable} ${allura.variable}`}
    >
      <body className="antialiased min-h-screen flex flex-col bg-[#F3EDE6] text-[#12383B] font-sans selection:bg-[#195A5F] selection:text-[#F3EDE6]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#195A5F] focus:text-white focus:text-xs focus:font-medium"
        >
          Skip to main content
        </a>

        <Navbar />
        <main id="main-content" className="flex-1 pb-[76px] sm:pb-0">
          {children}
        </main>
        <Footer />
        <WhatsAppDock />
        <AnalyticsAndConsent />
      </body>
    </html>
  );
}
