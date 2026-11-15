import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MyDietician — Science-Backed, Sustainable Nutrition Tailored to You',
  description: 'Evidence-based clinical nutrition protocols for Weight Management, PCOS, Mothers-to-Be, Kids, Skin & Hair, and Gut Health. Meet Dr. Jenkins, RD.',
  keywords: ['dietitian', 'nutritionist', 'PCOS diet', 'weight loss without starvation', 'clinical nutrition', 'healthy meal plans'],
  openGraph: {
    title: 'MyDietician — Nourish Your Body, Transform Your Life',
    description: 'Science-backed, sustainable nutrition tailored to your lifestyle. Book a 1:1 clinical video consultation.',
    url: 'https://mydietician.com',
    siteName: 'MyDietician',
    images: [
      {
        url: '/images/hero-salad-poster.png',
        width: 1200,
        height: 630,
        alt: 'MyDietician fresh levitating whole foods',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#0D3B22',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;0,800;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col bg-[#FFF8F0] text-[#132A1C]">
        {children}
      </body>
    </html>
  );
}

