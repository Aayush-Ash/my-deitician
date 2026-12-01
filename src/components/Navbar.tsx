'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Calendar, Sparkles, ArrowRight, Server } from 'lucide-react';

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

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7F4EC]/95 backdrop-blur-md border-b border-[#E7E2D5] transition-colors">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-[84px]">
          {/* Left Editorial Wordmark matching MainHeader.png */}
          <Link
            href="/"
            onClick={() => handleNavClick('hero')}
            className="flex flex-col group focus:outline-none"
          >
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#5E6459] font-medium leading-none">
              NUTRITION BY
            </span>
            <span className="text-2xl sm:text-[28px] font-serif tracking-[0.14em] font-medium text-[#2C3026] leading-tight mt-0.5 group-hover:text-[#233F16] transition-colors">
              LOVNEET
            </span>
            <span className="text-[10px] tracking-[0.03em] text-[#7A8073] leading-none mt-0.5">
              Science. Soul. Sustainable Wellness.
            </span>
          </Link>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-10 text-[12px] font-medium uppercase tracking-[0.14em] text-[#3B3F36]">
            <button
              onClick={() => handleNavClick('programs-grid')}
              className="hover:text-[#233F16] transition-colors py-1 focus:outline-none"
            >
              Programs
            </button>
            <button
              onClick={() => handleNavClick('founder-note')}
              className="hover:text-[#233F16] transition-colors py-1 focus:outline-none"
            >
              About
            </button>
            <button
              onClick={() => handleNavClick('wellness-knowledge')}
              className="hover:text-[#233F16] transition-colors py-1 focus:outline-none"
            >
              Resources
            </button>
            <button
              onClick={() => handleNavClick('begin-clarity')}
              className="hover:text-[#233F16] transition-colors py-1 focus:outline-none"
            >
              Contact
            </button>
          </nav>

          {/* Right CTA Pill & Hamburger */}
          <div className="flex items-center gap-4">
            <button
              onClick={onOpenBooking}
              className="hidden sm:inline-flex items-center justify-center px-6 py-3 rounded-full text-[11px] font-semibold uppercase tracking-[0.12em] bg-[#616B47] text-white hover:bg-[#4B5435] hover:shadow-md active:scale-[0.98] transition-all duration-200 focus:outline-none"
            >
              Book Consultation
            </button>

            <button
              onClick={() => setDrawerOpen(!drawerOpen)}
              className="p-2 rounded-lg text-[#2C3026] hover:bg-[#EFECE2] transition-colors focus:outline-none"
              aria-label="Toggle navigation drawer"
            >
              {drawerOpen ? <X className="w-6 h-6 stroke-[1.6]" /> : <Menu className="w-6 h-6 stroke-[1.6]" />}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Editorial Drawer */}
      {drawerOpen && (
        <div className="bg-[#FBF9F4] border-t border-[#E7E2D5] px-6 py-6 shadow-lg animate-fadeIn">
          <div className="max-w-[1380px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2.5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A8073] font-semibold">
                Explore Sections
              </p>
              <div className="flex flex-col space-y-2 text-sm font-medium text-[#2C3026]">
                <button onClick={() => handleNavClick('programs-grid')} className="text-left hover:text-[#616B47]">
                  Personalized Programs (01–06)
                </button>
                <button onClick={() => handleNavClick('the-process')} className="text-left hover:text-[#616B47]">
                  The Renewal Process
                </button>
                <button onClick={() => handleNavClick('expertise-pillars')} className="text-left hover:text-[#616B47]">
                  Clinical Expertise
                </button>
                <button onClick={() => handleNavClick('founder-note')} className="text-left hover:text-[#616B47]">
                  Note from Lovneet Batra
                </button>
                <button onClick={() => handleNavClick('wellness-knowledge')} className="text-left hover:text-[#616B47]">
                  Wellness Resources &amp; Book
                </button>
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A8073] font-semibold">
                Interactive Tools
              </p>
              <div className="flex flex-col space-y-2.5">
                <button
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenQuiz();
                  }}
                  className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#F2EFE6] hover:bg-[#EAE4D5] text-xs font-semibold text-[#233F16] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#616B47]" />
                    Take the Free Health Diagnostic Quiz
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenBooking();
                  }}
                  className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#233F16] hover:bg-[#192F0F] text-xs font-semibold text-white transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#C8D7BB]" />
                    Schedule 1:1 Video Consultation
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                {onOpenArchitecture && (
                  <button
                    onClick={() => {
                      setDrawerOpen(false);
                      onOpenArchitecture();
                    }}
                    className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl border border-[#D2CCBC] hover:bg-[#F2EFE6] text-xs font-medium text-[#5E6459] transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <Server className="w-4 h-4 text-[#616B47]" />
                      Platform Tech Blueprint
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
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
              <Link
                href="/quiz"
                onClick={() => setDrawerOpen(false)}
                className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#233F16] hover:underline inline-flex items-center gap-1"
              >
                Open Full-Page Quiz <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
