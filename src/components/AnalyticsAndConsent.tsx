'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { Cookie, X } from 'lucide-react';
import { CONSENT_STORAGE_KEY } from '@/lib/analytics';

export const AnalyticsAndConsent: React.FC = () => {
  const [consent, setConsent] = useState<'all' | 'essential' | null>(null);
  const [bannerVisible, setBannerVisible] = useState(false);

  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (saved === 'all' || saved === 'essential') {
        setConsent(saved);
        setBannerVisible(false);
      } else {
        setBannerVisible(true);
      }
    } catch {
      setBannerVisible(true);
    }
  }, []);

  const handleChoice = (choice: 'all' | 'essential') => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore storage errors
    }
    setConsent(choice);
    setBannerVisible(false);
  };

  return (
    <>
      {consent === 'all' && gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {consent === 'all' && metaPixelId && (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${metaPixelId}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}

      {bannerVisible && (
        <div
          role="dialog"
          aria-live="polite"
          aria-label="Cookie preferences"
          className="fixed bottom-16 lg:bottom-6 left-4 right-4 sm:right-auto sm:left-6 sm:max-w-md z-50 bg-white text-[#1C3358] rounded-[22px] border border-[#1C3358]/15 shadow-lift p-5 animate-fadeIn"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <Cookie className="w-4 h-4 text-[#197A6B] shrink-0" aria-hidden="true" />
              <h2 className="font-serif text-lg font-normal text-[#1C3358]">
                Cookie preferences
              </h2>
            </div>
            <button
              type="button"
              onClick={() => handleChoice('essential')}
              aria-label="Dismiss and keep essential cookies only"
              className="p-1.5 rounded-full text-[#6A7B93] hover:text-[#1C3358] hover:bg-[#FAF8F3]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-sm text-[#4B5E7B] leading-relaxed mt-2">
            We use essential cookies to keep forms and preferences working, plus optional analytics cookies to improve our guides.{' '}
            <Link
              href="/privacy-policy"
              className="text-[#197A6B] font-medium underline hover:text-[#0F3D35]"
            >
              Privacy policy
            </Link>
            .
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleChoice('essential')}
              className="py-2 px-4 rounded-full border border-[#1C3358]/20 text-[#1C3358] text-xs font-medium hover:bg-[#FAF8F3] transition-colors"
            >
              Essential only
            </button>
            <button
              type="button"
              onClick={() => handleChoice('all')}
              className="flex-1 py-2 px-5 rounded-full bg-[#197A6B] text-white text-xs font-medium hover:bg-[#136054] transition-colors"
            >
              Accept all
            </button>
          </div>
        </div>
      )}
    </>
  );
};
