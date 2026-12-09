'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

export const BrandMarkSvg: React.FC<{ className?: string }> = ({
  className = 'w-[38px] h-[38px] shrink-0',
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

const NAV_LINKS = [
  { href: '/programs', label: 'Care programs' },
  { href: '/health-hubs', label: 'Health hubs' },
  { href: '/recipes', label: 'Recipes' },
  { href: '/learn', label: 'Learn' },
  { href: '/about', label: 'About' },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const ctaHref = pathname === '/' ? '#enquire' : '/enquire';

  return (
    <header className="sticky top-0 z-20 w-full bg-[#F3EDE6]/85 backdrop-blur-md border-b border-[#E3D9CE]">
      <div className="max-w-[1240px] mx-auto px-[max(5vw,16px)] min-h-[76px] flex items-center gap-6">
        <Link
          href="/"
          aria-label="Nutrition by Lovneet, home"
          className="inline-flex items-center gap-2.5 min-h-[44px] text-[#195A5F] font-semibold text-[19px] tracking-[-0.01em] whitespace-nowrap shrink-0"
        >
          <BrandMarkSvg />
          <span>Nutrition by Lovneet</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main" className="hidden md:flex ml-auto items-center gap-0.5">
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center min-h-[44px] px-3.5 rounded-full text-[16px] transition-colors ${
                  active
                    ? 'bg-[#D7EFEC] text-[#12383B] font-medium'
                    : 'text-[#12383B] hover:bg-[#D7EFEC]'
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
          className="hidden sm:inline-flex items-center justify-center min-h-[54px] px-7 rounded-full bg-[#195A5F] hover:bg-[#134A4E] text-white text-[16px] font-medium leading-none whitespace-nowrap transition-all hover:-translate-y-[1px] ml-auto md:ml-0"
        >
          Request a consultation
        </Link>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-links"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="md:hidden ml-auto sm:ml-2 w-12 h-12 rounded-full border border-[#E3D9CE] bg-[#FBF8F4] text-[#12383B] inline-flex items-center justify-center cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Links */}
      {mobileOpen && (
        <div
          id="mobile-links"
          className="md:hidden bg-[#F3EDE6] border-b border-[#E3D9CE] px-[max(5vw,16px)] pb-4 pt-2 flex flex-col gap-1 animate-rise"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center min-h-[44px] px-4 rounded-full text-[16px] text-[#12383B] hover:bg-[#D7EFEC]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={ctaHref}
            className="mt-2 inline-flex items-center justify-center min-h-[50px] px-6 rounded-full bg-[#195A5F] text-white text-[16px] font-medium"
          >
            Request a consultation
          </Link>
        </div>
      )}
    </header>
  );
};
