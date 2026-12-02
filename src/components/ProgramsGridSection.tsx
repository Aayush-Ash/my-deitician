'use client';

import React from 'react';
import { ArrowRight, Leaf } from 'lucide-react';
import { PROGRAMS, Program } from '@/data/programs';

interface ProgramsGridSectionProps {
  onSelectProgram: (program: Program) => void;
  onOpenQuiz: () => void;
}

export const ProgramsGridSection: React.FC<ProgramsGridSectionProps> = ({
  onSelectProgram,
  onOpenQuiz,
}) => {
  return (
    <section id="programs-grid" className="w-full bg-[#FBF9F4] py-16 lg:py-24">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Eyebrow & Editorial Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-14">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#7A8073] font-semibold">
            Personalized Wellness Programs
          </p>

          {/* Centered hairline with small leaf divider */}
          <div className="flex items-center justify-center gap-3">
            <span className="w-12 h-[1px] bg-[#DFD9C9]" />
            <Leaf className="w-3.5 h-3.5 text-[#616B47] fill-[#616B47]/20" />
            <span className="w-12 h-[1px] bg-[#DFD9C9]" />
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl text-[#2C3026] leading-[1.08] font-normal">
            Care designed <br />
            around your <span className="italic">real life.</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#5E6459] leading-relaxed max-w-lg mx-auto pt-1">
            No two bodies, routines or journeys are the same. Your plan is thoughtfully crafted around your lifestyle, hormones, habits and stress levels—rooted in science and designed for long-term healing.
          </p>
        </div>

        {/* 3x2 Program Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PROGRAMS.map((program) => (
            <div
              key={program.id}
              onClick={() => onSelectProgram(program)}
              className="group cursor-pointer bg-[#F2EFE6] rounded-[24px] overflow-hidden flex flex-col justify-between border border-[#EAE4D6] hover:shadow-lift hover:-translate-y-1 transition-all duration-300"
            >
              {/* Card Top Copy */}
              <div className="p-7 pb-5 space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-[#4B5535] text-white text-[9px] font-semibold uppercase tracking-[0.14em]">
                  {program.categoryPill}
                </span>

                <div className="pt-2">
                  <span className="block font-serif text-sm text-[#848879] font-medium">
                    {program.number}
                  </span>
                  <h3 className="font-serif text-2xl text-[#2C3026] leading-snug mt-0.5 group-hover:text-[#233F16] transition-colors">
                    {program.title}
                  </h3>
                </div>

                <p className="text-xs text-[#666B5F] leading-relaxed min-h-[44px]">
                  {program.shortDesc}
                </p>

                <div className="pt-1">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#2C3026] group-hover:text-[#616B47] transition-colors">
                    <span>See Program</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>

              {/* Card Bottom Lifestyle Photo */}
              <div className={program.imageAlign === 'left' ? 'pr-12 pt-1' : 'pt-1'}>
                <div
                  className={`relative aspect-[16/10] overflow-hidden bg-[#E5E0D3] ${
                    program.imageAlign === 'left' ? 'rounded-tr-[18px]' : ''
                  }`}
                >
                  <img
                    src={program.image}
                    alt={`${program.title} — ${program.categoryPill.toLowerCase()} nutrition program`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Floating "Not sure where to begin?" Callout Bar matching Html -> Body-1.png */}
        <div className="mt-10 bg-white rounded-2xl border border-[#EAE4D7] shadow-soft px-6 py-5 flex flex-col lg:flex-row items-center justify-between gap-5">
          {/* Left Icon & Text */}
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-11 h-11 rounded-full bg-[#F2EFE6] border border-[#E2DCCB] flex items-center justify-center shrink-0">
              <Leaf className="w-5 h-5 text-[#616B47]" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-medium text-[#2C3026]">
                Not sure where to begin?
              </h4>
              <p className="text-xs text-[#666B5F]">
                Start with a personalized consultation and we&apos;ll guide you to the right plan.
              </p>
            </div>
          </div>

          {/* Center Dark Green Pill CTA */}
          <button
            onClick={onOpenQuiz}
            className="px-7 py-3.5 rounded-full bg-[#1F441E] text-white text-xs font-semibold tracking-wide hover:bg-[#163115] hover:shadow-md active:scale-[0.98] transition-all inline-flex items-center gap-2 shrink-0"
          >
            <span>Help Me Choose My Plan</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Right Overlapping Client Avatars */}
          <div className="flex items-center gap-3 shrink-0">
            <img
              src="/images/cropped/avatars-3.png"
              alt="Portraits of three clients transformed through Nutrition by Lovneet programs"
              loading="lazy"
              decoding="async"
              className="h-9 w-auto object-contain"
            />
            <div className="text-[11px] leading-tight text-[#5E6459]">
              <span className="font-bold text-[#2C3026] block">25K+ women</span>
              <span>transformed <br />their health</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
