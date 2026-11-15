'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Calendar, Sparkles, PhoneCall } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenQuiz: () => void;
  onNavigateSection?: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBooking,
  onOpenQuiz,
  onNavigateSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'about' | 'programs' | 'recipes' | 'blog'>('home');

  const handleNavClick = (tab: 'home' | 'about' | 'programs' | 'recipes' | 'blog', sectionId?: string) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    if (sectionId && onNavigateSection) {
      onNavigateSection(sectionId);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0D3B22] text-white shadow-md transition-colors">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={() => handleNavClick('home', 'hero')}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-full bg-emerald-400/20 flex items-center justify-center border border-emerald-400/30 group-hover:scale-105 transition-transform">
              {/* Custom Organic Sprout Leaf Icon */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-emerald-300"
              >
                <path d="M11 20A7 7 0 0 1 4 13C4 9.13 7.13 6 11 6c.9 0 1.76.17 2.56.49M11 20c3.87 0 7-3.13 7-7 0-.9-.17-1.76-.49-2.56M11 20v-9" />
                <path d="M20 4c-3.5 0-6.5 2-8 5 3 0 6 1 8 4 0-3 1-6 4-8-1.33-.67-2.67-1-4-1z" fill="#4ADE80" stroke="#34D399" />
              </svg>
            </div>
            <span className="text-xl sm:text-2xl font-serif tracking-tight font-semibold text-[#FFF8F0] group-hover:text-emerald-200 transition-colors">
              MyDietician
            </span>
          </Link>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-10 text-[15px] font-medium">
            <button
              onClick={() => handleNavClick('home', 'hero')}
              className={`relative py-1.5 transition-colors focus:outline-none ${
                activeTab === 'home' ? 'text-white' : 'text-emerald-100/80 hover:text-white'
              }`}
            >
              Home
              {activeTab === 'home' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FFF8F0] rounded-full" />
              )}
            </button>

            <button
              onClick={() => handleNavClick('about', 'founder')}
              className={`relative py-1.5 transition-colors focus:outline-none ${
                activeTab === 'about' ? 'text-white' : 'text-emerald-100/80 hover:text-white'
              }`}
            >
              About
              {activeTab === 'about' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FFF8F0] rounded-full" />
              )}
            </button>

            <button
              onClick={() => handleNavClick('programs', 'programs-carousel')}
              className={`relative py-1.5 transition-colors focus:outline-none ${
                activeTab === 'programs' ? 'text-white' : 'text-emerald-100/80 hover:text-white'
              }`}
            >
              Our Programs
              {activeTab === 'programs' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FFF8F0] rounded-full" />
              )}
            </button>

            <button
              onClick={() => handleNavClick('recipes', 'recipes-preview')}
              className={`relative py-1.5 transition-colors focus:outline-none ${
                activeTab === 'recipes' ? 'text-white' : 'text-emerald-100/80 hover:text-white'
              }`}
            >
              Recipes
              {activeTab === 'recipes' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FFF8F0] rounded-full" />
              )}
            </button>

            <button
              onClick={() => handleNavClick('blog', 'faq-section')}
              className={`relative py-1.5 transition-colors focus:outline-none ${
                activeTab === 'blog' ? 'text-white' : 'text-emerald-100/80 hover:text-white'
              }`}
            >
              Blog
              {activeTab === 'blog' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FFF8F0] rounded-full" />
              )}
            </button>
          </nav>

          {/* Right Action: Book Consultation Button */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenBooking}
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full text-sm font-medium bg-[#FFF8F0] text-[#0D3B22] hover:bg-white hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              Book Consultation
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenBooking}
              className="px-3.5 py-1.5 text-xs font-semibold rounded-full bg-[#FFF8F0] text-[#0D3B22]"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-emerald-100 hover:text-white hover:bg-emerald-900/40 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#092918] border-t border-emerald-900/60 px-5 pt-3 pb-6 space-y-3">
          <button
            onClick={() => handleNavClick('home', 'hero')}
            className="block w-full text-left py-2 text-base font-medium text-white hover:text-emerald-300"
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick('about', 'founder')}
            className="block w-full text-left py-2 text-base font-medium text-emerald-100 hover:text-white"
          >
            About Dr. Jenkins
          </button>
          <button
            onClick={() => handleNavClick('programs', 'programs-carousel')}
            className="block w-full text-left py-2 text-base font-medium text-emerald-100 hover:text-white"
          >
            Our Programs (6 Tracks)
          </button>
          <button
            onClick={() => handleNavClick('recipes', 'recipes-preview')}
            className="block w-full text-left py-2 text-base font-medium text-emerald-100 hover:text-white"
          >
            Healthy Recipes
          </button>
          <button
            onClick={() => handleNavClick('blog', 'faq-section')}
            className="block w-full text-left py-2 text-base font-medium text-emerald-100 hover:text-white"
          >
            Nutrition Blog & FAQs
          </button>

          <div className="pt-3 border-t border-emerald-800/60 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuiz();
              }}
              className="w-full py-2.5 rounded-full text-sm font-semibold border border-emerald-400 text-emerald-100 hover:bg-emerald-800/50 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-emerald-300" /> Take the Free Quiz
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-2.5 rounded-full text-sm font-semibold bg-[#FFF8F0] text-[#0D3B22] flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" /> Book Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

