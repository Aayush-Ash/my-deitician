'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const BrandMarkSvg: React.FC<{ className?: string }> = ({
  className = 'w-10 h-10 shrink-0',
}) => (
  <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="20" cy="20" r="18" />
      <path d="M20 15.2c-2.3-1.7-6.7-1.3-7.8 2.6-1.1 3.9 1.5 8.5 4.4 10.5 1.3.9 2.4.8 3.4.2 1 .6 2.1.7 3.4-.2 2.9-2 5.5-6.6 4.4-10.5-1.1-3.9-5.5-4.3-7.8-2.6z" />
      <path d="M20 15.2c0-1.8.5-3.3 1.4-4.5" />
    </g>
    <path
      d="M21.6 10.9c1.4-1.6 3.6-2 5-1.3-.5 1.8-2.6 2.9-5 1.3z"
      fill="currentColor"
    />
  </svg>
);

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const ctaHref = pathname === '/' ? '#enquire' : '/#enquire';

  const navLinks = [
    { href: '/programs', label: 'Programs' },
    { href: '/stories', label: 'Client stories' },
    { href: '/recipes', label: 'Recipes' },
    { href: '/learn', label: 'Learn' },
    { href: '/about', label: 'About' },
  ];

  return (
    <header
      id="top"
      className={`sticky top-0 z-30 w-full bg-[color-mix(in_srgb,var(--bg)_86%,transparent)] backdrop-blur-md transition-shadow duration-200 ${
        lifted ? 'shadow-[0_1px_0_var(--line)]' : ''
      }`}
    >
      <div className="max-w-[1040px] mx-auto px-6 min-h-[72px] flex items-center gap-5">
        <Link
          href="/"
          aria-label="Nutrition by Lovneet, home"
          className="inline-flex items-center gap-3 min-h-[44px] text-[var(--pri)] font-medium text-[19px] tracking-[-0.01em] whitespace-nowrap shrink-0"
        >
          <BrandMarkSvg />
          <span>Nutrition by Lovneet</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main" className="hidden lg:flex ml-auto items-center gap-0.5">
          {navLinks.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`inline-flex items-center min-h-[44px] px-3.5 rounded-full text-[16px] transition-colors ${
                  active
                    ? 'bg-[var(--careT)] text-[var(--ink)] font-medium'
                    : 'text-[var(--ink)] hover:bg-[var(--careT)]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <Link
          href={ctaHref}
          className="hidden lg:inline-flex items-center justify-center min-h-[48px] px-[22px] rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-[16px] font-medium whitespace-nowrap transition-all hover:-translate-y-[1px]"
        >
          Request a consultation
        </Link>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((p) => !p)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="lg:hidden ml-auto w-12 h-12 rounded-full border border-[var(--line)] bg-[var(--surf)] text-[var(--ink)] inline-flex items-center justify-center cursor-pointer"
        >
          <svg viewBox="0 0 20 20" className="w-5 h-5" aria-hidden="true">
            <path
              d="M3 6h14M3 10h14M3 14h14"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown Links */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[var(--bg)] px-[max(5vw,20px)] pt-2 pb-5 border-b border-[var(--line)] flex flex-col animate-rise"
        >
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center min-h-[52px] text-[18px] text-[var(--ink)] hover:text-[var(--pri)]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={ctaHref}
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex items-center justify-center min-h-[52px] px-6 rounded-full bg-[var(--pri)] text-[var(--on)] text-[16px] font-medium"
          >
            Request a consultation
          </Link>
        </div>
      )}
    </header>
  );
};
