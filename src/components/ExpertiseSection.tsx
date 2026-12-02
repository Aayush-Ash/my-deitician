'use client';

import React from 'react';
import { ClipboardList, BookOpen, Mic, FlaskConical, Zap, Heart } from 'lucide-react';
import { EXPERTISE_PILLARS } from '@/data/testimonials';

const ICON_MAP = {
  clipboard: ClipboardList,
  book: BookOpen,
  mic: Mic,
  flask: FlaskConical,
  zap: Zap,
  heart: Heart,
};

export const ExpertiseSection: React.FC = () => {
  return (
    <section id="expertise-pillars" className="w-full bg-[#FBF9F4] pb-16">
      {/* Top Sage Botanical Gradient Banner matching Html -> Body.png */}
      <div className="relative w-full bg-gradient-to-r from-[#8BA179] via-[#A9BC96] to-[#D8DFBA] py-16 px-4 sm:px-6 text-center overflow-hidden">
        <svg
          viewBox="0 0 1200 220"
          fill="none"
          className="absolute inset-0 w-full h-full opacity-20 pointer-events-none text-[#2C421F]"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="130" cy="130" r="65" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="130" cy="130" r="45" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          <path d="M550 20C580 70 640 70 670 20" stroke="currentColor" strokeWidth="1.5" />
          <path d="M1040 40C1080 90 1080 150 1030 190C990 150 990 90 1040 40Z" stroke="currentColor" strokeWidth="1.5" />
        </svg>

        <div className="relative z-10 max-w-2xl mx-auto space-y-3">
          <h2 className="font-serif text-4xl sm:text-5xl text-[#2C3026] leading-[1.08] font-normal">
            Expertise that nourishes <br />
            <span className="italic">real change.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#2C3026]/85 max-w-md mx-auto leading-relaxed">
            A unique blend of clinical science, holistic wisdom and real-life understanding to help you heal your relationship with food and yourself.
          </p>
        </div>
      </div>

      {/* Middle Portrait + Quote & Signature Block */}
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-4 flex justify-center">
            <div className="w-full max-w-[340px] rounded-tl-[24px] rounded-tr-[72px] rounded-bl-[72px] rounded-br-[24px] overflow-hidden shadow-soft">
              <img
                src="/images/cropped/expertise-lovneet.png"
                alt="Clinical Nutritionist Lovneet Batra smiling in an olive green shirt"
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover block"
              />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <p className="font-serif text-xl sm:text-2xl text-[#2C3026] leading-relaxed">
              &ldquo;Every plan I create is deeply personalized, rooted in science and designed around your real life. Because true healing is personal.&rdquo;
            </p>

            <div className="pt-1">
              <p className="font-script text-3xl text-[#616B47]">Lovneet</p>
              <span className="text-rose-400 text-sm">&hearts;</span>
            </div>

            <div className="bg-white/80 border border-[#EAE4D7] rounded-2xl p-4 sm:p-5 space-y-1 text-xs text-[#2C3026] max-w-md">
              <p className="font-semibold">14+ years of experience.</p>
              <p className="font-semibold">Thousands of transformations.</p>
              <p className="font-serif italic text-sm text-[#5E6459] pt-0.5">
                One purpose &ndash; You.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom 6 Vertical Pillar Cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {EXPERTISE_PILLARS.map((pillar) => {
            const Icon = ICON_MAP[pillar.icon];
            return (
              <div
                key={pillar.id}
                className="bg-white rounded-xl border border-[#ECE7DA] p-5 flex flex-col justify-between text-center hover:shadow-soft hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="space-y-3">
                  <div className="w-9 h-9 rounded-full bg-[#F7F4EC] mx-auto flex items-center justify-center text-[#7A8073]">
                    <Icon className="w-4 h-4 stroke-[1.5]" />
                  </div>
                  <h3 className="font-serif text-lg font-medium text-[#2C3026] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-[11px] text-[#666B5F] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#F2EFE6]">
                  <span className="text-[8px] uppercase tracking-[0.14em] text-[#8E9386] font-semibold block">
                    {pillar.footerLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
