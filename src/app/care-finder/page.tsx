'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowLeft, Sparkles, Check, Video, RotateCcw } from 'lucide-react';
import { PROGRAMS, getProgramBySlug } from '@/data/programs';
import { trackEvent } from '@/lib/analytics';

const TAP_GOALS = [
  { label: 'Sustainable Weight & Metabolism', programSlug: 'weight-metabolic', sub: 'Release weight without restriction' },
  { label: 'PCOS, Thyroid & Hormonal Balance', programSlug: 'hormonal', sub: 'Cycle harmony & insulin care' },
  { label: 'Pregnancy, Postpartum & Motherhood', programSlug: 'mothers', sub: 'Trimester & recovery nourishment' },
  { label: 'Gut Healing, Bloating & Energy', programSlug: 'gut-holistic', sub: 'Microbiome & daily vitality' },
  { label: 'Clear Skin, Hair & Anti-Aging', programSlug: 'skin-hair', sub: 'Nourish cellular radiance' },
  { label: 'Child Nutrition & Immunity', programSlug: 'children', sub: 'Healthy habits for little ones' },
];

const TAP_DIETS = [
  'Vegetarian (Home-Cooked Indian)',
  'Eggetarian',
  'Non-Vegetarian',
  '100% Vegan / Plant-Based',
  'Jain / Satvic',
];

const TAP_CHALLENGES = [
  'Bloating, acidity, or sluggish digestion',
  'Afternoon fatigue & sugar cravings',
  'Stubborn plateaus despite eating less',
  'Irregular cycles or hormonal breakouts',
  'Postpartum depletion or picky family meals',
];

