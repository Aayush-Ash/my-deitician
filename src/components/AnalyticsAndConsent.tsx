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
          className="fixed bottom-20 sm:bottom-6 left-4 right-4 sm:right-auto sm:left-6 sm:max-w-md z-50 bg-[var(--surf)] text-[var(--ink)] rounded-[24px] border border-[var(--line)] shadow-lift p-5 animate-rise"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <Cookie className="w-4 h-4 text-[var(--pri)] shrink-0" aria-hidden="true" />
              <h2 className="text-lg font-medium text-[var(--ink)]">
                Cookie preferences
              </h2>
            </div>
            <button
              type="button"
              onClick={() => handleChoice('essential')}
              aria-label="Dismiss and keep essential cookies only"
              className="p-1.5 rounded-full text-[var(--mut)] hover:text-[var(--ink)] hover:bg-[var(--bg)] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <p className="text-sm text-[var(--mut)] leading-relaxed mt-2">
            We use essential cookies to keep forms and preferences working, plus optional analytics cookies.{' '}
            <Link
              href="/privacy-policy"
              className="text-[var(--pri)] font-medium underline"
            >
              Privacy policy
            </Link>
            .
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleChoice('essential')}
              className="py-2 px-4 rounded-full border border-[var(--line)] text-[var(--ink)] text-xs font-medium hover:bg-[var(--bg)] transition-colors cursor-pointer"
            >
              Essential only
            </button>
            <button
              type="button"
              onClick={() => handleChoice('all')}
              className="flex-1 py-2 px-5 rounded-full bg-[var(--pri)] text-[var(--on)] text-xs font-medium hover:bg-[var(--priH)] transition-colors cursor-pointer"
            >
              Accept all
            </button>
          </div>
        </div>
      )}
    </>
  );
};
