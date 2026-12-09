import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const APPROACH_STEPS = [
  {
    roman: 'I',
    title: 'Listen & assess',
    detail:
      'Every consultation opens with your story—sleep, appetite rhythms, cravings, stress load, and what past plans missed.',
  },
  {
    roman: 'II',
    title: 'Review labs & habits',
    detail:
      'We read hormonal, thyroid, lipid, insulin, and micronutrient markers carefully together rather than guessing from averages.',
  },
  {
    roman: 'III',
    title: 'Build around your kitchen',
    detail:
      'Your meal structure grows out of your family cooking style, work schedule, travel calendar, and comforting Indian staples.',
  },
  {
    roman: 'IV',
    title: 'Adjust together',
    detail:
      'Structured check-ins adapt naturally around periods, travel weeks, and progress milestones until steady habits hold on their own.',
  },
];

export const ProcessTrustSection: React.FC = () => {
  return (
    <section className="dark-band py-16 sm:py-20">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
        {/* Heading */}
        <div className="max-w-2xl space-y-3">
          <div className="flex items-center gap-3">
            <span className="eyebrow-hairline" />
            <p className="eyebrow-tracked text-[#C6A24A]">The Approach</p>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-light text-white leading-tight">
            Four steps. One clinician. <br className="hidden sm:inline" />
            <span className="italic text-[#DCEBE4]">No guesswork.</span>
          </h2>
        </div>

        {/* 4 Glass Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {APPROACH_STEPS.map((item) => (
            <div
              key={item.roman}
              className="glass-dark rounded-[22px] p-6 sm:p-7 space-y-3"
            >
              <span className="inline-block font-serif text-2xl italic text-[#C6A24A]">
                {item.roman}
              </span>
              <h3 className="font-serif text-xl font-normal text-white">
                {item.title}
              </h3>
              <p className="text-sm text-[#FAF8F3]/75 font-light leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Sage Care Finder Callout Card */}
        <div className="rounded-[22px] bg-[#DCEBE4] border border-[#BFD6CC] p-7 sm:p-9 text-[#1C3358] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="eyebrow-tracked text-[#0F3D35]">Care Finder</p>
            <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#1C3358]">
              Not sure which program fits what you&apos;re feeling?
            </h3>
            <p className="text-sm sm:text-base text-[#1C3358]/80 font-light">
              Answer three calm taps to see your starting point—plus one
              practical kitchen habit you can try today.
            </p>
          </div>

          <Link
            href="/care-finder"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#197A6B] text-white text-sm font-medium hover:bg-[#136054] transition-colors shrink-0 shadow-sm"
          >
            <span>Start the Care Finder</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};