export default function CareFinderPage() {
  const [tapStep, setTapStep] = useState<1 | 2 | 3 | 4>(1);
  const [goalChoice, setGoalChoice] = useState<(typeof TAP_GOALS)[number] | null>(null);
  const [dietChoice, setDietChoice] = useState<string>('');
  const [challengeChoice, setChallengeChoice] = useState<string>('');

  const handleGoalTap = (goal: (typeof TAP_GOALS)[number]) => {
    setGoalChoice(goal);
    setTapStep(2);
  };

  const handleDietTap = (diet: string) => {
    setDietChoice(diet);
    setTapStep(3);
  };

  const handleChallengeTap = (challenge: string) => {
    setChallengeChoice(challenge);
    trackEvent('quiz_completed', {
      goal: goalChoice?.label || '',
      diet: dietChoice,
    });
    setTapStep(4);
  };

  const resetFinder = () => {
    setTapStep(1);
    setGoalChoice(null);
    setDietChoice('');
    setChallengeChoice('');
  };

  const matchedProgram =
    getProgramBySlug(goalChoice?.programSlug || 'weight-metabolic') || PROGRAMS[0];

  const prefilledEnquiryHref = `/enquire?program=${encodeURIComponent(
    matchedProgram.slug
  )}&goal=${encodeURIComponent(goalChoice?.label || '')}&diet=${encodeURIComponent(
    dietChoice
  )}&challenge=${encodeURIComponent(challengeChoice)}`;

  return (
    <div className="bg-[#FBF9F4] py-12 lg:py-20">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFECE2] border border-[#DFD9C9] text-[10px] uppercase tracking-[0.2em] font-semibold text-[#616B47]">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Care Finder &bull; Goal-Led &amp; Motivating</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl text-[#2C3026] font-normal">
            {tapStep < 4 ? (
              <>
                Find your plan in <span className="italic text-[#616B47]">3 quick taps.</span>
              </>
            ) : (
              <>
                Your personalized <span className="italic text-[#616B47]">Care Match.</span>
              </>
            )}
          </h1>

          {tapStep < 4 && (
            <div className="flex items-center justify-center gap-2 pt-2">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    n === tapStep
                      ? 'w-12 bg-[#233F16]'
                      : n < tapStep
                      ? 'w-8 bg-[#616B47]'
                      : 'w-8 bg-[#DFD9C9]'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Interactive 3-Tap Card */}
        {tapStep === 1 && (
          <div className="bg-white rounded-3xl border border-[#EAE4D7] shadow-soft p-6 sm:p-10 space-y-6 animate-fadeIn">
            <div className="space-y-1">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A8073] font-semibold">
                Tap 1 of 3
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#2C3026]">
                What brings you here today?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {TAP_GOALS.map((g) => (
                <button
                  key={g.programSlug}
                  type="button"
                  onClick={() => handleGoalTap(g)}
                  className="text-left p-5 rounded-2xl border border-[#E5E0D3] bg-[#FBF9F4] hover:bg-[#F2EFE6] hover:border-[#233F16] transition-all group flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-serif text-xl text-[#2C3026] group-hover:text-[#233F16]">
                      {g.label}
                    </p>
                    <p className="text-xs text-[#666B5F] mt-1">{g.sub}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#616B47] shrink-0 group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </div>
          </div>
        )}

        {tapStep === 2 && (
          <div className="bg-white rounded-3xl border border-[#EAE4D7] shadow-soft p-6 sm:p-10 space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A8073] font-semibold">
                  Tap 2 of 3
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#2C3026]">
                  How do you prefer to eat?
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setTapStep(1)}
                className="text-xs font-medium text-[#616B47] hover:text-[#233F16] inline-flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {TAP_DIETS.map((diet) => (
                <button
                  key={diet}
                  type="button"
                  onClick={() => handleDietTap(diet)}
                  className="text-left p-5 rounded-2xl border border-[#E5E0D3] bg-[#FBF9F4] hover:bg-[#F2EFE6] hover:border-[#233F16] transition-all group flex items-center justify-between"
                >
                  <span className="font-serif text-xl text-[#2C3026]">{diet}</span>
                  <ArrowRight className="w-4 h-4 text-[#616B47] shrink-0 group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </div>
          </div>
        )}

        {tapStep === 3 && (
          <div className="bg-white rounded-3xl border border-[#EAE4D7] shadow-soft p-6 sm:p-10 space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A8073] font-semibold">
                  Tap 3 of 3
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#2C3026]">
                  What feels most frustrating right now?
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setTapStep(2)}
                className="text-xs font-medium text-[#616B47] hover:text-[#233F16] inline-flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>
            </div>

            <div className="space-y-3">
              {TAP_CHALLENGES.map((challenge) => (
                <button
                  key={challenge}
                  type="button"
                  onClick={() => handleChallengeTap(challenge)}
                  className="w-full text-left p-4 sm:p-5 rounded-2xl border border-[#E5E0D3] bg-[#FBF9F4] hover:bg-[#F2EFE6] hover:border-[#233F16] transition-all group flex items-center justify-between"
                >
                  <span className="text-sm font-medium text-[#2C3026]">{challenge}</span>
                  <ArrowRight className="w-4 h-4 text-[#616B47] shrink-0 group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 4: Result + Video + Prefills Enquiry */}
        {tapStep === 4 && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-[#233F16] text-[#F2EFE6] rounded-3xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-lift">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-[#375528] text-[#DCE5D2] text-[10px] uppercase tracking-[0.16em] font-semibold">
                  Recommended Care Program
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-white leading-tight">
                  {matchedProgram.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#D5DEC9] leading-relaxed">
                  {matchedProgram.longDesc}
                </p>

                <div className="bg-[#1B3311] border border-[#375528] rounded-2xl p-4 space-y-1.5 text-xs">
                  <p className="text-[#A4BD8F] font-semibold uppercase tracking-wider text-[10px]">
                    Your 3-Tap Summary (Prefilled for Enquiry)
                  </p>
                  <p>Goal: <span className="text-white font-medium">{goalChoice?.label}</span></p>
                  <p>Preference: <span className="text-white font-medium">{dietChoice}</span></p>
                  <p>Focus: <span className="text-white font-medium">{challengeChoice}</span></p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href={prefilledEnquiryHref}
                    className="px-7 py-3.5 rounded-full bg-[#F2EFE6] text-[#233F16] text-xs font-semibold hover:bg-white transition-all inline-flex items-center gap-2 shadow-sm"
                  >
                    <span>Continue to Prefilled Enquiry</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    href={`/programs/${matchedProgram.slug}`}
                    className="px-6 py-3.5 rounded-full border border-[#5C734B] text-[#DCE5D2] text-xs font-medium hover:bg-[#314B22] transition-colors"
                  >
                    Read Full Program Details
                  </Link>
                </div>
              </div>

              {/* Video Preview inside Result */}
              <div className="lg:col-span-5 space-y-3">
                <div className="relative rounded-2xl overflow-hidden border border-[#456235] bg-black aspect-[4/4.2]">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    className="w-full h-full object-cover object-top"
                  >
                    <source src="/videos/consultation-app-loop.mp4" type="video/mp4" />
                  </video>
                  <div className="absolute top-3 left-3 bg-[#233F16]/85 text-white px-2.5 py-1 rounded-full text-[10px] font-medium inline-flex items-center gap-1.5 pointer-events-none">
                    <Video className="w-3 h-3 text-[#A4BD8F]" />
                    <span>See 1:1 Care in Action</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-[#666B5F]">
              <button
                type="button"
                onClick={resetFinder}
                className="inline-flex items-center gap-1.5 hover:text-[#233F16] font-medium"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Start Care Finder Again</span>
              </button>
              <Link href="/programs" className="hover:text-[#233F16] font-medium inline-flex items-center gap-1">
                <span>Browse All 6 Programs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
