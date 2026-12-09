import React from 'react';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';

export const BeginWithClaritySection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#FAF8F3]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="dark-band rounded-[22px] p-8 sm:p-12 lg:p-16 text-center space-y-6 shadow-lift">
          <p className="eyebrow-tracked text-[#C6A24A] mx-auto">
            Ready When You Are
          </p>

          <h2 className="font-serif text-3xl sm:text-5xl font-light text-white max-w-2xl mx-auto leading-tight">
            Begin with a <span className="italic text-[#DCEBE4]">conversation.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#FAF8F3]/80 font-light max-w-xl mx-auto leading-relaxed">
            No checkout screens, pricing tiers, or rigid slots first. Share what
            you are hoping to shift, and our care team will guide you calmly.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <Link
              href="/enquire"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#197A6B] text-white text-sm font-medium hover:bg-[#136054] transition-colors shadow-sm"
            >
              <span>Request a consultation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href="https://wa.me/919811000000?text=Hello%20Nutrition%20by%20Lovneet%2C%20I%20would%20like%20to%20enquire%20about%20a%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-white/25 bg-white/10 text-white text-sm font-normal hover:bg-white/15 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp the care team</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
