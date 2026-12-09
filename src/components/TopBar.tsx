import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const TopBar: React.FC = () => {
  return (
    <div className="w-full bg-[#0F3D35] text-[#FAF8F3]/90 text-xs py-2 px-4 border-b border-white/10">
      <div className="max-w-[1320px] mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-2 text-center sm:text-left">
        <p className="font-light tracking-wide">
          Online consultations for clients in India and worldwide.
        </p>

        <Link
          href="/enquire"
          className="inline-flex items-center gap-1.5 text-[#DCEBE4] hover:text-white font-medium transition-colors"
        >
          <span>Request a consultation</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
};
