'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';

export const PressBar: React.FC = () => {
  return (
    <div className="w-full bg-[#EFECE2] border-y border-[#E4DFD2] py-6">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left "AS FEATURED IN" indicator */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A8073] font-semibold">
              As Featured In
            </span>
            <span className="w-8 h-[1px] bg-[#C8C2B2]" />
            <ArrowRight className="w-3 h-3 text-[#7A8073]" />
          </div>

          {/* Publication Wordmarks */}
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-8 lg:gap-x-14 gap-y-3 text-[#4B4E46]">
            <span className="font-serif text-xl sm:text-2xl tracking-[0.06em] font-semibold">
              VOGUE
            </span>
            <span className="font-serif text-lg sm:text-xl tracking-[0.14em] font-semibold">
              FEMINA
            </span>
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight">
              Forbes
            </span>
            <div className="flex items-center gap-1.5">
              <span className="bg-[#4B4E46] text-[#EFECE2] text-[10px] font-bold px-1.5 py-0.5 leading-none">
                HT
              </span>
              <span className="font-serif text-xs sm:text-sm font-medium">
                Hindustan Times
              </span>
            </div>
            <div className="text-center leading-none">
              <span className="block text-[8px] uppercase tracking-[0.2em] font-semibold">
                INDIA
              </span>
              <span className="font-serif text-sm sm:text-base font-bold tracking-wide">
                TODAY
              </span>
            </div>
            <div className="text-center leading-none">
              <span className="block text-sm sm:text-base font-extrabold tracking-tight">
                TRS
              </span>
              <span className="block text-[7px] uppercase tracking-[0.08em] text-[#6A6E65]">
                THE RANVEER SHOW <br /> PODCAST GUEST
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
