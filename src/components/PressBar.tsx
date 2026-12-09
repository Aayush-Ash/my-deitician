import React from 'react';
import Link from 'next/link';

const PRESS_ITEMS = [
  'VOGUE INDIA',
  'FEMINA',
  'FORBES INDIA',
  'HINDUSTAN TIMES',
  'INDIA TODAY',
  'THE RANVEER SHOW',
];

export const PressBar: React.FC = () => {
  return (
    <section
      aria-label="Press appearances"
      className="bg-[#E8EEF2] border-y border-[#1C3358]/10 py-4 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <span className="eyebrow-tracked text-[#6D5A28] shrink-0">
            As featured in
          </span>

          {/* Desktop Static Crisp Strip */}
          <div className="hidden md:flex items-center justify-between flex-1 pl-8 gap-6">
            {PRESS_ITEMS.map((item) => (
              <Link
                key={item}
                href="/about#recognition"
                className="font-serif text-sm lg:text-base tracking-[0.14em] text-[#1C3358]/75 hover:text-[#197A6B] transition-colors whitespace-nowrap"
              >
                {item}
              </Link>
            ))}
          </div>

          {/* Mobile Touch-Pausing Marquee */}
          <div className="md:hidden overflow-hidden relative w-full">
            <div className="flex w-max gap-8 animate-press-marquee">
              {[...PRESS_ITEMS, ...PRESS_ITEMS].map((item, idx) => (
                <Link
                  key={`${item}-${idx}`}
                  href="/about#recognition"
                  className="font-serif text-sm tracking-[0.14em] text-[#1C3358]/80 whitespace-nowrap"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
