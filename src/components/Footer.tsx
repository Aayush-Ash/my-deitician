'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Plus, Minus, CheckCircle2 } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

const FOOTER_GROUPS: {
  title: string;
  links: { label: string; href: string; external?: boolean }[];
}[] = [
    {
      title: 'Care',
      links: [
        { label: 'Care programs', href: '/programs' },
        { label: 'Weight & Metabolic Health', href: '/programs/weight-metabolic' },
        { label: 'Hormonal Health', href: '/programs/hormonal' },
        { label: 'Mothers & Mothers-to-be', href: '/programs/mothers' },
        { label: 'Gut & Holistic Health', href: '/programs/gut-holistic' },
        { label: 'Care Finder', href: '/care-finder' },
      ],
    },
    {
      title: 'Learn',
      links: [
        { label: 'Journal articles', href: '/learn' },
        { label: 'Recipes', href: '/recipes' },
        { label: 'PCOS & Hormones Hub', href: '/health-hubs/pcos-hormones' },
        { label: 'Thyroid Care Hub', href: '/health-hubs/thyroid' },
        { label: 'Gut Health Hub', href: '/health-hubs/gut-health' },
      ],
    },
    {
      title: 'Practice',
      links: [
        { label: 'About Lovneet', href: '/about' },
        { label: 'Request a consultation', href: '/enquire' },
        { label: 'Privacy policy', href: '/privacy-policy' },
        { label: 'Terms of use', href: '/terms' },
        { label: 'Medical disclaimer', href: '/disclaimer' },
      ],
    },
    {
      title: 'Connect',
      links: [
        {
          label: 'WhatsApp care team',
          href: 'https://wa.me/919811000000?text=Hello%20Nutrition%20by%20Lovneet',
          external: true,
        },
        {
          label: 'lb@nutritionbylovneet.com',
          href: 'mailto:lb@nutritionbylovneet.com',
          external: true,
        },
        { label: 'Instagram', href: 'https://instagram.com', external: true },
        { label: 'YouTube', href: 'https://youtube.com', external: true },
      ],
    },
  ];

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>('Care');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    trackEvent('newsletter_subscribe', { location: 'footer' });
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#1C3358] text-[#FAF8F3] border-t border-white/10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand + Monthly Note */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-[#197A6B] text-white font-serif text-sm font-medium inline-flex items-center justify-center border border-[#C6A24A]/60">
                LB
              </span>
              <span className="font-serif text-2xl font-light text-white tracking-tight">
                Nutrition by <span className="italic">Lovneet</span>
              </span>
            </Link>

            <p className="text-sm text-[#FAF8F3]/75 font-light leading-relaxed max-w-sm">
              Clinical nutrition, personally led. Grounded in medical science and
              built around real Indian kitchens for clients in India and worldwide.
            </p>

            <div className="pt-2">
              <p className="text-xs uppercase tracking-[0.22em] text-[#C6A24A] mb-2.5">
                One note a month. Nothing daily.
              </p>

              {subscribed ? (
                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#197A6B]/30 border border-[#DCEBE4]/30 text-sm text-[#DCEBE4]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>You&apos;re on Lovneet&apos;s monthly list.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-2 max-w-sm"
                >
                  <label htmlFor="footer-email" className="sr-only">
                    Email address for monthly note
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="flex-1 rounded-full bg-white/10 border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#C6A24A]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-full bg-[#197A6B] text-white text-sm font-medium hover:bg-[#136054] transition-colors shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Desktop 4 Columns */}
          <div className="hidden md:grid md:col-span-8 md:grid-cols-4 gap-8">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <h2 className="text-[11px] uppercase tracking-[0.24em] text-[#C6A24A] font-medium mb-4">
                  {group.title}
                </h2>
                <ul className="space-y-2.5">
                  {group.links.map((item) => (
                    <li key={item.label}>
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-[#FAF8F3]/80 hover:text-white transition-colors font-light"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="text-sm text-[#FAF8F3]/80 hover:text-white transition-colors font-light"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Mobile Accordion Columns */}
          <div className="md:hidden divide-y divide-white/10 border-y border-white/10">
            {FOOTER_GROUPS.map((group) => {
              const isOpen = openGroup === group.title;
              return (
                <div key={group.title} className="py-3">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenGroup(isOpen ? null : group.title)
                    }
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between py-1 text-left"
                  >
                    <span className="text-xs uppercase tracking-[0.24em] text-[#C6A24A] font-medium">
                      {group.title}
                    </span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-white/70" />
                    ) : (
                      <Plus className="w-4 h-4 text-white/70" />
                    )}
                  </button>
                  {isOpen && (
                    <ul className="pt-2.5 pb-1 space-y-2">
                      {group.links.map((item) => (
                        <li key={item.label}>
                          {item.external ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block py-1 text-sm text-[#FAF8F3]/80"
                            >
                              {item.label}
                            </a>
                          ) : (
                            <Link
                              href={item.href}
                              className="block py-1 text-sm text-[#FAF8F3]/80"
                            >
                              {item.label}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF8F3]/60 font-light">
          <p>
            © {new Date().getFullYear()} Nutrition by Lovneet. Personal clinical
            nutrition, not an automated substitute for medical care.
          </p>
          <p className="font-script text-xl text-[#C6A24A] leading-none">
            Lovneet Batra
          </p>
        </div>
      </div>
    </footer>
  );
};
