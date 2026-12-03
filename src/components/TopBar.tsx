import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';

export const TopBar: React.FC = () => {
  return (
    <div className="w-full bg-[#233F16] text-[#F2EFE6] text-[11px] py-2 px-4 border-b border-[#345424]">
      <div className="max-w-[1380px] mx-auto flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 tracking-wide">
          <Sparkles className="w-3 h-3 text-[#A4BD8F] shrink-0" aria-hidden="true" />
          <span>
            Personalized 1:1 Clinical Nutrition &bull; Online Consultations Worldwide
          </span>
        </p>

        <div className="hidden sm:flex items-center gap-4 text-[10px] uppercase tracking-[0.14em]">
          <Link
            href="/care-finder"
            className="text-[#DCE5D2] hover:text-white transition-colors inline-flex items-center gap-1"
          >
            <span>Take Care Finder (3 Taps)</span>
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </Link>
          <span className="text-[#5C734B]">|</span>
          <Link
            href="/enquire"
            className="text-white font-semibold hover:text-[#A4BD8F] transition-colors"
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </div>
  );
};
