'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Mail, Leaf, Check, Share2 } from 'lucide-react';
import { Program, PROGRAMS } from '@/data/programs';
import { trackEvent } from '@/lib/analytics';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenQuiz: () => void;
  onOpenArchitecture: () => void;
  onNavigateSection?: (sectionId: string) => void;
  onSelectProgram?: (program: Program) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenBooking,
  onOpenQuiz,
  onOpenArchitecture,
  onNavigateSection,
  onSelectProgram,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [shared, setShared] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    trackEvent('newsletter_subscribe', { location: 'footer' });
    setSubscribed(true);
    setEmail('');
  };

  const handleShareSite = async () => {
    trackEvent('social_share', { location: 'footer' });
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Nutrition by Lovneet',
          text: 'Personalized clinical nutrition rooted in science and Indian wisdom.',
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShared(true);
      setTimeout(() => setShared(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  const scrollTo = (id: string) => {
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full bg-[#233F16] text-[#F2EFE6] pt-16 pb-10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top 5-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#375528]">
          {/* Col 1: Brand Emblem & Credo */}
          <div className="lg:col-span-4 lg:pr-8 lg:border-r lg:border-[#375528] space-y-5">
            <div className="w-9 h-9 rounded-full border border-[#8BA179]/60 flex items-center justify-center text-[#B8C7A8]">
              <Leaf className="w-4 h-4" aria-hidden="true" />
            </div>

            <div>
              <span className="block text-[9px] uppercase tracking-[0.28em] text-[#B8C7A8] font-semibold">
                Nutrition By
              </span>
              <span className="block font-serif text-3xl tracking-[0.18em] text-[#FAF7F0] mt-1">
                LOVNEET
              </span>
              <div className="w-10 h-[1px] bg-[#6E7855] mt-3" />
            </div>

            <p className="text-xs sm:text-sm text-[#D5DEC9] leading-relaxed max-w-xs">
              Personalized nutrition rooted in science, empathy and{' '}
              <span className="text-[#A4BD8F]">real-life healing.</span>
            </p>

            <div className="flex items-center gap-2 text-[#8BA179]" aria-hidden="true">
              <Leaf className="w-3.5 h-3.5" />
              <Leaf className="w-3.5 h-3.5 rotate-45" />
            </div>

            <p className="text-[11px] text-[#B8C7A8] leading-relaxed">
              Nourish your body without <br />
              fear, pressure or restriction.
            </p>
          </div>

          {/* Col 2: EXPLORE */}
          <nav aria-label="Footer explore links" className="lg:col-span-2 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#A4BD8F] font-semibold">
              Explore
            </h4>
            <div className="w-5 h-[1px] bg-[#4E6B3D]" />
            <ul className="space-y-2.5 text-xs text-[#D5DEC9]">
              <li>
                <button type="button" onClick={() => scrollTo('hero')} className="hover:text-white transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('founder-note')} className="hover:text-white transition-colors">
                  About
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('programs-grid')} className="hover:text-white transition-colors">
                  Programs
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('community-stories')} className="hover:text-white transition-colors">
                  Success Stories
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('faq')} className="hover:text-white transition-colors">
                  FAQ
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenBooking} className="hover:text-white transition-colors">
                  Consultation
                </button>
              </li>
            </ul>
          </nav>

          {/* Col 3: PROGRAMS */}
          <nav aria-label="Footer program links" className="lg:col-span-2 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#A4BD8F] font-semibold">
              Programs
            </h4>
            <div className="w-5 h-[1px] bg-[#4E6B3D]" />
            <ul className="space-y-2.5 text-xs text-[#D5DEC9] text-left">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectProgram ? onSelectProgram(PROGRAMS[0]) : scrollTo('programs-grid')}
                  className="text-left hover:text-white transition-colors"
                >
                  PCOS &amp; Hormonal Health
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectProgram ? onSelectProgram(PROGRAMS[3]) : scrollTo('programs-grid')}
                  className="text-left hover:text-white transition-colors"
                >
                  Weight Wellness
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectProgram ? onSelectProgram(PROGRAMS[5]) : scrollTo('programs-grid')}
                  className="text-left hover:text-white transition-colors"
                >
                  Gut Health
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectProgram ? onSelectProgram(PROGRAMS[1]) : scrollTo('programs-grid')}
                  className="text-left hover:text-white transition-colors"
                >
                  Mother &amp; Child Nutrition
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectProgram ? onSelectProgram(PROGRAMS[4]) : scrollTo('programs-grid')}
                  className="text-left hover:text-white transition-colors"
                >
                  Skin, Hair &amp; Anti-Aging
                </button>
              </li>
            </ul>
          </nav>

          {/* Col 4: RESOURCES */}
          <nav aria-label="Footer resource links" className="lg:col-span-1 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#A4BD8F] font-semibold">
              Resources
            </h4>
            <div className="w-5 h-[1px] bg-[#4E6B3D]" />
            <ul className="space-y-2.5 text-xs text-[#D5DEC9]">
              <li>
                <button type="button" onClick={() => scrollTo('wellness-knowledge')} className="hover:text-white transition-colors">
                  Blog
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('wellness-knowledge')} className="hover:text-white transition-colors">
                  Recipes
                </button>
              </li>
              <li>
                <Link href="/quiz" className="hover:text-white transition-colors">
                  Health Quiz
                </Link>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('community-stories')} className="hover:text-white transition-colors">
                  Media Features
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenQuiz} className="hover:text-white transition-colors">
                  Books
                </button>
              </li>
            </ul>
          </nav>

          {/* Col 5: Begin with clarity CTA */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-2xl text-[#FAF7F0] font-normal">
              Begin with <span className="italic text-[#A4BD8F]">clarity</span>
            </h4>
            <div className="w-6 h-[1px] bg-[#4E6B3D]" />

            <p className="text-xs text-[#C5D2B7] leading-relaxed">
              Book a personalized consultation and take the first calm step toward sustainable wellness.
            </p>

            <button
              type="button"
              onClick={() => {
                trackEvent('book_consultation', { source: 'footer_cta' });
                onOpenBooking();
              }}
              className="w-full py-3.5 px-6 rounded-full bg-[#F2EFE6] text-[#233F16] text-xs font-semibold hover:bg-white transition-all shadow-sm inline-flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <div className="pt-3 border-t border-[#375528] flex items-center gap-2 text-xs text-[#D5DEC9]">
              <Mail className="w-3.5 h-3.5 text-[#A4BD8F]" aria-hidden="true" />
              <a
                href="mailto:hello@nutritionbylovneet.com"
                className="hover:text-white hover:underline"
              >
                hello@nutritionbylovneet.com
              </a>
            </div>
          </div>
        </div>

        {/* Middle Row: Share & Socials, Newsletter Pill & Legal Links */}
        <div className="py-8 border-b border-[#375528] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Social & Share Links */}
          <div className="lg:col-span-4 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-[10px] uppercase tracking-[0.18em] text-[#C5D2B7]">
            <button
              type="button"
              onClick={handleShareSite}
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <Share2 className="w-3 h-3" aria-hidden="true" />
              <span>{shared ? 'Link Copied' : 'Share Site'}</span>
            </button>
            <span className="text-[#5C734B]">&bull;</span>
            <button type="button" onClick={() => scrollTo('wellness-knowledge')} className="hover:text-white transition-colors">
              Reels
            </button>
            <span className="text-[#5C734B]">&bull;</span>
            <button type="button" onClick={() => scrollTo('wellness-knowledge')} className="hover:text-white transition-colors">
              Podcast
            </button>
            <span className="text-[#5C734B]">&bull;</span>
            <button type="button" onClick={onOpenArchitecture} className="hover:text-white transition-colors">
              Blueprint
            </button>
          </div>

          {/* Newsletter Pill */}
          <div className="lg:col-span-4 lg:border-x lg:border-[#375528] lg:px-6 text-center space-y-3">
            <label htmlFor="footer-newsletter-email" className="block text-[11px] text-[#C5D2B7] leading-snug">
              Stay nourished with wellness notes <br />
              and practical guidance.
            </label>
            {subscribed ? (
              <div
                role="status"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#314B22] text-xs text-[#DCE5D2]"
              >
                <Check className="w-3.5 h-3.5" aria-hidden="true" /> Thank you for subscribing!
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex items-center bg-[#1D3513] border border-[#456235] rounded-full p-1 max-w-xs mx-auto"
              >
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 bg-transparent px-3.5 py-1.5 text-xs text-white placeholder:text-[#98AF86] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="w-8 h-8 rounded-full bg-[#616B47] hover:bg-[#7C875F] text-white flex items-center justify-center shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>

          {/* Legal Links */}
          <div className="lg:col-span-4 flex flex-wrap items-center justify-center lg:justify-end gap-3 text-[10px] uppercase tracking-[0.18em] text-[#C5D2B7]">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="text-[#5C734B]">&bull;</span>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
            <span className="text-[#5C734B]">&bull;</span>
            <Link href="/disclaimer" className="hover:text-white transition-colors">
              Disclaimer
            </Link>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-7 text-center">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#A4BD8F]">
            &copy; {new Date().getFullYear()} Nutrition by Lovneet. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
