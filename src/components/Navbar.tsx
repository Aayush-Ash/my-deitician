'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Calendar, Sparkles, ArrowRight, Server } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenQuiz: () => void;
  onOpenArchitecture?: () => void;
  onNavigateSection?: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBooking,
  onOpenQuiz,
  onOpenArchitecture,
  onNavigateSection,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setDrawerOpen(false);
    if (onNavigateSection) {
      onNavigateSection(sectionId);
    }
  };

  const handleBookingClick = () => {
    trackEvent('book_consultation', { source: 'navbar' });
    onOpenBooking();
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7F4EC]/95 backdrop-blur-md border-b border-[#E7E2D5] transition-colors">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-[76px] sm:h-[84px]">
          {/* Left Editorial Wordmark */}
          <Link
            href="/"
            onClick={() => handleNavClick('hero')}
            className="flex flex-col group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#233F16] rounded-md"
          >
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.28em] text-[#5E6459] font-medium leading-none">
              NUTRITION BY
            </span>
            <span className="text-xl sm:text-[28px] font-serif tracking-[0.14em] font-medium text-[#2C3026] leading-tight mt-0.5 group-hover:text-[#233F16] transition-colors">
              LOVNEET
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.03em] text-[#666B5F] leading-none mt-0.5">
              Science. Soul. Sustainable Wellness.
            </span>
          </Link>

          {/* Center Navigation Links (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-10 text-[12px] font-medium uppercase tracking-[0.14em] text-[#3B3F36]"
          >
            <button
              type="button"
              onClick={() => handleNavClick('programs-grid')}
              className="hover:text-[#233F16] transition-colors py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#233F16] rounded"
            >
              Programs
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('founder-note')}
              className="hover:text-[#233F16] transition-colors py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#233F16] rounded"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('wellness-knowledge')}
              className="hover:text-[#233F16] transition-colors py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#233F16] rounded"
            >
              Resources
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('faq')}
              className="hover:text-[#233F16] transition-colors py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#233F16] rounded"
            >
              FAQ
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('begin-clarity')}
              className="hover:text-[#233F16] transition-colors py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#233F16] rounded"
            >
              Contact
            </button>
          </nav>

          {/* Right CTA Pill (Desktop & Mobile) + Hamburger */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            <button
              type="button"
              onClick={handleBookingClick}
              className="inline-flex items-center justify-center px-3.5 py-2 sm:px-6 sm:py-3 rounded-full text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] bg-[#616B47] text-white hover:bg-[#4B5435] hover:shadow-md active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#233F16] focus-visible:ring-offset-2"
            >
              <span className="sm:hidden">Book Call</span>
              <span className="hidden sm:inline">Book Consultation</span>
            </button>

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

      {/* Expandable Editorial Drawer */}
      {drawerOpen && (
        <div
          id="header-navigation-drawer"
          className="bg-[#FBF9F4] border-t border-[#E7E2D5] px-6 py-6 shadow-lg animate-fadeIn"
        >
          <div className="max-w-[1380px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2.5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#666B5F] font-semibold">
                Explore Sections
              </p>
              <div className="flex flex-col space-y-2 text-sm font-medium text-[#2C3026]">
                <button type="button" onClick={() => handleNavClick('programs-grid')} className="text-left hover:text-[#616B47]">
                  Personalized Programs (01–06)
                </button>
                <button type="button" onClick={() => handleNavClick('the-process')} className="text-left hover:text-[#616B47]">
                  The Renewal Process
                </button>
                <button type="button" onClick={() => handleNavClick('expertise-pillars')} className="text-left hover:text-[#616B47]">
                  Clinical Expertise
                </button>
                <button type="button" onClick={() => handleNavClick('founder-note')} className="text-left hover:text-[#616B47]">
                  Note from Lovneet Batra
                </button>
                <button type="button" onClick={() => handleNavClick('wellness-knowledge')} className="text-left hover:text-[#616B47]">
                  Wellness Resources &amp; Book
                </button>
                <button type="button" onClick={() => handleNavClick('faq')} className="text-left hover:text-[#616B47]">
                  Frequently Asked Questions
                </button>
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#666B5F] font-semibold">
                Interactive Tools
              </p>
              <div className="flex flex-col space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenQuiz();
                  }}
                  className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#F2EFE6] hover:bg-[#EAE4D5] text-xs font-semibold text-[#233F16] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#616B47]" aria-hidden="true" />
                    Take the Free Health Diagnostic Quiz
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    handleBookingClick();
                  }}
                  className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#233F16] hover:bg-[#192F0F] text-xs font-semibold text-white transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#C8D7BB]" aria-hidden="true" />
                    Schedule 1:1 Video Consultation
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>

                {onOpenArchitecture && (
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      onOpenArchitecture();
                    }}
                    className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl border border-[#D2CCBC] hover:bg-[#F2EFE6] text-xs font-medium text-[#5E6459] transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <Server className="w-4 h-4 text-[#616B47]" aria-hidden="true" />
                      Platform Tech Blueprint
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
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
              <div className="mt-3 flex items-center justify-between">
                <Link
                  href="/quiz"
                  onClick={() => setDrawerOpen(false)}
                  className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#233F16] hover:underline inline-flex items-center gap-1"
                >
                  Open Quiz <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </Link>
                <Link
                  href="/privacy-policy"
                  onClick={() => setDrawerOpen(false)}
                  className="text-[11px] text-[#5E6459] hover:text-[#233F16] hover:underline"
                >
                  Privacy
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
