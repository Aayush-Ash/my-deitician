'use client';

import React from 'react';
import { Sparkles, Heart, Shield, Code, Server, ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenQuiz: () => void;
  onOpenArchitecture: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenBooking,
  onOpenQuiz,
  onOpenArchitecture,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#0D3B22] text-[#FFF8F0] pt-12 pb-8 px-4 sm:px-6 lg:px-8 border-t border-emerald-900">
      <div className="max-w-[1520px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-emerald-800/60">
          {/* Col 1: Brand & Credo */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-400/20 flex items-center justify-center border border-emerald-400/30">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4 text-emerald-300"
                >
                  <path d="M11 20A7 7 0 0 1 4 13C4 9.13 7.13 6 11 6c.9 0 1.76.17 2.56.49M11 20c3.87 0 7-3.13 7-7 0-.9-.17-1.76-.49-2.56M11 20v-9" />
                  <path d="M20 4c-3.5 0-6.5 2-8 5 3 0 6 1 8 4 0-3 1-6 4-8-1.33-.67-2.67-1-4-1z" fill="#4ADE80" stroke="#34D399" />
                </svg>
              </div>
              <span className="text-2xl font-serif font-bold text-white tracking-tight">
                MyDietician
              </span>
            </div>

            <p className="text-xs sm:text-sm text-emerald-100/80 max-w-sm leading-relaxed">
              Evidence-based, personalized clinical nutrition designed to heal metabolic disorders, balance endocrine hormones, and foster lifelong vitality without starvation.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <button
                onClick={onOpenArchitecture}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-900/60 hover:bg-emerald-800 text-[11px] font-semibold text-emerald-200 border border-emerald-700/60 transition-colors"
              >
                <Server className="w-3.5 h-3.5 text-emerald-300" />
                <span>View Tech Architecture Blueprint (Steps 1–6)</span>
              </button>
            </div>
          </div>

          {/* Col 2: Clinical Programs */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-wider text-emerald-300 font-sans">
              Clinical Programs
            </h4>
            <ul className="space-y-2 text-xs text-emerald-100/80">
              <li>Weight Management Protocol</li>
              <li>PCOS &amp; Hormonal Balance</li>
              <li>Maternal &amp; Postpartum Care</li>
              <li>Kids &amp; Family Nutrition</li>
              <li>Anti-Inflammatory Skin Glow</li>
              <li>5R Gut Microbiome Reboot</li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation & CTAs */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-wider text-emerald-300 font-sans">
              Take Action
            </h4>
            <div className="space-y-2.5">
              <button
                onClick={onOpenBooking}
                className="w-full py-2.5 rounded-full bg-[#FFF8F0] text-[#0D3B22] font-semibold text-xs hover:bg-white transition-colors"
              >
                Book 1:1 Video Consultation
              </button>
              <button
                onClick={onOpenQuiz}
                className="w-full py-2.5 rounded-full border border-emerald-400 text-emerald-100 font-semibold text-xs hover:bg-emerald-900/40 transition-colors"
              >
                Take Free Health Diagnostic Quiz
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/70">
          <p>© {new Date().getFullYear()} MyDietician Inc. All medical and nutrition protocols are evidence-based.</p>
          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

