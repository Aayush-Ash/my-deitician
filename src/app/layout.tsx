import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Outfit, Allura } from 'next/font/google';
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
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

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
    default: 'Nutrition by Lovneet — Clinical Nutrition, Personally Led.',
    template: '%s | Nutrition by Lovneet',
  },
  description:
    'Clinical nutrition, personally led. Evidence-based Indian nutrition plans for PCOS, metabolic health, thyroid, gut care, motherhood, and children.',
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
    title: 'Nutrition by Lovneet — Clinical Nutrition, Personally Led.',
    description:
      'Rooted in science. Made for Indian kitchens. Online clinical nutrition consultations for clients in India and worldwide.',
    url: '/',
    siteName: 'Nutrition by Lovneet',
    images: [
      {
        url: '/images/cropped/hero-lovneet.png',
        width: 606,
        height: 700,
        alt: 'Lovneet Batra — Clinical Nutritionist',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nutrition by Lovneet — Clinical Nutrition, Personally Led.',
    description:
      'Clinical nutrition consultations led by Lovneet Batra for clients in India and worldwide.',
    images: ['/images/cropped/hero-lovneet.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#0F3D35',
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
      className={`scroll-smooth ${cormorant.variable} ${outfit.variable} ${allura.variable}`}
    >
      <body className="antialiased min-h-screen flex flex-col bg-[#FAF8F3] text-[#1C3358] font-sans selection:bg-[#0F3D35] selection:text-[#FAF8F3]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#0F3D35] focus:text-white focus:text-xs focus:font-medium"
        >
          Skip to main content
        </a>

        {/* Global Shell: Top bar, Nav, Main content, Footer, WhatsApp dock */}
        <TopBar />
        <Navbar />
        <main id="main-content" className="flex-1 pb-20 lg:pb-0">
          {children}
        </main>
        <Footer />
        <WhatsAppDock />
        <AnalyticsAndConsent />
      </body>
    </html>
  );
}
