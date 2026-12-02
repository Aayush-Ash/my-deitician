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
      {/* Load GA4 and Meta Pixel only when user grants consent */}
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

      {/* Cookie Consent Banner */}
      {bannerVisible && (
        <div
          role="dialog"
          aria-live="polite"
          aria-label="Cookie preferences"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 bg-[#FBF9F4] text-[#2C3026] rounded-2xl border border-[#DFD9C9] shadow-lift p-5 animate-fadeIn"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <Cookie className="w-4 h-4 text-[#616B47] shrink-0" aria-hidden="true" />
              <h2 className="font-serif text-lg font-medium text-[#2C3026]">
                Cookie Preferences
              </h2>
            </div>
            <button
              type="button"
              onClick={() => handleChoice('essential')}
              aria-label="Dismiss and use essential cookies only"
              className="p-1 rounded-full text-[#7A8073] hover:text-[#2C3026] hover:bg-[#EFECE2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#233F16]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-[#5E6459] leading-relaxed mt-2">
            We use essential cookies to keep bookings and preferences working, plus optional analytics cookies to improve your experience. Read our{' '}
            <Link
              href="/privacy-policy"
              className="text-[#233F16] font-semibold underline hover:text-[#616B47]"
            >
              Privacy Policy
            </Link>
            .
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleChoice('all')}
              className="flex-1 py-2.5 px-4 rounded-full bg-[#1F441E] text-white text-[11px] font-semibold hover:bg-[#163115] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#233F16] focus-visible:ring-offset-2"
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={() => handleChoice('essential')}
              className="py-2.5 px-4 rounded-full border border-[#D2CCBC] text-[#2C3026] text-[11px] font-semibold hover:bg-[#F2EFE6] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#233F16]"
            >
              Essential Only
            </button>
          </div>
        </div>
      )}
    </>
  );
};
