'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ChevronDown,
  Contrast,
  Menu,
  Search,
  X,
  ArrowRight,
} from 'lucide-react';

const HUB_ITEMS = [
  { href: '/health-hubs/pcos-hormones', label: 'PCOS & Hormones' },
  { href: '/health-hubs/thyroid', label: 'Thyroid Care' },
  { href: '/health-hubs/gut-health', label: 'Gut Health' },
  { href: '/health-hubs/weight', label: 'Weight & Metabolic' },
  { href: '/health-hubs/motherhood', label: 'Motherhood & Fertility' },
  { href: '/health-hubs/skin-hair', label: 'Skin & Hair' },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [hubOpen, setHubOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileHubOpen, setMobileHubOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [highContrast, setHighContrast] = useState(false);

  const hubRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHubOpen(false);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (hubRef.current && !hubRef.current.contains(e.target as Node)) {
        setHubOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleContrast = () => {
    const next = !highContrast;
    setHighContrast(next);
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('high-contrast', next);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setSearchOpen(false);
    router.push(`/recipes?q=${encodeURIComponent(q)}`);
  };

  const linkClass = (href: string) => {
    const active =
      pathname === href || (href !== '/' && pathname.startsWith(href));
    return `px-3.5 py-2 rounded-full text-[13px] transition-colors ${
      active
        ? 'bg-[#DCEBE4] text-[#0F3D35] font-medium'
        : 'text-[#1C3358] hover:text-[#197A6B] hover:bg-white/70 font-normal'
    }`;
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F3]/90 backdrop-blur-md border-b border-[#1C3358]/10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-18 py-3 flex items-center justify-between gap-4">
        {/* Left Brand Mark: LB + Nutrition by Lovneet */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#197A6B] rounded-full pr-2"
        >
          <span className="w-9 h-9 rounded-full bg-[#0F3D35] text-[#FAF8F3] font-serif text-sm font-medium inline-flex items-center justify-center tracking-wide border border-[#C6A24A]/60">
            LB
          </span>
          <span className="font-serif text-lg sm:text-xl font-normal text-[#1C3358] tracking-tight whitespace-nowrap">
            Nutrition by <span className="italic">Lovneet</span>
          </span>
        </Link>

        {/* Center Frosted Pill Nav (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 glass-nav rounded-full px-2.5 py-1.5 shadow-card"
        >
          <Link href="/programs" className={linkClass('/programs')}>
            Care programs
          </Link>

          <div ref={hubRef} className="relative">
            <button
              type="button"
              onClick={() => setHubOpen((prev) => !prev)}
              aria-expanded={hubOpen}
              aria-haspopup="true"
              className={`px-3.5 py-2 rounded-full text-[13px] inline-flex items-center gap-1 transition-colors ${
                pathname.startsWith('/health-hubs')
                  ? 'bg-[#DCEBE4] text-[#0F3D35] font-medium'
                  : 'text-[#1C3358] hover:text-[#197A6B] hover:bg-white/70 font-normal'
              }`}
            >
              <span>Health hubs</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  hubOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {hubOpen && (
              <div
                role="menu"
                className="absolute left-0 mt-2 w-60 rounded-[22px] bg-white border border-[#1C3358]/10 shadow-lift p-2.5 z-50 animate-fadeIn"
              >
                <Link
                  href="/health-hubs"
                  onClick={() => setHubOpen(false)}
                  className="block px-3.5 py-2 rounded-xl text-xs uppercase tracking-[0.2em] text-[#6D5A28] font-medium hover:bg-[#FAF8F3]"
                >
                  All Health Hubs →
                </Link>
                <div className="my-1 border-t border-[#1C3358]/10" />
                {HUB_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setHubOpen(false)}
                    className="block px-3.5 py-2 rounded-xl text-sm text-[#1C3358] hover:bg-[#DCEBE4]/50 hover:text-[#0F3D35] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/recipes" className={linkClass('/recipes')}>
            Recipes
          </Link>
          <Link href="/learn" className={linkClass('/learn')}>
            Learn
          </Link>
          <Link href="/about" className={linkClass('/about')}>
            About
          </Link>
        </nav>

        {/* Right Utilities + CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search recipes and articles"
            className="w-10 h-10 rounded-full border border-[#1C3358]/15 bg-white/80 text-[#1C3358] hover:border-[#197A6B] hover:text-[#197A6B] inline-flex items-center justify-center transition-colors"
          >
            {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={toggleContrast}
            aria-label="Toggle high contrast reading mode"
            aria-pressed={highContrast}
            title="Toggle contrast"
            className={`hidden sm:inline-flex w-10 h-10 rounded-full border items-center justify-center transition-colors ${
              highContrast
                ? 'bg-[#1C3358] text-white border-[#1C3358]'
                : 'border-[#1C3358]/15 bg-white/80 text-[#1C3358] hover:border-[#197A6B]'
            }`}
          >
            <Contrast className="w-4 h-4" />
          </button>

          <Link
            href="/enquire"
            className="hidden md:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#197A6B] text-white text-[13px] font-medium hover:bg-[#136054] transition-colors shadow-sm"
          >
            <span>Request a consultation</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden w-10 h-10 rounded-full border border-[#1C3358]/15 bg-white text-[#1C3358] inline-flex items-center justify-center"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#1C3358]/10 bg-white px-4 sm:px-6 py-4 animate-fadeIn">
          <form
            onSubmit={handleSearchSubmit}
            className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-2.5"
          >
            <label htmlFor="global-search" className="sr-only">
              Search recipes, ingredients, or health topics
            </label>
            <input
              id="global-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search recipes, PCOS, thyroid, rajma tikki..."
              autoFocus
              className="flex-1 rounded-full border border-[#1C3358]/20 bg-[#FAF8F3] px-5 py-2.5 text-sm text-[#1C3358] placeholder:text-[#6A7B93] focus:outline-none focus:border-[#197A6B]"
            />
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-[#197A6B] text-white text-sm font-medium hover:bg-[#136054] transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <span>Search</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#1C3358]/10 bg-[#FAF8F3] px-5 py-5 space-y-2 animate-fadeIn">
          <Link
            href="/programs"
            className="block px-4 py-3 rounded-2xl bg-white text-[#1C3358] font-medium text-base border border-[#1C3358]/10"
          >
            Care programs
          </Link>

          <div className="rounded-2xl bg-white border border-[#1C3358]/10 overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileHubOpen((p) => !p)}
              aria-expanded={mobileHubOpen}
              className="w-full px-4 py-3 flex items-center justify-between text-[#1C3358] font-medium text-base"
            >
              <span>Health hubs</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileHubOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileHubOpen && (
              <div className="px-3 pb-3 space-y-1 border-t border-[#1C3358]/10 pt-2">
                <Link
                  href="/health-hubs"
                  className="block px-3 py-2 rounded-xl text-xs uppercase tracking-[0.18em] text-[#6D5A28] font-medium"
                >
                  All Health Hubs →
                </Link>
                {HUB_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-3 py-2 rounded-xl text-sm text-[#1C3358] hover:bg-[#DCEBE4]/50"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/recipes"
            className="block px-4 py-3 rounded-2xl bg-white text-[#1C3358] font-medium text-base border border-[#1C3358]/10"
          >
            Recipes
          </Link>
          <Link
            href="/learn"
            className="block px-4 py-3 rounded-2xl bg-white text-[#1C3358] font-medium text-base border border-[#1C3358]/10"
          >
            Learn
          </Link>
          <Link
            href="/about"
            className="block px-4 py-3 rounded-2xl bg-white text-[#1C3358] font-medium text-base border border-[#1C3358]/10"
          >
            About Lovneet
          </Link>
          <Link
            href="/care-finder"
            className="block px-4 py-3 rounded-2xl bg-[#DCEBE4] text-[#0F3D35] font-medium text-base"
          >
            Care Finder (3 quick taps)
          </Link>
          <Link
            href="/enquire"
            className="block text-center px-5 py-3.5 rounded-full bg-[#197A6B] text-white font-medium text-base mt-2"
          >
            Request a consultation
          </Link>
        </div>
      )}
    </header>
  );
};
