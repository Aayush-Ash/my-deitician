'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight, Sparkles, Calendar } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

const NAV_LINKS = [
  { label: 'Programs', href: '/programs' },
  { label: 'Care Finder', href: '/care-finder' },
  { label: 'Health Hubs', href: '/health-hubs' },
  { label: 'Recipes', href: '/recipes' },
  { label: 'Learn', href: '/learn' },
  { label: 'About', href: '/about' },
];

export const Navbar: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7F4EC]/95 backdrop-blur-md border-b border-[#E7E2D5] transition-colors">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-[76px] sm:h-[84px]">
          {/* Left Editorial Wordmark */}
          <Link
            href="/"
            onClick={() => setDrawerOpen(false)}
            className="flex flex-col group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#233F16] rounded-md"
          >
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.28em] text-[#5E6459] font-medium leading-none">
              NUTRITION BY
            </span>
            <span className="text-xl sm:text-[26px] font-serif tracking-[0.14em] font-medium text-[#2C3026] leading-tight mt-0.5 group-hover:text-[#233F16] transition-colors">
              LOVNEET
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.03em] text-[#666B5F] leading-none mt-0.5">
              Science. Soul. Sustainable Wellness.
            </span>
          </Link>

          {/* Center Navigation Links (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-7 text-[11px] font-medium uppercase tracking-[0.14em] text-[#3B3F36]"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#233F16] rounded ${
                    isActive
                      ? 'text-[#233F16] font-bold border-b border-[#233F16]'
                      : 'hover:text-[#233F16]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA Pill (Enquire) + Hamburger */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            <Link
              href="/enquire"
              onClick={() => trackEvent('book_consultation', { source: 'navbar' })}
              className="inline-flex items-center justify-center px-4 py-2 sm:px-6 sm:py-3 rounded-full text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] bg-[#616B47] text-white hover:bg-[#4B5435] hover:shadow-md active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#233F16] focus-visible:ring-offset-2"
            >
              <span>Enquire</span>
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(!drawerOpen)}
              aria-expanded={drawerOpen}
              aria-controls="header-navigation-drawer"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="p-2 rounded-lg text-[#2C3026] hover:bg-[#EFECE2] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#233F16]"
            >
              {drawerOpen ? (
                <X className="w-6 h-6 stroke-[1.6]" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6 stroke-[1.6]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Site Navigation Drawer */}
      {drawerOpen && (
        <div
          id="header-navigation-drawer"
          className="bg-[#FBF9F4] border-t border-[#E7E2D5] px-6 py-6 shadow-lg animate-fadeIn"
        >
          <div className="max-w-[1380px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2.5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#666B5F] font-semibold">
                Explore Pages
              </p>
              <div className="grid grid-cols-2 gap-2 text-sm font-medium text-[#2C3026]">
                <Link href="/" onClick={() => setDrawerOpen(false)} className="hover:text-[#616B47] py-1">
                  Home
                </Link>
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className="hover:text-[#616B47] py-1"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#666B5F] font-semibold">
                Take Action
              </p>
              <div className="flex flex-col space-y-2.5">
                <Link
                  href="/care-finder"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#F2EFE6] hover:bg-[#EAE4D5] text-xs font-semibold text-[#233F16] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#616B47]" aria-hidden="true" />
                    Care Finder (3 Quick Taps)
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>

                <Link
                  href="/enquire"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#233F16] hover:bg-[#192F0F] text-xs font-semibold text-white transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#C8D7BB]" aria-hidden="true" />
                    Enquire / Book Consultation
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="bg-[#F2EFE6] rounded-2xl p-4 flex flex-col justify-between">
              <div>
                <p className="font-serif italic text-lg text-[#2C3026]">
                  &ldquo;Nourish your body without fear, pressure or restriction.&rdquo;
                </p>
                <p className="text-xs text-[#5E6459] mt-2">
                  Science-backed nutrition rooted in Indian wisdom.
                </p>
              </div>
              <div className="mt-3 flex items-center gap-4 text-[11px] text-[#5E6459]">
                <Link href="/privacy-policy" onClick={() => setDrawerOpen(false)} className="hover:underline">
                  Privacy
                </Link>
                <Link href="/terms" onClick={() => setDrawerOpen(false)} className="hover:underline">
                  Terms
                </Link>
                <Link href="/learn" onClick={() => setDrawerOpen(false)} className="hover:underline">
                  5 Free eBooks
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
