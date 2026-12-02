'use client';

import React from 'react';
import { ArrowRight, Clock, Users, FlaskConical, Ban, Heart, Star, User } from 'lucide-react';

interface BeginWithClaritySectionProps {
  onOpenBooking: () => void;
  onExplorePrograms: () => void;
}

const STEP_PILLS = [
  {
    num: '01',
    title: 'Choose your concern',
    sub: 'PCOS • WEIGHT • GUT',
    icon: Star,
  },
  {
    num: '02',
    title: 'Share your lifestyle',
    sub: 'HABITS • ROUTINE • GOALS',
    icon: User,
  },
  {
    num: '03',
    title: 'Begin your plan',
    sub: 'PERSONALIZED GUIDANCE',
    icon: Star,
  },
];

export const BeginWithClaritySection: React.FC<BeginWithClaritySectionProps> = ({
  onOpenBooking,
  onExplorePrograms,
}) => {
  return (
    <section id="begin-clarity" className="w-full bg-[#FBF9F4] py-16 lg:py-24 border-t border-[#ECE7DA]">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* 3-Column Editorial Layout matching Html -> Body-2.png */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Portrait Image */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="w-full max-w-[274px] rounded-tl-[24px] rounded-tr-[72px] rounded-bl-[72px] rounded-br-[24px] overflow-hidden shadow-soft">
              <img
                src="/images/cropped/writing-lovneet.png"
                alt="Nutritionist Lovneet Batra smiling while writing a personalized nutrition plan at a wooden desk"
                loading="lazy"
                decoding="async"
                className="w-full h-auto block"
              />
            </div>
          </div>

          {/* Center Soft Sand Card */}
          <div className="lg:col-span-4 bg-[#F4F1E8] border border-[#E7E2D5] rounded-3xl p-8 text-center shadow-soft space-y-4">
            <div className="w-9 h-9 rounded-full bg-white border border-[#E2DCCB] mx-auto flex items-center justify-center text-[#616B47]">
              <Clock className="w-4 h-4" />
            </div>

            <p className="text-[9px] uppercase tracking-[0.22em] text-[#7A8073] font-semibold">
              A Private First Step
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-[#2C3026] leading-[1.12] font-normal">
              Begin with <br />
              clarity, <br />
              not pressure.
            </h2>

            <p className="text-xs text-[#5E6459] leading-relaxed">
              Your consultation is a calm conversation about your lifestyle, health concerns, habits and goals &mdash; so your plan feels realistic, personal and deeply supportive.
            </p>

            <p className="font-script text-xl text-[#A88B5A]">
              No crash diets. No judgement. <br /> Just a plan made for you.
            </p>

            <div className="pt-2 space-y-3">
              <button
                onClick={onOpenBooking}
                className="w-full py-3.5 px-6 rounded-full bg-[#1F441E] text-white text-xs font-semibold hover:bg-[#163115] transition-all shadow-sm inline-flex items-center justify-center gap-2"
              >
                <span>Book Your Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={onExplorePrograms}
                className="block mx-auto text-[10px] font-medium text-[#5E6459] hover:text-[#233F16] inline-flex items-center gap-1"
              >
                <span>Or explore programs first</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Right 3 Stacked Soft Oval Pills */}
          <div className="lg:col-span-4 space-y-4">
            {STEP_PILLS.map((pill) => {
              const Icon = pill.icon;
              return (
                <div
                  key={pill.num}
                  className="bg-[#F5F2EA] border border-[#E7E2D5] rounded-full px-6 py-4 flex items-center gap-4 hover:bg-white hover:shadow-card transition-all"
                >
                  <span className="w-7 h-7 rounded-full bg-white border border-[#E0DAC9] text-[#616B47] flex items-center justify-center shrink-0">
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <div className="space-y-0.5">
                    <span className="block text-[9px] font-bold text-[#8E9386]">
                      {pill.num}
                    </span>
                    <h3 className="font-serif text-base font-medium text-[#2C3026] leading-none">
                      {pill.title}
                    </h3>
                    <p className="text-[8px] uppercase tracking-[0.14em] text-[#7A8073] pt-0.5">
                      {pill.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom 4 Micro-Trust Items matching Html -> Body-2.png */}
        <div className="mt-14 pt-8 border-t border-[#E8E2D4] grid grid-cols-2 md:grid-cols-4 gap-6 text-[11px] text-[#5E6459]">
          <div className="flex items-start gap-2.5">
            <Users className="w-4 h-4 text-[#7A8073] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-[#2C3026]">Personalized Care</p>
              <p className="text-[10px] text-[#7A8073]">Designed around your lifestyle.</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <FlaskConical className="w-4 h-4 text-[#7A8073] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-[#2C3026]">Science-backed Guidance</p>
              <p className="text-[10px] text-[#7A8073]">Rooted in clinical nutrition.</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Ban className="w-4 h-4 text-[#7A8073] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-[#2C3026]">No Crash Diets</p>
              <p className="text-[10px] text-[#7A8073]">Sustainable habits only.</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Heart className="w-4 h-4 text-[#7A8073] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-[#2C3026]">Supportive Approach</p>
              <p className="text-[10px] text-[#7A8073]">Empathy, clarity and accountability.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
