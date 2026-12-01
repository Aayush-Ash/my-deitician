'use client';

import React from 'react';
import { ArrowRight, User, Star, Heart } from 'lucide-react';

interface HeroSectionProps {
  onBookConsultation: () => void;
  onExplorePrograms: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBookConsultation,
  onExplorePrograms,
}) => {
  return (
    <section id="hero" className="w-full bg-[#FBF9F4] pt-10 pb-14 lg:pt-12 lg:pb-16">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline, CTAs & 3 Stat Dividers */}
          <div className="lg:col-span-6 space-y-7">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#7A8073] font-medium">
              Clinical Nutritionist &bull; Author &bull; Mother
            </p>

            <h1 className="font-serif text-5xl sm:text-6xl xl:text-[68px] font-normal text-[#2C3026] leading-[1.03] tracking-tight">
              Heal your <br />
              relationship <br />
              <span className="italic text-[#68734A]">with food.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#5E6459] max-w-md leading-relaxed font-normal">
              Science-backed nutrition rooted in Indian wisdom to help you feel better, inside out.
            </p>

            {/* Two Pill CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                onClick={onBookConsultation}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#1F441E] text-white text-[11px] font-semibold uppercase tracking-[0.13em] hover:bg-[#163115] hover:shadow-lg active:scale-[0.98] transition-all"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={onExplorePrograms}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-transparent text-[#2C3026] border border-[#D2CCBC] text-[11px] font-semibold uppercase tracking-[0.13em] hover:bg-[#F2EFE6] hover:border-[#ABA390] active:scale-[0.98] transition-all"
              >
                <span>Explore Programs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* 3 Stat Blocks with Vertical Hairlines */}
            <div className="pt-5 grid grid-cols-3 gap-4 sm:gap-6 max-w-lg">
              <div className="pr-3 sm:pr-5 border-r border-[#E4DFD2] space-y-1.5">
                <User className="w-3.5 h-3.5 text-[#7A8073] stroke-[1.6]" />
                <p className="font-serif text-2xl sm:text-[28px] text-[#2C3026] leading-none">
                  10K+
                </p>
                <p className="text-[9px] uppercase tracking-[0.12em] text-[#7A8073] leading-snug font-medium">
                  Clients <br />Transformed
                </p>
              </div>

              <div className="pr-3 sm:pr-5 border-r border-[#E4DFD2] space-y-1.5">
                <Star className="w-3.5 h-3.5 text-[#7A8073] stroke-[1.6]" />
                <p className="font-serif text-2xl sm:text-[28px] text-[#2C3026] leading-none">
                  14+
                </p>
                <p className="text-[9px] uppercase tracking-[0.12em] text-[#7A8073] leading-snug font-medium">
                  Years of <br />Experience
                </p>
              </div>

              <div className="space-y-1.5">
                <Heart className="w-3.5 h-3.5 text-[#7A8073] stroke-[1.6]" />
                <p className="font-serif text-2xl sm:text-[28px] text-[#2C3026] leading-none">
                  100%
                </p>
                <p className="text-[9px] uppercase tracking-[0.12em] text-[#7A8073] leading-snug font-medium">
                  Holistic &amp; <br />Individualized Care
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Exact Hero Portrait from Main.png */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[606px] rounded-[28px] overflow-hidden shadow-soft">
              <img
                src="/images/cropped/hero-lovneet.png"
                alt="Nutritionist Lovneet Batra in lab coat with fresh whole foods"
                className="w-full h-auto object-cover block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
