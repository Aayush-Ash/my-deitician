'use client';

import React, { useState } from 'react';
import { ArrowRight, Mail, Leaf, Check } from 'lucide-react';
import { Program, PROGRAMS } from '@/data/programs';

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

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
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
        {/* Top 5-Column Grid matching MainFooter.png */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#375528]">
          {/* Col 1: Brand Emblem & Credo */}
          <div className="lg:col-span-4 lg:pr-8 lg:border-r lg:border-[#375528] space-y-5">
            <div className="w-9 h-9 rounded-full border border-[#8BA179]/60 flex items-center justify-center text-[#B8C7A8]">
              <Leaf className="w-4 h-4" />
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

            <div className="flex items-center gap-2 text-[#8BA179]">
              <Leaf className="w-3.5 h-3.5" />
              <Leaf className="w-3.5 h-3.5 rotate-45" />
            </div>

            <p className="text-[11px] text-[#9FB08F] leading-relaxed">
              Nourish your body without <br />
              fear, pressure or restriction.
            </p>
          </div>

          {/* Col 2: EXPLORE */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#A4BD8F] font-semibold">
              Explore
            </h4>
            <div className="w-5 h-[1px] bg-[#4E6B3D]" />
            <ul className="space-y-2.5 text-xs text-[#D5DEC9]">
              <li>
                <button onClick={() => scrollTo('hero')} className="hover:text-white transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('founder-note')} className="hover:text-white transition-colors">
                  About
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('programs-grid')} className="hover:text-white transition-colors">
                  Programs
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('community-stories')} className="hover:text-white transition-colors">
                  Success Stories
                </button>
              </li>
              <li>
                <button onClick={onOpenBooking} className="hover:text-white transition-colors">
                  Consultation
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: PROGRAMS */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#A4BD8F] font-semibold">
              Programs
            </h4>
            <div className="w-5 h-[1px] bg-[#4E6B3D]" />
            <ul className="space-y-2.5 text-xs text-[#D5DEC9] text-left">
              <li>
                <button
                  onClick={() => onSelectProgram ? onSelectProgram(PROGRAMS[0]) : scrollTo('programs-grid')}
                  className="text-left hover:text-white transition-colors"
                >
                  PCOS &amp; Hormonal Health
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectProgram ? onSelectProgram(PROGRAMS[3]) : scrollTo('programs-grid')}
                  className="text-left hover:text-white transition-colors"
                >
                  Weight Wellness
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectProgram ? onSelectProgram(PROGRAMS[5]) : scrollTo('programs-grid')}
                  className="text-left hover:text-white transition-colors"
                >
                  Gut Health
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectProgram ? onSelectProgram(PROGRAMS[1]) : scrollTo('programs-grid')}
                  className="text-left hover:text-white transition-colors"
                >
                  Mother &amp; Child Nutrition
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectProgram ? onSelectProgram(PROGRAMS[4]) : scrollTo('programs-grid')}
                  className="text-left hover:text-white transition-colors"
                >
                  Skin, Hair &amp; Anti-Aging
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: RESOURCES */}
          <div className="lg:col-span-1 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#A4BD8F] font-semibold">
              Resources
            </h4>
            <div className="w-5 h-[1px] bg-[#4E6B3D]" />
            <ul className="space-y-2.5 text-xs text-[#D5DEC9]">
              <li>
                <button onClick={() => scrollTo('wellness-knowledge')} className="hover:text-white transition-colors">
                  Blog
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('wellness-knowledge')} className="hover:text-white transition-colors">
                  Nutrition Reels
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('wellness-knowledge')} className="hover:text-white transition-colors">
                  Podcast
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('community-stories')} className="hover:text-white transition-colors">
                  Media Features
                </button>
              </li>
              <li>
                <button onClick={onOpenQuiz} className="hover:text-white transition-colors">
                  Books
                </button>
              </li>
            </ul>
          </div>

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
              onClick={onOpenBooking}
              className="w-full py-3.5 px-6 rounded-full bg-[#F2EFE6] text-[#233F16] text-xs font-semibold hover:bg-white transition-all shadow-sm inline-flex items-center justify-center gap-2"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <div className="pt-3 border-t border-[#375528] flex items-center gap-2 text-xs text-[#D5DEC9]">
              <Mail className="w-3.5 h-3.5 text-[#A4BD8F]" />
              <span>hello@nutritionbylovneet.com</span>
            </div>
          </div>
        </div>

        {/* Middle Row: Socials, Newsletter Pill & Legal Links */}
        <div className="py-8 border-b border-[#375528] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Social Links */}
          <div className="lg:col-span-4 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-[10px] uppercase tracking-[0.18em] text-[#C5D2B7]">
            <a href="#hero" className="hover:text-white transition-colors">Instagram</a>
            <span className="text-[#5C734B]">&bull;</span>
            <a href="#hero" className="hover:text-white transition-colors">YouTube</a>
            <span className="text-[#5C734B]">&bull;</span>
            <a href="#hero" className="hover:text-white transition-colors">LinkedIn</a>
            <span className="text-[#5C734B]">&bull;</span>
            <a href="#hero" className="hover:text-white transition-colors">Podcast</a>
          </div>

          {/* Newsletter Pill */}
          <div className="lg:col-span-4 lg:border-x lg:border-[#375528] lg:px-6 text-center space-y-3">
            <p className="text-[11px] text-[#C5D2B7] leading-snug">
              Stay nourished with wellness notes <br />
              and practical guidance.
            </p>
            {subscribed ? (
              <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#314B22] text-xs text-[#DCE5D2]">
                <Check className="w-3.5 h-3.5" /> Thank you for subscribing!
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex items-center bg-[#1D3513] border border-[#456235] rounded-full p-1 max-w-xs mx-auto"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 bg-transparent px-3.5 py-1.5 text-xs text-white placeholder:text-[#7E966C] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="w-8 h-8 rounded-full bg-[#616B47] hover:bg-[#7C875F] text-white flex items-center justify-center shrink-0 transition-colors"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

          {/* Legal Links */}
          <div className="lg:col-span-4 flex flex-wrap items-center justify-center lg:justify-end gap-3 text-[10px] uppercase tracking-[0.18em] text-[#C5D2B7]">
            <button onClick={onOpenArchitecture} className="hover:text-white transition-colors">
              Privacy Policy
            </button>
            <span className="text-[#5C734B]">&bull;</span>
            <button onClick={onOpenArchitecture} className="hover:text-white transition-colors">
              Terms
            </button>
            <span className="text-[#5C734B]">&bull;</span>
            <button onClick={onOpenArchitecture} className="hover:text-white transition-colors">
              Disclaimer
            </button>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-7 text-center">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#8DA07E]">
            &copy; {new Date().getFullYear()} Nutrition by Lovneet. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
